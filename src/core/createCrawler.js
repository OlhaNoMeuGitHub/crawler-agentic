import { CheerioCrawler, Dataset } from 'crawlee';
import { classifyPage } from './pageClassifier.js';
import { buildEnqueueOptions } from './linkPolicy.js';
import { validateRecord, mergeValidationWarnings } from './validation.js';
import { cleanText } from '../utils/cleanText.js';
import { normalizeUrl } from '../utils/normalizeUrl.js';
import {
  resetDataFiles,
  appendJsonLine,
  writeJsonArray,
  saveRawHtml,
  writeSummary
} from '../storage/localWriters.js';

function getExtractorForPageType(extractorsModule, pageType) {
  if (extractorsModule.extractorsByPageType?.[pageType]) {
    return extractorsModule.extractorsByPageType[pageType];
  }

  const functionName = `extract${capitalize(pageType)}Page`;

  if (typeof extractorsModule[functionName] === 'function') {
    return extractorsModule[functionName];
  }

  if (typeof extractorsModule.extractGenericPage === 'function') {
    return extractorsModule.extractGenericPage;
  }

  return defaultExtractor;
}

function capitalize(value) {
  if (!value) return '';
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function defaultExtractor({ $, request, pageType }) {
  const title = cleanText($('title').first().text());
  const h1 = cleanText($('h1').first().text());

  return {
    sourceUrl: request.url,
    pageType,
    extractedAt: new Date().toISOString(),
    data: title || h1 ? { title, h1 } : null,
    warnings: title || h1 ? [] : ['NO_USEFUL_DATA_FOUND']
  };
}

function createHelpers(request) {
  return {
    cleanText,
    normalizeUrl: (url) => normalizeUrl(url, request.url)
  };
}

export async function createCrawler({ siteConfig, extractorsModule, schema, runtimeOptions = {} }) {
  const startedAt = new Date().toISOString();
  const records = [];
  const errors = [];
  let warningCount = 0;

  await resetDataFiles(siteConfig.id);

  const maxRequestsPerCrawl = runtimeOptions.maxPages || siteConfig.maxRequestsPerCrawl || 100;
  const enqueueOptions = buildEnqueueOptions(siteConfig);

  const crawler = new CheerioCrawler({
    maxRequestsPerCrawl,
    maxConcurrency: siteConfig.maxConcurrency || 3,
    requestHandlerTimeoutSecs: siteConfig.requestHandlerTimeoutSecs || 60,

    async requestHandler(context) {
      const { request, $, body, enqueueLinks, log } = context;

      log.info(`Reading ${request.url}`);

      if (siteConfig.delayMs && siteConfig.delayMs > 0) {
        await sleep(siteConfig.delayMs);
      }

      const pageType = classifyPage({ $, request, siteConfig });
      const extractor = getExtractorForPageType(extractorsModule, pageType);

      let record = await extractor({
        $,
        request,
        pageType,
        siteConfig,
        helpers: createHelpers(request)
      });

      const validation = validateRecord(record, schema);
      record = mergeValidationWarnings(record, validation);
      warningCount += record.warnings.length;

      if (record.data !== null) {
        records.push(record);
        await Dataset.pushData(record);
        await appendJsonLine(siteConfig.id, record);
      }

      if (siteConfig.saveRawHtml) {
        const html = typeof body === 'string' ? body : $.html();
        await saveRawHtml(siteConfig.id, request.url, html);
      }

      if (siteConfig.enqueueLinks !== false) {
        await enqueueLinks(enqueueOptions);
      }
    },

    failedRequestHandler({ request, error }) {
      errors.push({
        url: request.url,
        error: error.message,
        failedAt: new Date().toISOString()
      });
    }
  });

  async function finalize() {
    const finishedAt = new Date().toISOString();

    await writeJsonArray(siteConfig.id, records);

    await writeSummary(siteConfig.id, {
      siteId: siteConfig.id,
      startedAt,
      finishedAt,
      maxRequestsPerCrawl,
      savedRecords: records.length,
      warningCount,
      errorsCount: errors.length,
      errors
    });

    return {
      siteId: siteConfig.id,
      savedRecords: records.length,
      warningCount,
      errorsCount: errors.length,
      outputDir: `output/${siteConfig.id}`
    };
  }

  return {
    crawler,
    finalize
  };
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
