# Skill: Add new site

Use this skill when the user asks to support a new website.

## Goal

Create a new folder under `sites/<site-id>/` with site-specific config, extractors, schema and instructions.

## Steps

1. Read root `AGENTS.md`.
2. Read `docs/00_PROJECT_CANON.md`.
3. Read `docs/01_ARCHITECTURE.md`.
4. Read `docs/02_CRAWLING_CONTRACT.md`.
5. Read `docs/03_EXTRACTION_CONTRACT.md`.
6. Copy `sites/example-site/` to `sites/<site-id>/`.
7. Edit `sites/<site-id>/AGENTS.md`.
8. Edit `sites/<site-id>/site.config.js`.
9. Edit `sites/<site-id>/extractors.js`.
10. Edit `sites/<site-id>/schema.js`.
11. Run a small crawl:

```bash
npm run crawl -- --site <site-id> --max-pages 5
```

12. Inspect output:

```txt
output/<site-id>/data/items.json
```

## Do not

- Do not modify `src/core` for ordinary site-specific selector changes.
- Do not add Playwright unless the page requires JavaScript rendering and the user explicitly accepts the change.
- Do not add proxy logic.
- Do not add CAPTCHA bypass.
- Do not add unit tests unless the user explicitly asks.

## Completion checklist

Before finishing, report:

- new site id;
- start URLs;
- allowed domains/globs;
- page types;
- extracted fields;
- command to run a small crawl.
