export default {
  name: 'example-site-output',
  version: 1,

  requiredDataFields: [],

  description: 'Example schema. Real sites should define meaningful requiredDataFields.',

  examples: {
    generic: {
      sourceUrl: 'https://example.com/',
      pageType: 'generic',
      extractedAt: '2026-01-01T00:00:00.000Z',
      data: {
        title: 'Example Domain',
        h1: 'Example Domain',
        textPreview: 'Example Domain This domain is for use in illustrative examples...'
      },
      warnings: []
    }
  }
};
