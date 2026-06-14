# Skill: Add new extractor

Use this skill when adding a new page type to an existing site.

## Goal

Add or change a page-specific extractor without touching generic crawler code.

## Steps

1. Read `sites/<site-id>/AGENTS.md`.
2. Read `sites/<site-id>/site.config.js`.
3. Read `sites/<site-id>/extractors.js`.
4. Identify the page type name.
5. Add or update page type rules in `site.config.js`.
6. Add or update the extractor in `extractors.js`.
7. Update `schema.js` if the output shape changes.
8. Run a small crawl:

```bash
npm run crawl -- --site <site-id> --max-pages 5
```

9. Inspect generated output.

## Extractor naming

Use this convention:

```js
export function extract<PageType>Page(context) {}
```

Examples:

```js
extractListPage
extractDetailPage
extractPaginationPage
```

The project also supports an `extractorsByPageType` map.

## Do not

- Do not enqueue links in the extractor.
- Do not save files in the extractor.
- Do not call the network in the extractor.
- Do not create hidden global state.
