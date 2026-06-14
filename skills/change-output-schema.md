# Skill: Change output schema

Use this skill when the user asks to change the fields being saved.

## Goal

Change extracted output shape safely and explicitly.

## Steps

1. Read `docs/03_EXTRACTION_CONTRACT.md`.
2. Read `sites/<site-id>/schema.js`.
3. Read `sites/<site-id>/extractors.js`.
4. Update schema first.
5. Update extractor output to match the schema.
6. Run a small crawl:

```bash
npm run crawl -- --site <site-id> --max-pages 5
```

7. Inspect `output/<site-id>/data/items.json`.

## Rules

Keep these base fields:

- `sourceUrl`;
- `pageType`;
- `extractedAt`;
- `data`;
- `warnings`.

Change fields inside `data`, not the wrapper shape, unless the user explicitly asks.
