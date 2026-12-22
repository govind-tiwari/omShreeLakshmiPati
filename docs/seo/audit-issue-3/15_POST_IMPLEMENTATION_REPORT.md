# 15 Post-implementation report

## Status

Stage 3 code changes are complete on the working tree. Nothing was committed, pushed or deployed.

## What changed

### Technical SEO and indexability

- Blog sitemap entries use `updated_at` when the field exists and fall back to `created_at`. `/blogs` uses the latest post date. Static service URLs remain in the sitemap if content loading fails.
- `robots.txt` disallows `/admin` and `/admin/`.
- Unknown blog slugs return HTTP 404 with `noindex, nofollow`.
- Home no longer emits a single-item `BreadcrumbList`. Blog index and post pages show visible breadcrumbs with matching `BreadcrumbList` JSON-LD.
- Footer service links point to `/#services` on inner pages and scroll to `#services` on the home page.

### Structured data

- Removed self-serving `Review`/`AggregateRating` markup, `hasOfferCatalog`/`SiteProduct`, unverified `alternateName` and unverified `openingHoursSpecification`.
- `Service.areaServed` now names only the verified service location instead of adding two states.
- Blog `BlogPosting` adds `dateModified` when `updated_at` exists.
- Retained: `HomeAndConstructionBusiness`, `WebSite`, `FAQPage`, `BreadcrumbList`, `Service` and `BlogPosting`.

### Performance

- Hero badge, heading, subtitle, actions and stats are plain server-rendered elements. Framer Motion no longer keeps LCP text at `opacity: 0` until hydration. Decorative orbs keep their animation.
- No new client dependencies were added.

### Conversion and analytics

- Contact form adds required Location, Enquiry Type (`Quotation`, `Site inspection`, `General enquiry`), a hidden honeypot field and inline accessible errors.
- Client and server share `validateInquiry`. The form posts to `/api/inquiry`; the route validates again and inserts into `inquiries` without `.select()`.
- GA4 events: `phone_click`, `whatsapp_click`, `form_start`, `form_submit`, `inspection_request`, `quotation_request`. `qualified_lead` is not emitted because the business has no verified qualification step.
- Service pages and blog posts end with call and WhatsApp actions. Blog posts link to contact actions inside the article flow.
- Removed "Free quote." from the home description and "Get Free Quote" from the hero. "Free" claims are not made without business confirmation.

### Service content and local relevance

- Four service pages now include: common causes, inspection and diagnosis, materials, process, maintenance advice and property types.
- Bathroom warranty FAQ no longer promises broad coverage; it states that terms depend on scope, materials and site condition.
- Service meta descriptions are 137-146 characters.

## Verification

| Check | Result |
|---|---|
| `npm run typecheck` | Passed |
| `npm test` | 19 passed, 0 failed (5 new enquiry tests) |
| `CONTENT_FIXTURE=tests/fixtures/content.json npm run build` | Passed; 18 static pages built |
| Sitemap XML inspection | 10 URLs; blog dates use `created_at` fallback in fixture; `/blogs` uses latest post date |
| Robots inspection | `Disallow: /admin`, `Disallow: /admin/`, sitemap URL present |
| JSON-LD parse check (home, services, blogs, service, blog) | Valid JSON; no review/rating or product catalog types |
| Runtime routes (local `next start`) | `/`, `/blogs`, blog, service, robots, sitemap = 200; `/admin` = 200 with `X-Robots-Tag: noindex`; unknown blog = 404 with `noindex, nofollow` |
| `/api/inquiry` | Empty payload = 400 with field errors; honeypot = 200; valid payload without Supabase env = 503 |
| Browser check (Playwright, local build) | Hero H1 visible with `opacity: 1`; empty submit shows inline errors; valid submit shows server error alert; blog breadcrumbs, footer links and CTA links correct; no horizontal overflow at 390px |
| Real Supabase insert | Not tested: no credentials in this environment |
| Production deploy / live crawl | Not run: deployment requires approval |

## Remaining manual tasks

1. Set `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_GA_ID` in Vercel. Confirm the existing `public insert inquiries` RLS policy is active before launch.
2. Test one real enquiry on staging or production and confirm it appears in the admin panel.
3. Confirm business facts before publishing: phone numbers, WhatsApp number, email, full address and PIN, opening hours, founding year and project/client/experience stats.
4. Confirm whether free inspections or free quotations are offered. If yes, add the claim with approved wording. The admin email template still says "FREE inspection"; it was left unchanged.
5. Confirm the warranty policy and testimonial authenticity. Visible testimonials still come from Supabase, but review schema was removed.
6. Review the new service content (causes, inspection, maintenance, property types) with the field team.
7. Add a `blogs.updated_at` column only if schema changes are approved. Until then sitemap and `dateModified` fall back to `created_at`. The same applies if optional `dateModified` is wanted for all posts.
8. Define a real `qualified_lead` rule if the business wants that event. It is intentionally not tracked now.
9. Run Google Rich Results Test and Schema Markup Validator on production URLs. Run PageSpeed Insights/Lighthouse mobile and desktop on `/`, a service page and a blog post.
10. Submit the production sitemap in Google Search Console and request indexing for changed URLs. Watch GA4 event arrival and mark key events.

## Deployment instructions (after approval)

1. Review `git diff` and run `npm run typecheck`, `npm test` and `CONTENT_FIXTURE=tests/fixtures/content.json npm run build`.
2. Build and verify against the production Supabase project in a preview environment.
3. Confirm `/api/inquiry` can insert an enquiry in the preview environment.
4. Merge or push only with explicit approval, then deploy the approved commit on Vercel.
5. After deployment: test `/robots.txt`, `/sitemap.xml`, one service page, one blog post and one enquiry submission. Then submit the sitemap and watch Search Console.
