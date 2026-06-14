# 03 - Extraction Contract

## Goal

Extractors transform a parsed HTML page into structured JSON.

## Input

Each extractor receives one object:

```js
{
  $,
  request,
  pageType,
  siteConfig,
  helpers
}
```

## Output shape

Each extractor should return:

```js
{
  sourceUrl: string,
  pageType: string,
  extractedAt: string,
  data: object | null,
  warnings: string[]
}
```

## Required output fields

Every extractor result must include:

- `sourceUrl`;
- `pageType`;
- `extractedAt`;
- `data`;
- `warnings`.

## Extractor rules

Extractors must not:

- navigate;
- enqueue links;
- save files;
- mutate crawler state;
- call the network;
- call an LLM;
- throw errors for missing optional fields.

Extractors may:

- use Cheerio selectors;
- clean text;
- normalize relative URLs;
- return warnings;
- return `data: null` when no useful data exists.

## Empty page result

If a page does not contain useful data, return:

```js
{
  sourceUrl,
  pageType,
  extractedAt,
  data: null,
  warnings: ['NO_USEFUL_DATA_FOUND']
}
```

## Warning codes

Prefer explicit warning codes:

```txt
NO_USEFUL_DATA_FOUND
TITLE_NOT_FOUND
BODY_NOT_FOUND
ITEMS_NOT_FOUND
UNKNOWN_PAGE_TYPE
```

## Schema responsibility

Each site owns its schema in:

```txt
sites/<site-id>/schema.js
```

The schema is intentionally simple. It is used as a guide and light validation, not as a strict enterprise validation framework.
