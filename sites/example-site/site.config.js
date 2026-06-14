export default {
  id: 'example-site',

  startUrls: [
    'https://example.com/'
  ],

  allowedDomains: [
    'example.com'
  ],

  allowedGlobs: [
    'https://example.com/**'
  ],

  allowedPathPrefixes: [
    '/'
  ],

  maxRequestsPerCrawl: 10,
  maxConcurrency: 2,
  delayMs: 300,
  saveRawHtml: true,
  enqueueLinks: true,

  pageTypeOrder: ['list', 'detail'],

  pageTypes: {
    list: {
      selector: '.list, .items, .cards, ul.items'
    },
    detail: {
      selector: 'article, main, .content, .detail'
    }
  }
};
