# 02 - Crawling Contract

## Goal

The crawler must start from configured URLs, follow only allowed links, extract data from pages and stop under explicit limits.

## Required site config fields

Each `site.config.js` must provide:

```js
export default {
  id: 'site-id',
  startUrls: ['https://example.com/'],
  allowedDomains: ['example.com'],
  allowedGlobs: ['https://example.com/**'],
  maxRequestsPerCrawl: 100,
  delayMs: 500,
  saveRawHtml: false,
  pageTypes: {}
};
```

## Required limits

Every crawl must have:

- `maxRequestsPerCrawl`;
- at least one allowed domain or allowed glob;
- optional delay between requests when configured.

## Link policy

The crawler may only enqueue URLs that pass link policy.

Link policy should reject:

- external domains;
- mailto links;
- tel links;
- JavaScript pseudo-links;
- anchors-only links;
- unsupported file types unless explicitly allowed;
- URLs outside allowed globs/domains.

## URL normalization

The crawler should normalize URLs before comparing or saving.

Default normalization:

- remove hash fragments;
- preserve query strings;
- resolve relative links against the current page URL.

## Page classification

A page may be classified as:

- `list`;
- `detail`;
- `pagination`;
- `generic`;
- any site-specific page type configured by the site.

The default classifier uses selectors configured in `site.config.js`.

## Enqueuing links

The crawler, not the extractor, controls link discovery and enqueueing.

Site config controls which links are eligible.

## Politeness

This is a local crawler, not an evasion tool.

The crawler should not aggressively hammer websites. Use small `maxRequestsPerCrawl` values while developing selectors.
