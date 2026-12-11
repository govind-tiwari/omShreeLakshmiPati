# 11 Baseline metrics (2026-12-11)

## Lab performance (Lighthouse 12, live site) [E]

| Page | Device | Perf | A11y | BP | SEO | LCP | TBT | CLS | FCP | Weight | Raw file |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `/` | mobile | 54 | 100 | 100 | 100 | 5.0 s | 850 ms | 0 | 3.6 s | 294 KiB | raw/lh-home-mobile.json |
| `/` | desktop | 92 | 100 | 100 | 100 | 1.4 s | 0 ms | 0 | 1.2 s | 295 KiB | raw/lh-home-desktop.json |
| `/blog/basement-…` | mobile | 76 | 95 | 100 | 100 | 3.1 s | 430 ms | 0 | 3.1 s | 285 KiB | raw/lh-post-mobile.json |
| `/blogs` | mobile | 67 | 95 | 100 | 100 | 4.1 s | 560 ms | 0 | 2.9 s | 285 KiB | raw/lh-blogs-mobile.json |

Root causes seen in the home mobile report [F report data / A cause]:
- LCP element is `p.hero-subtitle` with `opacity: 0`: the entrance animation hides prerendered text until React runs.
- Render-blocking Google Fonts CSS (est. 941 ms) and `registerSW.js`.
- Main thread 4.6 s: Style & Layout 2.2 s, script 0.9 s. Unused JS ~79 KiB of the main bundle. Cause of the layout cost to confirm with a DevTools trace in Stage 2.

Targets: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1. Lab TBT is only a proxy for INP.

## Field data (CrUX) — **not available** (PSI HTTP 429). Re-run PageSpeed Insights manually.

## Crawl baseline [F raw/crawl.json]

13 URLs indexable; 0 broken links; 5 pages < 300 words; 6 descriptions > 160 chars; posts have 0 H2; inlinks per post = 1.

## Not available (record when access exists)

Search Console (queries, clicks, impressions, CTR, position, indexed pages), GA4 organic sessions and conversions, GBP calls and direction requests, backlinks, rankings.

## Manual SERP log template (to fill from Patna, mobile, logged out)

| Date | Query | Device | Local pack (3 names) | Organic 1–10 URLs | PAA questions | OSL position |
|---|---|---|---|---|---|---|
