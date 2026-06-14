# 01 - Architecture

## High-level flow

```txt
CLI
 ↓
loadSite
 ↓
createCrawler
 ↓
CheerioCrawler requestHandler
 ↓
pageClassifier
 ↓
site extractor
 ↓
validation
 ↓
storage writers
 ↓
enqueue links by policy
```

## Main folders

### `src/cli`

Contains command-line entrypoints.

The main file is:

```txt
src/cli/run-crawl.js
```

It parses CLI arguments, loads the requested site, creates the crawler and starts the run.

### `src/core`

Contains generic crawling logic.

Files here should not know about specific CSS selectors from real websites.

### `src/storage`

Contains local persistence logic.

The project writes:

- structured JSON records;
- optional raw HTML;
- run summaries.

### `src/utils`

Contains small reusable helpers.

Examples:

- text cleaning;
- URL normalization;
- logging;
- filename sanitization.

### `sites/<site-id>`

Contains one website integration.

Each site should contain:

```txt
AGENTS.md
site.config.js
extractors.js
schema.js
```

## Site module contract

A site folder must export:

- a default config from `site.config.js`;
- named extractors from `extractors.js`;
- a schema object from `schema.js`.

## Where to change things

### Adding a website

Change only:

```txt
sites/<new-site-id>/
```

### Changing how all crawlers work

Change:

```txt
src/core/
```

### Changing output files

Change:

```txt
src/storage/
```

### Changing cleaning or URL helpers

Change:

```txt
src/utils/
```

## Anti-patterns

Do not:

- hardcode one website inside `src/core`;
- save files from inside an extractor;
- enqueue links from inside an extractor;
- call external APIs from an extractor;
- make the crawler silently visit every link on a domain without limits.
