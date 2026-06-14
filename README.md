# crawler-agentic

Local crawler project built with **Node.js + Crawlee + CheerioCrawler**.

This repository is structured to be easy for an AI coding agent to understand and modify. The main idea is to keep the crawler core generic and put site-specific logic inside `sites/<site-id>/`.

## Quick start

```bash
npm install
npm run list:sites
npm run crawl -- --site example-site --max-pages 5
```

## Project shape

```txt
AGENTS.md
README.md
package.json

docs/
  Canonical project documentation.

skills/
  Operational recipes for AI agents.

src/
  Generic crawler engine, storage and utilities.

sites/
  Site-specific configuration, extractors and schemas.

output/
  Local generated output. Ignored by git.

storage/
  Crawlee internal storage. Ignored by git.
```

## How to add a real website

1. Copy `sites/example-site` to `sites/<your-site-id>`.
2. Edit `sites/<your-site-id>/site.config.js`.
3. Edit `sites/<your-site-id>/extractors.js`.
4. Edit `sites/<your-site-id>/schema.js`.
5. Run:

```bash
npm run crawl -- --site <your-site-id> --max-pages 5
```

## Design principle

The crawler core should not know about a specific website.

Specific websites define:

- start URLs;
- allowed links;
- page type rules;
- extraction rules;
- output schema.

## Important

This project is for simple HTML pages. It does not render JavaScript.

If a website requires clicking, login, infinite scroll or dynamic rendering, this project should be extended deliberately, probably with `PlaywrightCrawler`. Do not add that complexity by default.
