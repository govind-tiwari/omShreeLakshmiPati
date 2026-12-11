# 03 Technical SEO audit

Evidence: [raw/crawl.json](raw/crawl.json), [raw/lh-*.json](raw/), curl results in [02](02_RAW_DATA_INVENTORY.md), source code at commit `cdd3b1b`.

## Technology [F]

React 18 + Vite 5 SPA, Supabase (Postgres + storage) for content, Vercel hosting. A post-build script (`scripts/prerender.mjs`) writes static HTML, JSON-LD, sitemap and robots.txt from Supabase at build time. Routing: `vercel.json` (cleanUrls, rewrites to `/app` shell). PWA service worker (JS/CSS only). Content is edited in the site's admin panel.

## Results

| Check | Result | Label | Evidence |
|---|---|---|---|
| Crawlability | 13 URLs found from `/`; all 200; depth ≤ 2 | F | crawl.json |
| Raw HTML vs rendered | Main content, headings and links are in the raw HTML | F | raw/home.html |
| Indexability | All 13 pages indexable; `/admin`, `/app` noindex by header | F | curl |
| Sitemap vs crawl | Same 13 URLs; no uncrawled sitemap URLs | F | crawl summary |
| Sitemap `lastmod` for `/` | 2026-05-10 (from `company.updated_at`). Changes to services or products do not update it. | F | sitemap.xml |
| Canonicals | Self-referencing on all 13; www host | F | crawl.json |
| Duplicate host | `https://waterproofingoslservices.com/` serves 200 (no redirect). Canonical → www. | F | curl |
| Soft 404 | `/blog/<unknown>` returns 200; noindex is added only by JavaScript | F | curl; BlogPost.jsx |
| Redirects | 308 for legacy slugs, `/index.html`, trailing slash; no chains | F | curl, crawl |
| Broken internal links / orphans | None | F | crawl summary |
| Titles | 13 unique; 48–63 characters | F | crawl.json |
| Meta descriptions | 13 unique; **6 are 212–239 characters** (Google may cut them) | F | crawl.json (bathroom 224, brick-bat-coba 219, expansion-joint 239, roof-patna 212, rajgir 219, all-types 167) |
| H1 | 1 per page. 10 of 11 post H1s include "\| OSL…" (title text copied into the H1). Home H1 says "Bihar,Jh & UP" (missing space). | F | crawl.json |
| H2/H3 in posts | **None.** Posts are rendered as `<p>` only, although the stored text has heading lines, "- " lists and numbered FAQs | F | `contentHtml()`; post content |
| Internal links | Posts: 1 inlink each (from `/blogs`), 2 outlinks (home, blog). No links between related posts. Home → `/blogs` only | F | crawl.json |
| Thin pages (< 300 words) | basement (234), foundation (250), side-wall (264), waterproofing-contractor-in-patna (284), roof-bihar (300) | F | crawl summary |
| Images | Posts: no images (11/11 `image_url` empty). Products: 1 of 12 has an image. Projects: 0 of 5. Alt text present where images exist | F | `__OSL_DATA__` |
| Structured data | Home: HomeAndConstructionBusiness + WebSite; posts: BlogPosting + BreadcrumbList; `/blogs`: BreadcrumbList. All parse. | F | crawl.json, home.html |
| Structured data risk | `hasOfferCatalog` uses `Product` items without `offers.price` / reviews. Google's Rich Results Test may report "Product snippets" warnings or errors. Not tested. | A | added in PR #5 |
| Business schema | No `postalCode`, no `geo`. Address has no PIN code. | F / M | home.html |
| HTTPS / HSTS | HTTPS everywhere; HSTS max-age 2 years | F | home.headers |
| Mobile rendering | Lighthouse mobile renders without layout shift (CLS 0) | E | lh-*-mobile.json |
| Page weight | HTML 75 KB, of which 61 KB is embedded `__OSL_DATA__` (all posts on every page) | F | home.html |
| Accessibility | Colour contrast fails on post pages (amber #e8923a on white 2.44:1; steel #8fa3bb on white 2.58:1). Contact form labels are not linked to inputs | F / E | lh-post-mobile.json; ContactFooter.jsx |

## Comparison asked for in the brief

| Set | Count | Difference |
|---|---|---|
| URLs in crawl | 13 | — |
| URLs in sitemap | 13 | none |
| Canonical URLs | 13 | none |
| URLs indexed by Google | **unknown** (no Search Console) | — |
| URLs with impressions | **unknown** | — |
