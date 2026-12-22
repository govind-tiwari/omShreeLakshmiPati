# OSL Waterproofing Solution & Chemicals

Full-stack business website and admin panel for OSL Waterproofing, built with **Next.js App Router + TypeScript + Supabase** and deployed on Vercel.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router, Server Components, Metadata API) |
| Language | TypeScript (with `allowJs` for legacy admin components) |
| Database | Supabase (PostgreSQL) |
| Auth & Storage | Supabase Auth and Storage (`product-images` bucket) |
| Styling | Existing pure CSS |
| Deployment | Vercel |

## 1. Set up Supabase

1. Create a project in [supabase.com](https://supabase.com).
2. Open **SQL Editor** and run `supabase/schema.sql`.
3. In **Storage**, confirm the public bucket `product-images` exists.
4. In **Authentication → Users**, create the admin user with an email and password. The admin panel uses Supabase Auth; access to business tables requires the `authenticated` role through RLS.

## 2. Environment Variables

```bash
cp .env.example .env.local
```

Fill `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

Optional:

```env
NEXT_PUBLIC_SITE_URL=https://www.waterproofingoslservices.com
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

`SITE_URL` is also accepted as a fallback for `NEXT_PUBLIC_SITE_URL`.

The old `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` names still work as fallbacks in `next.config.ts`.

## 3. Run Locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## 4. Build and Start

```bash
npm run typecheck
npm run build
npm run start
```

The production build renders `/`, `/services`, every `/services/[slug]`, `/blogs`, every published `/blog/[slug]`, `/sitemap.xml`, `/robots.txt` and `/manifest.webmanifest` natively through Next.js. No custom prerender or Vite step is required.

On Vercel, a build without Supabase credentials fails clearly instead of deploying an empty site. For a local offline build using sample data:

```bash
CONTENT_FIXTURE=tests/fixtures/content.json npm run build
```

## 5. Deploy to Vercel

1. Import the repository in Vercel.
2. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` (and optional variables) in project settings.
3. Deploy. Vercel detects Next.js automatically.

Public content pages revalidate every 5 minutes. Published changes reach HTML, metadata, sitemap and JSON-LD without a manual rebuild.

## SEO and Structured Data

- Native `generateMetadata` supplies titles, descriptions, canonical URLs, and absolute Open Graph and Twitter image URLs (default `/og-default.jpg`).
- `app/layout.tsx` injects `HomeAndConstructionBusiness` and `WebSite` JSON-LD site-wide. Review and Product catalog markup are not used.
- The home page adds `FAQPage` JSON-LD for four visible FAQs; each service page adds `BreadcrumbList`, visible breadcrumb navigation and `Service` JSON-LD. The blog index and blog posts also show visible breadcrumbs with `BreadcrumbList` JSON-LD.
- Blog posts link programmatically to related service pages, and service pages link back to related guides.
- `app/sitemap.ts` lists the homepage, service directory, four service pages, blog index and published posts. Blog entries use `updated_at` when present, falling back to `created_at`, and static service URLs stay in the sitemap if content loading fails.
- `app/robots.ts` disallows `/admin` and points crawlers to the canonical sitemap.
- `/admin` is excluded from indexing with metadata, a `robots.txt` disallow rule and an `X-Robots-Tag: noindex` header.
- `/waterproofing-contractor-rajgir` and `/roof-waterproofing-contractor-patna` redirect permanently to their blog URLs.
- The apex domain redirects to `https://www.waterproofingoslservices.com`.
- `app/manifest.ts` preserves the installable web app manifest.

## Admin Access

- Scroll to the bottom of the public footer and open the low-contrast **Admin Login** link, or visit `/admin`.
- Sign in with the Supabase Auth user created in Step 1. There is no hardcoded password in source code.
- On sign-in, the panel loads admin-only data (clients, orders, inventory, employees, inquiries and drafts). The public site only reads published records.
- Image uploads use browser compression and the `product-images` Storage bucket.

## Tests

```bash
npm test
```

The test suite covers URL/slug normalization, meta titles and descriptions, YouTube URL validation, phone links, post HTML formatting, related posts, Indian mobile validation and enquiry form validation.

## Project Structure

```
app/
  layout.tsx              Root metadata, fonts, business JSON-LD
  page.tsx                Home page (Server Component, FAQ schema)
  services/page.tsx       Waterproofing service directory
  services/[slug]/page.tsx  Four static service landing pages
  blogs/page.tsx          Blog index
  blog/[slug]/page.tsx    Published blog posts (SSG + ISR, metadata, JSON-LD)
  admin/page.tsx          Admin entry (client-side auth)
  admin/[...slug]/page.tsx  Redirect nested admin URLs to /admin
  api/inquiry/route.ts    Public enquiry endpoint (validation, honeypot, insert)
  sitemap.ts, robots.ts   Native SEO routes
  manifest.ts             PWA manifest
  not-found.tsx           404 page
src/
  components/
    Analytics.tsx         GA4 loader (next/script, afterInteractive)
    seo/                  FAQ, Breadcrumb and Service JSON-LD components
    admin/                Admin app shell and existing admin panels
    public/               Public site, sections, navbar, contact footer
  hooks/useDB.js          Supabase CRUD state and actions
  lib/
    supabase/client.ts    Browser client
    supabase/server.ts    Public Server Component client
    supabase/storage.ts   Image upload/delete
    content.ts            Cached public content loader
    metadata.ts           Metadata builder
    services.ts           Service landing page data and related links
    site.ts, types.ts     Site constants and shared types
    db.js                 CRUD operations and inventory logic
  styles/globals.css      Site and admin styles
  utils/                  SEO helpers, JSON-LD builders, analytics, helpers
supabase/schema.sql       Tables, RLS policies and storage setup
tests/                    Node tests and content fixture
```

## Feature Summary

### Public Website

- Hero slides, products, services, testimonials and projects read from Supabase.
- Products show uploaded images through `next/image`.
- Home page links to published service guides.
- Contact form validates name, phone, location and optional fields on the client and in `/api/inquiry`, uses a honeypot field, inserts inquiries and shows inline errors.
- Blog index and posts support YouTube videos and uploaded images.

### Admin Panel

- Website editors for company info, hero slides, products, services, testimonials and blogs.
- Business tools for clients, inquiries, orders/invoices, inventory, employees, salaries and notifications.
- Creating an invoice deducts linked inventory; editing/deleting restores stock and logs transactions.
- Printable invoice, payslip, warranty and quote views open in a separate window.

## Customisation

| What | Where |
|---|---|
| Brand colours | `:root` in `src/styles/globals.css` |
| Site URL / brand | `src/lib/site.ts` |
| GST rate | `src/utils/helpers.js` (`gst()`) |
| Phone / WhatsApp constants | `src/lib/site.ts` |
| Public URL redirects / headers | `next.config.ts` |
