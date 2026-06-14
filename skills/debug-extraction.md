# Skill: Debug extraction

Use this skill when extracted data is empty, incomplete, duplicated, or wrong.

## Goal

Find whether the problem is crawling, classification, selectors, validation or storage.

## Steps

1. Run a very small crawl:

```bash
npm run crawl -- --site <site-id> --max-pages 3
```

2. Inspect:

```txt
output/<site-id>/data/items.json
output/<site-id>/logs/summary.json
output/<site-id>/raw/
```

3. Check whether pages are being classified correctly.
4. Check selectors in `sites/<site-id>/site.config.js`.
5. Check extraction logic in `sites/<site-id>/extractors.js`.
6. If output shape changed, update `sites/<site-id>/schema.js`.
7. Run the small crawl again.

## Common causes

### No records saved

Possible causes:

- `allowedGlobs` too narrow;
- wrong start URL;
- HTML requires JavaScript;
- all extractor results return `data: null`;
- validation rejects all records.

### Records saved but data is empty

Possible causes:

- selectors are wrong;
- page type is wrong;
- content is inside script JSON;
- content is rendered by JavaScript.

### Crawler visits irrelevant pages

Possible causes:

- `allowedGlobs` too broad;
- missing path restrictions;
- links from header/footer are being followed.

## Do not

- Do not immediately rewrite the core crawler.
- Do not add browser automation as the first fix.
- Do not remove safety limits to make debugging easier.
