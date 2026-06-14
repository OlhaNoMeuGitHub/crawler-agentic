import { readdir } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

export async function listSites() {
  const sitesDir = path.resolve('sites');
  const entries = await readdir(sitesDir, { withFileTypes: true });

  return entries
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
}

export async function loadSite(siteId) {
  if (!siteId) {
    throw new Error('Missing required --site argument.');
  }

  const siteDir = path.resolve('sites', siteId);
  const configPath = path.join(siteDir, 'site.config.js');
  const extractorsPath = path.join(siteDir, 'extractors.js');
  const schemaPath = path.join(siteDir, 'schema.js');

  const configModule = await import(pathToFileURL(configPath).href);
  const extractorsModule = await import(pathToFileURL(extractorsPath).href);
  const schemaModule = await import(pathToFileURL(schemaPath).href);

  const siteConfig = {
    ...configModule.default,
    id: configModule.default.id || siteId
  };

  if (siteConfig.id !== siteId) {
    throw new Error(`Site id mismatch. Folder is "${siteId}" but config id is "${siteConfig.id}".`);
  }

  return {
    siteConfig,
    extractorsModule,
    schema: schemaModule.default || schemaModule.schema || {}
  };
}
