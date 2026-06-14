# 05 - Operating Guide

## Install

```bash
npm install
```

## List available sites

```bash
npm run list:sites
```

## Run a small crawl

```bash
npm run crawl -- --site example-site --max-pages 5
```

## Run with a different start URL

```bash
npm run crawl -- --site example-site --start-url https://example.com/
```

## Recommended development flow

1. Configure the site.
2. Run with `--max-pages 3`.
3. Inspect `output/<site-id>/data/items.json`.
4. If data is empty, inspect `output/<site-id>/raw/` if raw HTML is enabled.
5. Adjust selectors.
6. Increase `--max-pages` gradually.

## No unit tests by default

This project intentionally avoids unit testing infrastructure.

The validation loop is practical:

- small crawl;
- inspect output;
- adjust selectors;
- repeat.

## Common problems

### Empty output

Likely causes:

- wrong page classification;
- wrong selectors;
- page requires JavaScript;
- crawling reached pages outside expected path;
- site returned blocked or different HTML.

### Too many irrelevant pages

Likely causes:

- `allowedGlobs` is too broad;
- `allowedDomains` allows too much;
- no path restriction.

### Duplicate-looking pages

Likely causes:

- query strings differ;
- pagination URLs are not normalized;
- canonical links are not being considered.

## When not to use this project

Use another approach if the site needs:

- clicking;
- login;
- infinite scroll;
- JavaScript rendering;
- API reverse engineering;
- CAPTCHA handling.
