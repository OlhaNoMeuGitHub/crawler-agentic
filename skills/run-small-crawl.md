# Skill: Run small crawl

Use this skill to validate a site configuration locally.

## Command

```bash
npm run crawl -- --site <site-id> --max-pages 5
```

## What to inspect

Structured JSON:

```txt
output/<site-id>/data/items.json
```

JSON Lines:

```txt
output/<site-id>/data/items.jsonl
```

Run summary:

```txt
output/<site-id>/logs/summary.json
```

Raw HTML, when enabled:

```txt
output/<site-id>/raw/
```

## Interpretation

A successful small crawl should show:

- at least one visited page;
- no uncontrolled external links;
- useful extracted records;
- reasonable warning count;
- output shape matching `schema.js`.
