# 00 - Project Canon

## Purpose

This project is a local crawler for simple HTML websites.

It uses:

- Node.js;
- Crawlee;
- CheerioCrawler;
- local file storage.

The goal is to extract structured information from multiple linked pages and save the result in local files.

## What this project is

A practical, local, agent-friendly crawler foundation.

It is designed so an AI coding agent can read canonical Markdown files, understand the architecture, and implement new site-specific crawling/extraction logic without touching the generic crawler core.

## What this project is not

This project is not:

- a CAPTCHA bypass system;
- a credential scraper;
- a browser automation framework;
- a distributed crawler;
- a production-grade scraping platform;
- a legal compliance engine;
- a unit-tested enterprise application.

## Default assumptions

- Pages are mostly static HTML.
- Crawling starts from one or more initial URLs.
- The crawler follows links allowed by the site config.
- Extracted data is saved locally.
- The user runs the project manually.
- The project is changed iteratively with AI assistance.

## Non-goals

Do not add the following unless explicitly requested:

- Playwright or Puppeteer;
- proxy rotation;
- CAPTCHA solving;
- authentication handling;
- database persistence;
- queue services;
- cloud deployment;
- unit test framework.

## Core design principle

Keep the crawler engine generic.

All site-specific behavior must live under:

```txt
sites/<site-id>/
```

The core should answer:

> How do we crawl, classify, validate and save?

A site folder should answer:

> What should we crawl and what should we extract from this website?
