# AGENTS.md

## Project summary

This is a local Node.js crawler project using Crawlee + CheerioCrawler to extract structured data from simple HTML websites and save results to local files.

The project is designed to be modified by AI coding agents. Prefer small, explicit, reversible changes.

## Read first

Before changing code, read these files in this order:

1. `docs/00_PROJECT_CANON.md`
2. `docs/01_ARCHITECTURE.md`
3. `docs/02_CRAWLING_CONTRACT.md`
4. `docs/03_EXTRACTION_CONTRACT.md`
5. The relevant skill in `skills/`

For site-specific work, also read:

- `sites/<site-id>/AGENTS.md`
- `sites/<site-id>/site.config.js`
- `sites/<site-id>/extractors.js`
- `sites/<site-id>/schema.js`

## Technology

- Runtime: Node.js 20+
- Language: JavaScript ES Modules
- Crawler: Crawlee
- Crawler implementation: CheerioCrawler
- Storage: local JSON files and Crawlee Dataset

## Commands

Install dependencies:

```bash
npm install
```

List configured sites:

```bash
npm run list:sites
```

Run a configured site:

```bash
npm run crawl -- --site example-site
```

Run a small crawl:

```bash
npm run crawl -- --site example-site --max-pages 5
```

Run with a temporary start URL override:

```bash
npm run crawl -- --site example-site --start-url https://example.com/
```

## Architecture rules

Do not put site-specific selectors in `src/core`.

Site-specific logic belongs in:

```txt
sites/<site-id>/
```

Generic crawler behavior belongs in:

```txt
src/core/
```

Storage behavior belongs in:

```txt
src/storage/
```

## Extraction rules

Extractors must be simple and predictable.

Extractors may receive:

- `$`
- `request`
- `pageType`
- `siteConfig`
- helper functions

Extractors must return plain JSON-compatible objects.

Extractors must not:

- navigate
- enqueue links
- write files
- call external APIs
- mutate global crawler config

## Local project rule

This project intentionally does not include unit tests. Validation is done through:

1. reading a small sample output;
2. running a small crawl with `--max-pages`;
3. checking logs and generated files.

Do not add a test framework unless explicitly requested.

## Safety and limits

Do not implement CAPTCHA bypass, credential scraping, authentication bypass, rate-limit evasion, or proxy rotation unless explicitly approved and documented.

Always preserve:

- `maxRequestsPerCrawl`
- domain/path restrictions
- link filtering
- polite delays when configured

## Completion standard

After changes:

1. Explain what files changed.
2. Explain how to run a small crawl.
3. Mention any assumptions or selectors that may need adjustment.
4. Do not claim success unless the command was run or the limitation is clearly stated.
