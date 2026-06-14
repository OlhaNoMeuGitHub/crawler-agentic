# 04 - Storage Contract

## Goal

Store crawl results locally in a predictable way.

## Output folder

Each site writes to:

```txt
output/<site-id>/
```

Default subfolders:

```txt
output/<site-id>/data/
output/<site-id>/raw/
output/<site-id>/logs/
```

## Structured data

Structured extracted records are saved as:

```txt
output/<site-id>/data/items.jsonl
output/<site-id>/data/items.json
```

`items.jsonl` is append-friendly.

`items.json` is easier to inspect manually.

## Raw HTML

When `saveRawHtml` is true in site config, raw HTML is saved to:

```txt
output/<site-id>/raw/
```

Raw HTML is useful for debugging selectors.

## Summary

At the end of a run, write:

```txt
output/<site-id>/logs/summary.json
```

The summary should include:

- site id;
- start time;
- end time;
- number of saved records;
- warnings count;
- errors count.

## Crawlee storage

Crawlee may also write internal data to:

```txt
storage/
```

This folder is ignored by git.

## Git behavior

Generated output is ignored by git.

Do not commit:

- `output/`;
- `storage/`;
- large downloaded files;
- private or sensitive crawl results.
