# Site instructions: example-site

## Purpose

This is a minimal example site configuration.

It exists as a template for creating real site integrations.

## Page types

### list

Recognized by selectors configured in `site.config.js`.

Expected extraction:

- page title;
- item titles;
- item links.

### detail

Recognized by selectors configured in `site.config.js`.

Expected extraction:

- title;
- body text;
- headings.

### generic

Fallback page type.

Expected extraction:

- title;
- h1;
- text preview.

## Rules

Do not edit `src/core` for this site unless a generic crawler limitation is found.

For real sites, narrow `allowedGlobs` as much as possible.
