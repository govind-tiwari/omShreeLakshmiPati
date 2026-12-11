# 02 Raw data inventory

All files in [raw/](raw/). Collection start: 2026-12-11T18:06:02Z ([raw/collected.txt](raw/collected.txt)). Location of the machine: India network; the browser was headless Chrome (Lighthouse 12).

## Collected

| Data | File | Tool / method | Notes |
|---|---|---|---|
| Full crawl, 13 URLs: status, depth, title, description, H1, canonical, inlinks, outlinks, word count, images, alt, schema types | raw/crawl.json, raw/crawl.err | claude-seo `crawl_site.py`, max 60 pages | Raw HTML crawl. Screaming Frog / Sitebulb not available. |
| Home raw HTML (with embedded `__OSL_DATA__`: company, services, products, projects, testimonials, hero slides, 11 posts) | raw/home.html | curl | Source of all content facts |
| Home response headers | raw/home.headers | curl -I | Vercel, HSTS, cache HIT |
| robots.txt, sitemap.xml | raw/robots.txt, raw/sitemap.xml | curl | Valid; 13 URLs |
| Lighthouse mobile: home, post, /blogs. Lighthouse desktop: home | raw/lh-*.json | `npx lighthouse@12`, default throttling | Lab data only |
| PageSpeed Insights / CrUX field data | raw/psi.json | PSI API v5, no key | **Failed: HTTP 429 daily quota.** No field data. |
| Status codes and redirects (below) | this file | curl | |
| Keyword and competitor data | `docs/seo/research/` and its `evidence/` | Google Suggest (gl=in), directory fetches, 2026-12-11 | From issue #4 |

### Status and redirect checks (curl, 2026-12-11)

| URL | Result |
|---|---|
| `/`, `/blogs`, `/blog/<11 slugs>` | 200 text/html |
| `/robots.txt` | 200 text/plain |
| `/sitemap.xml` | 200 application/xml |
| `/random-page` | 404 |
| `/blog/not-a-real-post` | 200, no X-Robots-Tag (the app adds `noindex` with JavaScript) |
| `/admin`, `/app` | 200, `X-Robots-Tag: noindex` |
| `/waterproofing-contractor-rajgir` | 308 → `/blog/waterproofing-contractor-rajgir` |
| `/index.html`, `/blogs/` | 308 → `/`, `/blogs` |
| `http://www…/` | 308 → `https://www…/` |
| `https://waterproofingoslservices.com/` | **200, no redirect** (canonical → www) |
| `http://waterproofingoslservices.com/` | 308 → `https://waterproofingoslservices.com/` (apex, not www) |

## Not accessible

| Source | Reason | Effect |
|---|---|---|
| Google Search Console | No access | No queries, impressions, indexing status, manual actions. **Indexing is not claimed.** |
| GA4 / GTM | Not installed on the site ([F] no tag in raw HTML) | No traffic or conversion data exists to collect |
| CRM / call records | Not provided. The admin panel has an `inquiries` table; not read (no authorised access) | Lead quality unknown |
| Google Business Profile | No access; not found by web search | Local profile status unknown |
| Google Keyword Planner, Ahrefs, Semrush | No access | No search volume, difficulty or backlink data |
| Real Google SERPs, Maps local pack, People Also Ask | Automated Google results are not available; the web search tool is US-based | SERP features not recorded. Manual check needed from Patna |
| CrUX field data | PSI quota (429) | Only lab data |
| Rich Results Test, Schema.org Validator | Browser-only tools, not run | JSON-LD was checked for parse errors only |
| Server logs | Vercel logs not available | No Googlebot analysis |
| Justdial | HTTP 403 (issue #4) | |
