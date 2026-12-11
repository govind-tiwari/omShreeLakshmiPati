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
