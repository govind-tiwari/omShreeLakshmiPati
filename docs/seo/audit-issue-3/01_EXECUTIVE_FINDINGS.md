# 01 Executive findings (Stage 1)

Date: 2026-12-11. Issue: #3. Site: https://www.waterproofingoslservices.com/. Branch: `seo/audit-issue-3`. No source file was changed in Stage 1.

Labels used in all reports: **[F]** verified fact (evidence linked), **[E]** tool estimate, **[A]** assumption, **[M]** missing information, **[R]** recommendation.

## Top findings, in priority order

| # | Finding | Label | Evidence | Priority |
|---|---|---|---|---|
| 1 | The enquiry form probably fails for every visitor. `createInquiry` calls `.insert(v).select().single()`. The `inquiries` table has an INSERT policy for the public, but no SELECT policy. Supabase docs: `.select()` after an insert needs a SELECT policy. | [F] code + docs. [M] not tested on production. | [src/lib/db.js:59](../../../src/lib/db.js), [supabase/schema.sql:233-234](../../../supabase/schema.sql), Supabase docs ("Data methods return minimal by default") | **P0** |
| 2 | 4 of 5 customer testimonials on the live site are the sample data from `schema.sql`. The text is the same; only the company name was changed. The same 4 names are sample "clients" with dummy phone numbers (9876543210). | [F] | [supabase/schema.sql:267-270, 312-315](../../../supabase/schema.sql); live `__OSL_DATA__` in [raw/home.html](raw/home.html) | **P0** (trust, Google review policy, consumer law risk) |
| 3 | No analytics or conversion tracking on the site. No GA4, GTM or other tag. Leads cannot be measured. | [F] | [raw/home.html](raw/home.html) | **P0** for measurement |
| 4 | Blog posts are the site's service pages, but their headings, lists and FAQs render as plain `<p>` text. The authors wrote them with structure. | [F] | `contentHtml()` in [scripts/prerender.mjs](../../../scripts/prerender.mjs), BlogPost.jsx; post content in raw/home.html | P1 |
| 5 | Weak internal links: each service post has 1 internal link (from `/blogs`). The home page links to no service page. | [F] | [raw/crawl.json](raw/crawl.json): inlinks = 1, home outlinks = 1 | P1 |
| 6 | Keyword stuffing in visible content: hero text contains "Focus Keywords: …"; service names are keyword lists (296 characters); service descriptions contain "SEO Keywords". | [F] | raw/home.html (hero-subtitle, services) | P1 (owner content in admin) |
| 7 | Mobile performance (lab): home 54, LCP 5.0 s, TBT 850 ms. The LCP element starts at `opacity: 0` (entrance animation), and Google Fonts CSS blocks rendering (~0.94 s). | [E] Lighthouse lab | [raw/lh-home-mobile.json](raw/lh-home-mobile.json) | P1 |
| 8 | Duplicate host: `https://waterproofingoslservices.com/` returns 200 and does not redirect to `www`. The canonical points to `www`, so the risk is reduced. | [F] | curl results in [02](02_RAW_DATA_INVENTORY.md) | P2 (Vercel domain setting) |
| 9 | Keyword cannibalisation: two roof pages (Patna, Bihar); three general pages (home, `waterproofing-contractor-in-patna`, `all-types-of-waterproofing-services-bihar`). | [F] titles in crawl | raw/crawl.json | P2 (owner decision) |
| 10 | Service-area claims (Bihar, Jharkhand, UP; 9 Bihar towns in posts) are not verified. No project, photo or address supports them. | [M] | posts; `docs/seo/research/` | P2 (owner) |

## What is already good

- Every URL returns server-rendered HTML, a unique title and description, one H1 and a self canonical. Sitemap and robots.txt are valid. Unknown paths return 404. Legacy URLs redirect with 308. **[F]** raw/crawl.json, curl results.
- No broken internal links, no redirect chains, no orphan URLs. **[F]** crawl summary.
- SEO and best-practices Lighthouse scores are 100 on all tested pages. **[E]**

## Main business opportunities

1. **Make enquiries work and measurable** (findings 1, 3). Without this, SEO traffic cannot become leads, and no result can be proven.
2. **Remove trust risks** (finding 2). Real reviews on a Google Business Profile are the strongest local signal that we can influence legitimately.
3. **Turn the 11 posts into clear service pages** (findings 4, 5, 6). They already match real searches (see `docs/seo/research/`). Structure and internal links cost little and do not change URLs.

## What I recommend first (needs your approval)

Phase A (code, low risk): fix the enquiry insert (finding 1), render post headings/lists (4), link services from the home page (5), and remove render-blocking fonts plus the LCP animation (7). Phase B (owner): testimonials, analytics account, admin content clean-up, Google Business Profile, Vercel domain redirect. See [12](12_PRIORITISED_IMPLEMENTATION_PLAN.md).

No ranking or traffic result is promised.
