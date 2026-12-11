# 14 Independent verification

## Phase A results (2026-12-12, local build with the live content of 2026-12-11)

| Check | Method | Result |
|---|---|---|
| Unit tests | `npm test` | 15/15 pass |
| Build | `vite build` + prerender, live content | Pass; 17 files, 11 posts |
| Code review | Separate code-reviewer agent (did not write the code) | No blocker, no XSS path. 2 medium + 1 low renderer defects found and fixed with tests (Hindi first block dropped; "।"/emoji/spaced-number lines as headings; phone formats). Open low items: in-paragraph headings, numbered multi-line lists, `0091` prefix, cookie consent (owner decision) |
| Crawl | claude-seo `crawl_site.py`, local | 13 pages 200, 0 broken, 0 orphans. Inlinks per post 1 → 6; home outlinks 1 → 12; H2 per post 0 → 1–10; H1 without "\| OSL" |
| Real-content check | Renderer run on all 11 live posts | Headings correct after fixes; `waterproofing-contractor-in-patna` has no blank lines, so it stays one paragraph (owner to add blank lines) |
| Mobile visual + form | Playwright 412 px | No horizontal overflow; headings, lists, call links, related links render; Send disabled for "12345" with hint, enabled for "+91 70709 96655" |
| GA4 | Build with `VITE_GA_ID=G-TEST123` vs without | With ID: tag + 3 events in bundle. Without: no GA code (removed at build) |
| Lighthouse mobile, median of 3 | Same machine, same content; before = commit `cdd3b1b` | see below |

| Page | Perf | LCP | FCP | TBT | CLS | A11y |
|---|---|---|---|---|---|---|
| `/` before → after | 78 → 75 | 3.95 → 3.97 s | 2.32 → 2.17 s | 406 → 496 ms (runs vary 280–738) | 0 → 0.002 | 100 → 100 |
| post before → after | 84 → 93 | 2.89 → 2.41 s | 2.80 → 2.16 s | 287 → 157 ms | 0 → 0 | 95 → 100 |
| `/blogs` before → after | 69 → 76 | 3.93 → 3.82 s | 2.80 → 2.21 s | 547 → 410 ms | 0.002 → 0.002 | 95 → 100 |

**Home LCP not improved.** Diagnosis: with app JS blocked, LCP = 1.10 s (= FCP). With JS, React (`createRoot`) replaces the prerendered DOM and Chrome records the new hero subtitle as a later LCP (~3.4–4.0 s). Fonts are not the cause (fonts blocked: still 3.4 s). Fix for a later phase: render the public pages with React on the server and use `hydrateRoot`, so React reuses the prerendered DOM.

## Still to verify (owner / reviewer)

| Check | Who |
|---|---|
| One real enquiry on production after deploy → row in admin `inquiries` | owner |
| GA4 Realtime shows `generate_lead`, `click_to_call`, `click_whatsapp` (after `VITE_GA_ID` is set in Vercel) | owner |
| Rich Results Test on `/`, one post, `/blogs` (A8) | owner / reviewer |
| Search Console URL Inspection; indexing claimed only when GSC confirms | owner |
| PageSpeed Insights field data | reviewer |
