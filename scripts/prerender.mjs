// Post-build step (runs after `vite build`): turns the client-rendered app into crawlable pages.
// It reads the public website content from Supabase and writes, into dist/:
//   index.html, blogs.html, blog/<slug>.html  page-specific <head>, JSON-LD and static HTML content
//   app.html                                  SPA shell for routes not prerendered (posts published after this build)
//   404.html, sitemap.xml, robots.txt
// Each page also embeds the content as window.__OSL_DATA__, so the app renders it without waiting for Supabase.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import {
  BLOG_LIST_DESC, BLOG_LIST_TITLE, blogDescription, blogHeading, blogPath, blogTitle, esc, plainExcerpt, postHtml,
  relatedBlogs, toSlug, youTubeId,
} from '../src/utils/seo.js'

export { esc }

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
export const DEFAULT_SITE_URL = 'https://www.waterproofingoslservices.com'

const DEFAULT_NAME = 'OSL Waterproofing Solution & Chemicals'
// Trading name shown in the site's About text; Google suggests "om shree lakshmipati enterprises patna" (docs/seo/research).
const ALT_NAME = 'Om Shree Lakshmipati Enterprises'
const LOGO = { path: '/oslLogo.jpeg', width: 1024, height: 1024 }
const NAV_LOGO = '/logo-80.webp'

// ── Escaping ─────────────────────────────────────────────────
// JSON placed inside <script>: escape "<" so stored text can never close the tag.
export const scriptJson = (value) =>
  JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replaceAll(String.fromCharCode(0x2028), '\\u2028')
    .replaceAll(String.fromCharCode(0x2029), '\\u2029')

const dateLabel = (iso) =>
  iso ? new Date(iso).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : ''
const unescapeHtml = (s = '') =>
  s.replace(/&(amp|lt|gt|quot|#39);/g, (_, e) => ({ amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'" })[e])
const isoDate =(iso) => (iso ? new Date(iso).toISOString().slice(0, 10) : undefined)
const telHref = (phone = '') => `tel:${String(phone).replace(/[^\d+]/g, '')}`
const bySort = (list = []) => [...list].sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))

// ── Content ──────────────────────────────────────────────────
async function fetchTable(base, key, query) {
  const res = await fetch(`${base}/rest/v1/${query}`, {
    headers: { apikey: key, Authorization: `Bearer ${key}` },
    signal: AbortSignal.timeout(20000),
  })
  if (!res.ok) throw new Error(`Supabase ${query.split('?')[0]}: HTTP ${res.status}`)
  return res.json()
}

export async function loadContent(env) {
  if (env.PRERENDER_DATA) return JSON.parse(await readFile(env.PRERENDER_DATA, 'utf8'))
  const base = env.VITE_SUPABASE_URL?.replace(/\/+$/, '')
  const key = env.VITE_SUPABASE_ANON_KEY
  if (!base || !key) throw new Error('VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY is not set')
  const get = (query) => fetchTable(base, key, query)
  // Same tables and order as loadPublic() in src/lib/db.js; only published blogs.
  const [company, heroSlides, siteProducts, services, testimonials, siteProjects, blogs] = await Promise.all([
    get('company?select=*&limit=1').then((rows) => rows[0] || {}),
    get('hero_slides?select=*&order=sort_order'),
    get('site_products?select=*&order=sort_order'),
    get('services?select=*&order=sort_order'),
    get('testimonials?select=*&order=created_at'),
    get('site_projects?select=*&order=sort_order'),
    get('blogs?select=*&published=eq.true&order=created_at.desc'),
  ])
  return { company, heroSlides, siteProducts, services, testimonials, siteProjects, blogs }
}

// ── <head> ───────────────────────────────────────────────────
function headTags({ site, path, title, description, type = 'website', image, imageAlt, robots, jsonLd, siteName }) {
  const url = path == null ? null : site + path
  const img = image || { url: site + LOGO.path, width: LOGO.width, height: LOGO.height }
  return [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    robots && `<meta name="robots" content="${esc(robots)}" />`,
    url && `<link rel="canonical" href="${esc(url)}" />`,
    `<meta property="og:type" content="${type}" />`,
    `<meta property="og:site_name" content="${esc(siteName)}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    url && `<meta property="og:url" content="${esc(url)}" />`,
    `<meta property="og:image" content="${esc(img.url)}" />`,
    img.width && `<meta property="og:image:width" content="${img.width}" />`,
    img.height && `<meta property="og:image:height" content="${img.height}" />`,
    `<meta property="og:image:alt" content="${esc(imageAlt || title)}" />`,
    `<meta name="twitter:card" content="${image ? 'summary_large_image' : 'summary'}" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    `<meta name="twitter:image" content="${esc(img.url)}" />`,
    jsonLd && `<script type="application/ld+json">${scriptJson(jsonLd)}</script>`,
  ].filter(Boolean).join('\n    ')
}

const businessId = (site) => `${site}/#business`

function businessJsonLd(site, company, products = []) {
  const name = company.name || DEFAULT_NAME
  const business = {
    '@type': 'HomeAndConstructionBusiness',
    '@id': businessId(site),
    name,
    alternateName: name === ALT_NAME ? undefined : ALT_NAME,
    // Only the verified area. Other cities named in posts are unverified (docs/seo/research/BIHAR_LOCATION_SEARCH_ANALYSIS.md).
    areaServed: [
      { '@type': 'City', name: 'Patna' },
      { '@type': 'State', name: 'Bihar' },
    ],
    // Products come from the site_products table, so the catalog matches what the page shows.
    hasOfferCatalog: products.length ? {
      '@type': 'OfferCatalog',
      name: 'Waterproofing chemicals',
      itemListElement: bySort(products).filter((p) => p.name).map((p) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Product', name: p.name, category: p.category || undefined },
      })),
    } : undefined,
    url: `${site}/`,
    logo: { '@type': 'ImageObject', url: site + LOGO.path, width: LOGO.width, height: LOGO.height },
    image: site + LOGO.path,
    description: company.tagline || undefined,
    telephone: company.phone1 || undefined,
    email: company.email || undefined,
    foundingDate: company.founded || undefined,
    // Matches the "Patna, Bihar" location and "Mon–Sat: 9 AM – 7 PM" hours shown on the site.
    address: {
      '@type': 'PostalAddress',
      streetAddress: company.address || undefined,
      addressLocality: 'Patna',
      addressRegion: 'Bihar',
      addressCountry: 'IN',
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '09:00',
      closes: '19:00',
    },
  }
  return {
    '@context': 'https://schema.org',
    '@graph': [
      business,
      { '@type': 'WebSite', '@id': `${site}/#website`, url: `${site}/`, name, inLanguage: 'en-IN', publisher: { '@id': businessId(site) } },
    ],
  }
}

function breadcrumbs(site, trail) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: site + path })),
  }
}

function blogImage(blog) {
  const yt = youTubeId(blog.youtube_url)
  if (yt) return { url: `https://img.youtube.com/vi/${yt}/hqdefault.jpg`, width: 480, height: 360 }
  return blog.image_url ? { url: blog.image_url } : null
}

// ── Static body (a plain-HTML version of what the app renders) ──
const nav = (prefix) => `<header class="navbar">
  <a class="navbar-logo" href="/"><img src="${NAV_LOGO}" width="40" height="40" alt="OSL Waterproofing Solution &amp; Chemicals logo" /></a>
  <nav aria-label="Main"><ul class="navbar-links">
    ${[['home', 'Home'], ['about', 'About'], ['products', 'Products'], ['services', 'Services'], ['projects', 'Projects'], ['contact', 'Contact']]
      .map(([id, label]) => `<li><a href="${prefix}#${id}">${label}</a></li>`).join('')}
    <li><a href="/blogs">Blog</a></li>
  </ul></nav>
</header>`

const footer = (c) => `<footer class="footer">
  <p><strong>${esc(c.name || DEFAULT_NAME)}</strong></p>
  <address>
    ${c.phone1 ? `<a href="${esc(telHref(c.phone1))}">${esc(c.phone1)}</a>` : ''}
    ${c.phone2 ? ` · <a href="${esc(telHref(c.phone2))}">${esc(c.phone2)}</a>` : ''}
    ${c.email ? ` · <a href="mailto:${esc(c.email)}">${esc(c.email)}</a>` : ''}
    ${c.address ? `<br />${esc(c.address)}` : ''}
  </address>
</footer>`

// Same list as the Services section in Sections.jsx: links from the home page to every service post.
const postLinks = (list) => list.map((b) => `<li><a href="${esc(blogPath(b.slug))}">${esc(blogHeading(b))}</a></li>`).join('')
const serviceGuides = (blogs = []) => {
  const list = blogs.filter((b) => b.published !== false && toSlug(b.slug))
  return list.length ? `<nav class="service-guides" aria-label="Service guides"><h3>Read more about each service</h3><ul>${postLinks(list)}</ul></nav>` : ''
}

function homeBody(d) {
  const c = d.company || {}
  const slide = bySort(d.heroSlides)[0] || { title: 'Expert Waterproofing Contractors', subtitle: 'Serving Patna, Bihar since 2014' }
  const cards = (list, render) => `<ul>${bySort(list).map((x) => `<li>${render(x)}</li>`).join('')}</ul>`
  return `${nav('')}
<main>
  <!-- Same structure and inline styles as Hero.jsx: the app replaces this node, and an identical layout means
       no layout shift and no later, larger LCP entry (the subtitle is the LCP element on mobile). -->
  <section class="hero" id="home"><div class="hero-grid"></div><div class="hero-content">
    <div class="hero-badge">Trusted Since ${esc(c.founded || '2014')} · Patna, Bihar</div>
    <div style="position: relative; height: 140px; display: flex; align-items: center; justify-content: center; margin-bottom: 1.25rem;">
      <h1 class="hero-title" style="position: absolute; margin: 0;"><em>${esc(slide.title)}</em></h1>
    </div>
    <p class="hero-subtitle">${esc(slide.subtitle)}</p>
    <div class="hero-actions"><a class="btn btn-primary" href="#contact" style="padding: .85rem 2rem; font-size: .9rem;">Get Free Quote</a> <a class="btn btn-outline" href="#services" style="padding: .85rem 2rem; font-size: .9rem;">Our Services</a></div>
    <div class="hero-stats">
      <div><div class="hero-stat-num">${esc(c.projects || '500+')}</div><div class="hero-stat-lbl">Projects Done</div></div>
      <div><div class="hero-stat-num">${esc(c.clients || '300+')}</div><div class="hero-stat-lbl">Happy Clients</div></div>
      <div><div class="hero-stat-num">${esc(c.experience || '10+')}yrs</div><div class="hero-stat-lbl">Experience</div></div>
    </div>
  </div><div class="hero-scroll">scroll ↓</div></section>
  <section class="section" id="about">
    <h2 class="section-title">Welcome to OSL Waterproofing</h2>
    <p class="section-sub">${esc(c.about)}</p>
    <h3>Our Vision</h3><p>${esc(c.vision)}</p>
    <h3>Our Mission</h3><p>${esc(c.mission)}</p>
  </section>
  <section class="section" id="products">
    <h2 class="section-title">Waterproofing Chemicals in Patna</h2>
    ${cards(d.siteProducts, (p) => `${p.image_url ? `<img src="${esc(p.image_url)}" alt="${esc(p.name)}" loading="lazy" width="280" height="140" />` : ''}<h3>${esc(p.name)}</h3><p>${esc(p.category)}</p><p>${esc(p.description)}</p>`)}
  </section>
  <section class="section" id="services">
    <h2 class="section-title">Waterproofing Services in Patna, Bihar</h2>
    ${cards(d.services, (s) => `<h3>${esc(s.name)}</h3><p>${esc(s.description)}</p>`)}
    ${serviceGuides(d.blogs)}
  </section>
  <section class="section" id="projects">
    <h2 class="section-title">Our Latest Projects</h2>
    ${cards(d.siteProjects, (p) => `<h3>${esc(p.name)}</h3><p>${esc(p.description)}</p>`)}
  </section>
  <section class="section" id="testimonials">
    <h2 class="section-title">What Our Customers Say</h2>
    ${(d.testimonials || []).map((t) => `<blockquote><p>${esc(t.text)}</p><footer>${esc(t.name)}${t.role ? `, ${esc(t.role)}` : ''}</footer></blockquote>`).join('')}
  </section>
  <section class="section" id="contact">
    <h2 class="section-title">Contact Us</h2>
    <p>Hours: Mon–Sat: 9 AM – 7 PM</p>
    ${c.phone1 ? `<p><a href="https://wa.me/${esc(String(c.phone1).replace(/\D/g, ''))}">Chat on WhatsApp</a></p>` : ''}
  </section>
</main>
${footer(c)}`
}

function blogListBody(d) {
  const items = (d.blogs || []).filter((b) => b.published !== false).map((b) => `<li><article>
    <h2><a href="${esc(blogPath(b.slug))}">${esc(blogHeading(b))}</a></h2>
    <p><time datetime="${esc(isoDate(b.created_at))}">${esc(dateLabel(b.created_at))}</time></p>
    <p>${esc(blogDescription(b))}</p>
  </article></li>`).join('\n  ')
  return `${nav('/')}
<main>
  <h1>Waterproofing Tips &amp; Updates</h1>
  <p>${esc(BLOG_LIST_DESC)}</p>
  ${items ? `<ul>\n  ${items}\n  </ul>` : '<p>More articles coming soon!</p>'}
</main>
${footer(d.company || {})}`
}

function blogPostBody(d, b) {
  const related = relatedBlogs(d.blogs, b)
  const yt = youTubeId(b.youtube_url)
  const media = yt
    ? `<p><a href="https://www.youtube.com/watch?v=${yt}"><img src="https://img.youtube.com/vi/${yt}/hqdefault.jpg" width="480" height="360" alt="${esc(b.title)} (video)" /></a></p>`
    : b.image_url ? `<p><img src="${esc(b.image_url)}" alt="${esc(b.title)}" /></p>` : ''
  return `${nav('/')}
<main><article>
  <nav aria-label="Breadcrumb"><a href="/">Home</a> › <a href="/blogs">Blog</a> › ${esc(blogHeading(b))}</nav>
  <p><time datetime="${esc(isoDate(b.created_at))}">${esc(dateLabel(b.created_at))}</time></p>
  <h1>${esc(blogHeading(b))}</h1>
  ${media}
  <div class="post-content">${postHtml(b.content, b.title)}</div>
  ${related.length ? `<nav class="related-posts" aria-label="Related services"><h2>Related waterproofing services</h2><ul>${postLinks(related)}</ul></nav>` : ''}
</article></main>
${footer(d.company || {})}`
}

// ── Pages ────────────────────────────────────────────────────
export function buildPages(template, content, site) {
  const d = content || {}
  const company = d.company || {}
  const siteName = company.name || DEFAULT_NAME
  if (!/<!-- seo:start[\s\S]*?<!-- seo:end -->/.test(template)) throw new Error('dist/index.html has no <!-- seo:start --> … <!-- seo:end --> block')
  if (!template.includes('<div id="root"></div>')) throw new Error('dist/index.html has no empty <div id="root"></div>')
  // The home page title and description are kept in one place: the default block of index.html.
  const defaultBlock = template.match(/<!-- seo:start[\s\S]*?<!-- seo:end -->/)[0]
  const HOME_TITLE = unescapeHtml(defaultBlock.match(/<title>([^<]*)<\/title>/)?.[1] || siteName)
  const HOME_DESC = unescapeHtml(defaultBlock.match(/<meta name="description" content="([^"]*)"/)?.[1] || '')
  const blogs = (d.blogs || []).filter((b) => b.published !== false)
  const embedContent = content ? { ...content, blogs } : null

  const page = ({ head, body = '', data = true, script = true }) => {
    // Function replacers: stored text may contain "$&" or "$'", which a string replacement would expand.
    let html = template.replace(/<!-- seo:start[\s\S]*?<!-- seo:end -->/, () => head)
    // shortcut: every page embeds all published posts in full, fine for tens of posts; strip `content` on non-post pages if pages grow heavy.
    const dataTag = data && embedContent
      ? `\n    <script>window.__OSL_SITE__=${scriptJson(site)};window.__OSL_DATA__=${scriptJson(embedContent)}</script>`
      : ''
    html = html.replace('<div id="root"></div>', () => `<div id="root">${body}</div>${dataTag}`)
    if (!script) html = html.replace(/<script type="module"[^>]*><\/script>\s*/g, '').replace(/<link rel="modulepreload"[^>]*>\s*/g, '')
    return html
  }

  const pages = {}
  pages['index.html'] = page({
    head: headTags({ site, path: '/', title: HOME_TITLE, description: HOME_DESC, siteName, jsonLd: businessJsonLd(site, company, d.siteProducts) }),
    body: content ? homeBody(d) : '',
  })
  // Rewrite target for /blog/* and /admin when no prerendered file exists: default head, no canonical, noindex until the app resolves a real post.
  const noindexBlock = defaultBlock.replace('<!-- seo:end -->', '<meta name="robots" content="noindex" />\n    <!-- seo:end -->')
  pages['app.html'] = page({ head: noindexBlock })
  pages['blogs.html'] = page({
    head: headTags({
      site, path: '/blogs', title: BLOG_LIST_TITLE, description: BLOG_LIST_DESC, siteName,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Blog',
            '@id': `${site}/blogs#blog`,
            url: `${site}/blogs`,
            name: `${siteName} Blog`,
            description: BLOG_LIST_DESC,
            inLanguage: 'en-IN',
            publisher: { '@type': 'Organization', name: siteName, url: `${site}/` },
          },
          breadcrumbs(site, [['Home', '/'], ['Blog', '/blogs']]),
        ],
      },
    }),
    body: content ? blogListBody(d) : '',
  })
  pages['404.html'] = page({
    head: headTags({ site, path: null, title: `Page not found | ${siteName}`, description: HOME_DESC, siteName, robots: 'noindex' }),
    body: `${nav('/')}<main class="section"><h1>Page not found</h1><p>The page you requested does not exist.</p><p><a href="/">Go to the home page</a> · <a href="/blogs">Read the blog</a></p></main>`,
    data: false,
    script: false,
  })

  const posts = []
  for (const b of blogs) {
    const slug = toSlug(b.slug)
    if (!slug || pages[`blog/${slug}.html`]) continue
    const path = blogPath(b.slug)
    const image = blogImage(b)
    const title = blogTitle(b)
    const description = blogDescription(b)
    pages[`blog/${slug}.html`] = page({
      head: headTags({
        site, path, title, description, type: 'article', image, imageAlt: b.title, siteName,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'BlogPosting',
              headline: plainExcerpt(blogHeading(b), 110),
              description,
              datePublished: b.created_at || undefined,
              mainEntityOfPage: site + path,
              image: image ? image.url : site + LOGO.path,
              inLanguage: 'en-IN',
              author: { '@type': 'Organization', name: siteName, url: `${site}/` },
              publisher: {
                '@type': 'Organization',
                name: siteName,
                url: `${site}/`,
                logo: { '@type': 'ImageObject', url: site + LOGO.path, width: LOGO.width, height: LOGO.height },
              },
            },
            breadcrumbs(site, [['Home', '/'], ['Blog', '/blogs'], [blogHeading(b), path]]),
          ],
        },
      }),
      body: blogPostBody(d, b),
    })
    posts.push({ path, lastmod: isoDate(b.created_at) })
  }

  const urls = [
    { path: '/', lastmod: isoDate(company.updated_at) },
    { path: '/blogs', lastmod: posts[0]?.lastmod },
    ...posts,
  ]
  pages['sitemap.xml'] = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${esc(site + u.path)}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`
  pages['robots.txt'] = `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`
  return pages
}

export async function prerender({ env, dist = join(ROOT, 'dist'), log = console }) {
  const site = (env.SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, '')
  const template = await readFile(join(dist, 'index.html'), 'utf8')
  let content = null
  try {
    content = await loadContent(env)
  } catch (e) {
    // On Vercel, fail the build so the previous (complete) deployment stays live.
    if (env.VERCEL) throw new Error(`Prerender could not load website content: ${e.message}`)
    log.warn(`[prerender] No content (${e.message}). Writing pages without content, blog posts or embedded data.`)
  }
  const pages = buildPages(template, content, site)
  for (const [file, html] of Object.entries(pages)) {
    await mkdir(dirname(join(dist, file)), { recursive: true })
    await writeFile(join(dist, file), html)
  }
  log.log(`[prerender] ${site}: wrote ${Object.keys(pages).length} files (${(content?.blogs || []).length} blog posts).`)
  return pages
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { loadEnv } = await import('vite')
  const env = { ...loadEnv('production', ROOT, ''), ...process.env }
  prerender({ env }).catch((e) => {
    console.error(`[prerender] ${e.message}`)
    process.exit(1)
  })
}
