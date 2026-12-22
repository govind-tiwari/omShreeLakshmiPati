# 13 File changelog

## Stage 1 (2026-12-11)

No source file was changed. Only these reports and `raw/` were created.

## Stage 2, Phase A (2026-12-12, approved by the user; not committed, not deployed)

| ID | Change | Files |
|---|---|---|
| A1 | Enquiry insert without `.select().single()` (public role has INSERT but no SELECT policy) | `src/lib/db.js`, `src/hooks/useDB.js` |
| A2 | Phone required and validated (`validPhone`); labels linked to inputs; phone hint with `aria-live`; contact-block numbers are `tel:` links | `src/components/public/ContactFooter.jsx`, `src/utils/helpers.js` |
| A3 | GA4 only when `VITE_GA_ID` is set; events `generate_lead`, `click_to_call`, `click_whatsapp`; no personal data; admin excluded | `src/utils/analytics.js` (new), `src/main.jsx`, `ContactFooter.jsx` |
| A4 | Shared `postHtml`: heading lines → h2/h3, "- " lines → ul, phone numbers → tel: links, all text escaped. Used by prerender and the app | `src/utils/seo.js`, `scripts/prerender.mjs`, `src/pages/BlogPost.jsx`, `src/styles/globals.css` |
| A5 | Home links to every published post; each post links 4 related posts | `scripts/prerender.mjs`, `Sections.jsx`, `PublicSite.jsx`, `BlogPost.jsx`, `globals.css` |
| A6 | Google Fonts non-blocking; `registerSW.js` deferred; static hero markup matches `Hero.jsx` (removes a layout shift). A tried `initial={false}` on the hero was **reverted** (no LCP gain, added CLS 0.051) | `index.html`, `vite.config.js`, `scripts/prerender.mjs` |
| A7 | Visible H1/link text without the "\| OSL…" suffix (`blogHeading`) | `seo.js`, `prerender.mjs`, `BlogPost.jsx`, `BlogList.jsx` |
| A8 | **Not done**: needs the Google Rich Results Test (browser tool). Owner/reviewer to run it on `/` | — |
| A9 | Text colours on white pages: `--amber-ink` #a85a12 (5.1:1), `--steel-ink` #56677d (5.8:1) | `globals.css`, `BlogPost.jsx`, `BlogList.jsx` |
| Tests | 6 new tests (renderer incl. review edge cases, helpers, prerender output) | `tests/prerender.test.mjs` (git-ignored by the current `.gitignore`) |

## Stage 3 (2026-12-22, code changes only; not committed, not deployed)

| ID | Change | Files |
|---|---|---|
| S1 | Sitemap: blog `updated_at ?? created_at`, `/blogs` lastmod = latest post, static service URLs survive content load failure, invalid date guard | `app/sitemap.ts`, `src/lib/types.ts` |
| S2 | Robots disallows `/admin` and `/admin/` | `app/robots.ts` |
| S3 | Removed self-serving `Review`/`AggregateRating`, `hasOfferCatalog`/`SiteProduct`, unverified `alternateName` and `openingHoursSpecification`; removed home single-item breadcrumb; `Service.areaServed` uses `service.location` only | `src/utils/structured-data.ts`, `app/page.tsx`, `app/services/[slug]/page.tsx` |
| S4 | Blog index and posts show visible breadcrumbs with `BreadcrumbList`; unknown blog post metadata is `noindex, nofollow`; blog posts add a call/WhatsApp CTA | `app/blogs/page.tsx`, `app/blog/[slug]/page.tsx`, `src/components/seo/BreadcrumbSchema.tsx`, `src/styles/globals.css` |
| S5 | Hero text is server-visible without Framer Motion mounts; "Get Free Quote" -> "Get a Quote"; home description drops "Free quote." | `src/components/public/Hero.jsx`, `app/page.tsx` |
| S6 | Enquiry form: shared validation helper, `/api/inquiry` route (server validation, honeypot, insert without `.select()`), location + enquiry type fields, inline accessible errors, no `alert()`; events `phone_click`, `whatsapp_click`, `form_start`, `form_submit`, `inspection_request`, `quotation_request`; no `qualified_lead` | `src/utils/inquiry.js` (new), `app/api/inquiry/route.ts` (new), `src/components/public/ContactFooter.jsx`, `src/utils/analytics.js`, `src/lib/supabase/server.ts` |
| S7 | Service pages add common causes, inspection, maintenance and property types; unqualified warranty FAQ removed; meta descriptions trimmed to <=160 chars | `src/lib/services.ts`, `app/services/[slug]/page.tsx` |
| S8 | Footer service links work from inner pages (`/#services`); phone fallback and conditional second phone/email/address | `src/components/public/ContactFooter.jsx`, `src/lib/site.ts` |
| S9 | Tests: 5 new enquiry validation tests | `tests/inquiry.test.mjs` (new) |
| S10 | README SEO/contact/tests notes updated | `README.md` |
