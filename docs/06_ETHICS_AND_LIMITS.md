# 06 - Ethics and Limits

## Purpose

This project is for local extraction from simple HTML pages under explicit limits.

## Do not implement by default

Do not add:

- CAPTCHA bypass;
- login bypass;
- credential extraction;
- private data scraping;
- rate-limit evasion;
- stealth browser fingerprints;
- proxy rotation for evasion;
- tools to overload websites.

## Polite crawling

Use small runs while developing.

Prefer:

- low `maxRequestsPerCrawl`;
- reasonable delay;
- narrow allowed paths;
- local debugging from saved raw HTML.

## Legal and site rules

Before crawling a real website, consider:

- terms of service;
- robots.txt;
- privacy laws;
- copyrighted material;
- personal data;
- rate limits.

## Personal data

Avoid collecting personal data unless there is a clear, lawful and necessary reason.

Do not store sensitive data in git.
