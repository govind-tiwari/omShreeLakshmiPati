# 12 Prioritised implementation plan

Nothing here is implemented. Each phase needs approval. No deployment without approval. Every phase: build, `npm test`, crawl or Lighthouse check, change record in 13.

## Phase A — code (one focused PR per row group)

| ID | P | Evidence | Problem → root cause | Change | Files | Effort | Risk | Test / success measure |
|---|---|---|---|---|---|---|---|---|
| A1 | P0 | 01 #1, 10 | Form likely fails → `.select()` after insert with no SELECT policy | Public enquiry insert without `.select().single()`; keep admin path unchanged | `src/lib/db.js`, `src/hooks/useDB.js` | S | Low (no policy change, nothing exposed) | Insert as `anon` on a local/staging Supabase succeeds; owner production test; row visible in admin |
| A2 | P1 | 10 | Leads without contact data → only name required | Require a valid phone; link labels to inputs | `ContactFooter.jsx` (+ small validator test) | S | Low | Unit test; Lighthouse a11y; manual submit |
| A3 | P0 | 01 #3 | No measurement → no tag | GA4 tag loaded only when `VITE_GA_ID` is set; events `generate_lead`, `click_to_call`, `click_whatsapp` | `index.html` or `src/main.jsx`, `ContactFooter.jsx` | S | Low; needs owner GA4 ID; privacy note | GA4 Realtime/DebugView shows the 3 events |
| A4 | P1 | 03 | Posts have no H2/lists → `contentHtml()` makes only `<p>` | One shared renderer: heading lines → `h2`, "- " → `ul`, "N. …?" → `h3`; escape all text. Used by prerender and BlogPost.jsx | `src/utils/seo.js`, `scripts/prerender.mjs`, `src/pages/BlogPost.jsx`, tests | M | Medium: a wrong guess makes a sentence a heading. Mitigation: strict rule (single line, ≤ 90 chars, no final full stop) + fixture tests on real post text | Tests; crawl shows H2 count > 0 on 11 posts; visual check |
| A5 | P1 | 03 | Posts 1 inlink → home has no service links | "Our services" links to all posts on home (static + app); "Related services" on posts | `prerender.mjs`, `Sections.jsx`, `BlogPost.jsx` | S–M | Low | Crawl: inlinks per post ≥ 3 |
| A6 | P1 | 11 | Mobile LCP 5.0 s → animated `opacity:0` hero + blocking fonts | Hero text visible at first paint (no initial opacity 0 on LCP text); load fonts non-blocking (`media=print` swap or preload + `display=swap`) | `Hero` component, `index.html` | S | Low; small visual change in animation | Lighthouse mobile home LCP and FCP before/after, 3 runs median |
| A7 | P2 | 03 | H1 repeats "\| OSL…" | Strip a trailing `\| OSL…` from the visible H1 only | `seo.js`, `BlogPost.jsx`, `prerender.mjs` | S | Low | Test + crawl |
| A8 | P2 | 03 | Product-type catalog may raise Rich Results warnings | Run Rich Results Test; if flagged, change items to `Service`/`Thing` or remove | `prerender.mjs` | S | Low | Rich Results Test: 0 errors |
| A9 | P3 | 03 | Contrast fails on posts | Darker amber/steel on white backgrounds only | `BlogPost.jsx` / CSS | S | Low (brand colour) — owner approval | Lighthouse a11y |

## Phase B — owner / infrastructure (no code)

| ID | P | Action |
|---|---|---|
| B1 | P0 | Remove the 4 sample testimonials unless they are real and permitted |
| B2 | P0 | Create GA4 property and Search Console (domain property); submit sitemap |
| B3 | P1 | Remove "Focus Keywords"/"SEO Keywords" text; rename services; shorten 6 descriptions |
| B4 | P1 | Google Business Profile check/creation; real reviews |
| B5 | P2 | Vercel: redirect apex domain to www (Domains settings) |
| B6 | P2 | Answer the business questions in 07 |
| B7 | P2 | Cannibalisation decisions (08 B) |

## Not planned

New location pages, competitor-name pages, link buying, new dependencies, URL changes, redesign.

## Risks

- A4 changes how every post looks. Visual check of all 11 posts is required.
- A3 adds a third-party script (GA4): small performance cost; privacy notice may be needed.
- B1 reduces visible "social proof" short-term; fake reviews are a larger risk.
