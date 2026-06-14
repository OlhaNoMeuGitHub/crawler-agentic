#!/usr/bin/env node

import { parseArgs } from 'node:util';
import { listSites, loadSite } from '../core/loadSite.js';
import { createCrawler } from '../core/createCrawler.js';

const { values } = parseArgs({
  options: {
    site: { type: 'string' },
    'max-pages': { type: 'string' },
    'start-url': { type: 'string', multiple: true },
    'list-sites': { type: 'boolean' },
    help: { type: 'boolean', short: 'h' }
  },
  allowPositionals: false
});

if (values.help) {
  printHelp();
  process.exit(0);
}

if (values['list-sites']) {
  const sites = await listSites();
  console.log('Available sites:');
  for (const site of sites) console.log(`- ${site}`);
  process.exit(0);
}

if (!values.site) {
  console.error('Missing required argument: --site <site-id>');
  printHelp();
  process.exit(1);
}

const maxPages = values['max-pages'] ? Number(values['max-pages']) : undefined;

if (maxPages !== undefined && (!Number.isInteger(maxPages) || maxPages <= 0)) {
  console.error('--max-pages must be a positive integer.');
  process.exit(1);
}

const { siteConfig, extractorsModule, schema } = await loadSite(values.site);

if (values['start-url']?.length) {
  siteConfig.startUrls = values['start-url'];
}

console.log(`Starting crawl for site: ${siteConfig.id}`);
console.log(`Start URLs: ${siteConfig.startUrls.join(', ')}`);
console.log(`Max pages: ${maxPages || siteConfig.maxRequestsPerCrawl || 100}`);

const { crawler, finalize } = await createCrawler({
  siteConfig,
  extractorsModule,
  schema,
  runtimeOptions: {
    maxPages
  }
});

await crawler.run(siteConfig.startUrls);

const summary = await finalize();

console.log('Crawl finished.');
console.log(JSON.stringify(summary, null, 2));

function printHelp() {
  console.log(`
Usage:
  npm run crawl -- --site <site-id> [--max-pages 5] [--start-url https://example.com/]

Examples:
  npm run list:sites
  npm run crawl -- --site example-site --max-pages 5
  npm run crawl -- --site example-site --start-url https://example.com/
`);
}
