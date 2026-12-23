// Shared by React components and Next.js server routes, so keep it free of browser and React APIs.

export const BRAND = 'OSL Waterproofing'
export const SITE_BRAND = 'OSL Waterproofing Solution & Chemicals'
export const REDIRECTED_BLOG_SLUGS = new Set(['waterproofing-services-in-gaya-bihar'])
export const PLACEHOLDER_BLOG_LABELS =
  /\b(?:SEO\s+Meta\s+Details|SEO\s+Meta\s+Title|SEO\s+Meta\s+Description|URL\s+Slug|Blog\s+Title|YouTube\s+Video\s+URL|Published\s+to\s+Website|Add\s+YouTube\s+Video\s+URL|After\s+Publishing)\b/i
export const MIN_BLOG_CONTENT_CHARS = 120

export const BLOG_LIST_TITLE = `Waterproofing Tips & Updates | ${BRAND}`
export const BLOG_LIST_DESC =
  'Read our latest articles, watch videos, and stay informed about the best waterproofing practices and solutions in Patna.'

// Some stored slugs are full URLs from an older site or carry stray slashes; reduce every slug to one clean path segment.
export function toSlug(raw = '') {
  return String(raw)
    .trim()
    .replace(/^https?:\/+[^/]+/i, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export const blogPath = (slug) => `/blog/${toSlug(slug)}`

export function findBlog(blogs = [], slug) {
  const wanted = toSlug(slug)
  return wanted ? blogs.find((b) => toSlug(b.slug) === wanted) : undefined
}

const BRAND_VARIANTS = /\bOSL\s+Waterproofing\s+Solution\s*(?:&|\||and)\s*(?:Services|Chemicals)\b/gi
const TITLE_STUFFING = [
  [
    /\bWaterproofing\s+Services?\s*\|\s*(?:Waterproofing\s+)?Contractor\s*\|\s*(?:Waterproofing\s+)?Company\b/gi,
    'Waterproofing Contractor',
  ],
  [/\bWaterproofing\s+Services?\s*\|\s*Waterproofing\s+Contractor\b/gi, 'Waterproofing Contractor'],
]

export function cleanSeoText(value = '') {
  return String(value ?? '')
    .replace(/https?:\/\/waterproofingoslservices\.com/gi, 'https://www.waterproofingoslservices.com')
    .replace(/\r\n?/g, '\n')
    .replace(/^\s*(?:SEO\s+)?Meta\s+Title\s*:?\s*/i, '')
    .replace(/^\s*(?:SEO\s+)?Meta\s+Description\s*:?\s*/i, '')
    .replace(/^\s*["']?URL\s+Slug["']?\s*:.*(?:\n|$)/i, '')
    .replace(/\s+/g, ' ')
    .trim()
}

export function normalizeBrand(value = '') {
  return String(value ?? '').replace(BRAND_VARIANTS, SITE_BRAND)
}

function simplifyTitle(value = '') {
  let out = String(value ?? '')
  for (const [pattern, replacement] of TITLE_STUFFING) out = out.replace(pattern, replacement)
  return out.replace(/\s*\|\s*\|\s*/g, ' | ').replace(/\s+/g, ' ').trim()
}

// Many stored titles already end with "| OSL…"; add the brand only when it is missing.
// This CMS post's stored title duplicates the homepage title; give it its own
// until the title is corrected in the CMS.
const BLOG_TITLE_OVERRIDES = {
  'waterproofing-service-contractor-company-in-patna-bihar':
    'Waterproofing Services in Patna — Guide, Cost & Process | OSL',
}

export const blogTitle = (blog = {}) => {
  const override = BLOG_TITLE_OVERRIDES[toSlug(blog.slug || '')]
  if (override) return override
  const raw = cleanSeoText(blog.meta_title || '') || cleanSeoText(blog.title || '')
  const title = normalizeBrand(simplifyTitle(raw)).replace(/\s*\|\s*$/, '')
  if (!title) return BRAND
  return /\bOSL\b/i.test(title) ? title : `${title} | ${BRAND}`
}

export function plainExcerpt(text = '', max = 160) {
  const flat = String(text).replace(/\s+/g, ' ').trim()
  return flat.length <= max ? flat : `${flat.slice(0, max - 1).replace(/\s+\S*$/, '')}…`
}

export const blogDescription = (blog = {}) =>
  plainExcerpt(cleanSeoText(blog.meta_desc || '') || stripKeywordStuffing(blog.content || ''), 160)

const KEYWORD_LABEL = /(?:focus|seo)\s+keywords?\s*:?[\s\S]*$/i
// Some CMS copy has keyword lists appended directly after a URL: "...comBathroom Waterproofing Contractor ...".
const URL_WITH_KEYWORD_TAIL = /(https?:\/\/[a-z0-9.-]+\.[a-z]{2,})(?=[A-Z])[\s\S]*$/
const textLines = (value = '') => String(value).split('\n').map((line) => line.trim()).filter(Boolean)
const SERVICE_KEYWORD = /waterproof|seal|repair|contractor|service|company|grouting|coating|membrane|leakage|basement|terrace|roof|bathroom|toilet|wall|foundation|pool|coba/i

// Editorial notes that made it into published posts. Keep real copy, drop the SEO planning language.
const INTERNAL_SEO_REPLACEMENTS = [
  [/\bOur local SEO coverage includes:[ \t]*/gi, 'Areas we serve include:'],
  [/\bThe following block names are included for district-level local SEO\.?[ \t]*\n?/gi, ''],
  [/\bAdditional local location keywords:[ \t]*/gi, 'Additional nearby areas include:'],
  [/\bPatna District\s*\|\s*All 23 Blocks\s*\|\s*Local SEO Areas\b/gi, 'Patna District | Blocks and Nearby Areas'],
  [/\blocal SEO coverage\b/gi, 'service areas'],
  [/\blocal SEO\b/gi, 'local service area'],
  [/\btargets waterproofing service enquiries across /gi, 'handles waterproofing projects across '],
  [/\bWe target waterproofing requirements in /gi, 'We serve waterproofing projects in '],
  [/\bOur targeted local areas include /gi, 'Nearby areas include '],
  [
    /\bNote: These are location-targeting areas, not a claim that OSL has a separate office or branch in each location\. Confirm exact service availability before booking\./gi,
    'Service availability depends on the project location. Confirm your area before booking.',
  ],
  [/\bMore related OSL waterproofing blogs will be linked here as their verified website URLs become available\.?[ \t]*\n?/gi, ''],
  [/\bFuture district-wise articles will also be connected through relevant internal links\.?[ \t]*\n?/gi, ''],
]

// Visible copy only. Metadata and JSON-LD helpers keep using the raw stored values.
export function stripKeywordStuffing(value = '') {
  let cleaned = String(value ?? '')
    .replace(/https?:\/\/waterproofingoslservices\.com/gi, 'https://www.waterproofingoslservices.com')
    .replace(/\r\n?/g, '\n')
    .replace(KEYWORD_LABEL, '')
    .replace(URL_WITH_KEYWORD_TAIL, '$1')
  for (const [pattern, replacement] of INTERNAL_SEO_REPLACEMENTS) cleaned = cleaned.replace(pattern, replacement)
  cleaned = cleaned
    .replace(/(?:^|\n)[ \t]*Local[ \t]*(?=\n|$)/g, '\n')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
  return stripKeywordListTail(normalizeBrand(cleaned))
}

// Older CMS posts sometimes end with four or more bare keyword lines and no label.
export function stripKeywordListTail(value = '') {
  const text = String(value ?? '').trim()
  if (!text) return ''
  const lines = text.split('\n')
  let end = lines.length
  let removed = 0
  while (end > 0) {
    const line = lines[end - 1].trim()
    const isBareKeyword =
      line.length > 0 &&
      line.length <= 120 &&
      !/^[-•*]\s+/.test(line) &&
      !/[.!?]$/.test(line) &&
      SERVICE_KEYWORD.test(line)
    if (!isBareKeyword) break
    end -= 1
    removed += 1
  }
  return removed >= 4 ? lines.slice(0, end).join('\n').trim() : text
}

function isKeywordList(value = '') {
  const items = textLines(value)
  return items.length >= 4 && items.every((line) => line.length <= 120 && !/[.!?]$/.test(line) && SERVICE_KEYWORD.test(line))
}

// Visible card excerpt; blogDescription() remains untouched for metadata.
export const visibleBlogDescription = (blog = {}) =>
  plainExcerpt(stripKeywordStuffing(blog.meta_desc || blog.content || ''), 160)

const ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }
export const esc = (value = '') => String(value ?? '').replace(/[&<>"']/g, (c) => ENTITIES[c])

// Visible heading: a trailing "| OSL …" belongs in <title>, not in the H1 or link text.
export const blogHeading = (blog = {}) => {
  const raw = stripKeywordStuffing(blog.title || '').replace(/\s*\|\s*OSL\b.*$/i, '').trim()
  return normalizeBrand(simplifyTitle(raw)) || String(blog.title || '')
}

const readableHeading = (value = '') =>
  blogHeading({ title: stripKeywordStuffing(value) })
    .replace(/\bPatna\s+Bihar\b/gi, 'Patna, Bihar')
    .replace(/,\s*(?=Jh\b)/i, ', ')
    .replace(/\s+/g, ' ')
    .trim()

export function visibleServiceName(service = {}) {
  const raw = stripKeywordStuffing(service?.name || '').replace(/\s+/g, ' ').trim()
  if (!raw) return ''
  if (raw.length > 90 || (raw.match(/waterproof/gi) || []).length > 2) {
    if (/\bbathroom\b/i.test(raw) && /\btoilet\b/i.test(raw)) {
      return 'Professional Bathroom & Toilet Waterproofing in Patna, Bihar'
    }
    const description = stripKeywordStuffing(service?.description || '')
    const firstLine = textLines(description)[0]
    if (firstLine && firstLine.length <= 90 && !isKeywordList(description)) return readableHeading(firstLine)
  }
  return readableHeading(raw)
}

function serviceFallbackDescription(service = {}) {
  const text = `${service?.name || ''} ${service?.description || ''}`
  if (/rajgir/i.test(text)) return 'Waterproofing services for roofs, basements, bathrooms, walls and terraces in Rajgir, Bihar.'
  if (/expansion\s+joint/i.test(text)) return 'Expansion joint sealing, leakage repair and waterproofing for roofs, basements and buildings in Patna, Bihar.'
  return ''
}

export function visibleServiceDescription(service = {}) {
  const cleaned = stripKeywordStuffing(service?.description || '')
  if (!cleaned || isKeywordList(cleaned)) return serviceFallbackDescription(service)
  return cleaned
}

// Card copy stays short and readable: keep the first two or three complete sentences.
export function serviceCardSummary(service = {}, max = 260) {
  const text = visibleServiceDescription(service)
  if (!text) return 'Practical waterproofing support for homes and buildings. Contact our team to discuss your site.'
  const sentences = text.match(/[^.!?]+[.!?]+/g) || [text]
  const summary = sentences.slice(0, 3).join(' ').replace(/\s+/g, ' ').trim()
  return plainExcerpt(summary || text, max)
}

export function visibleServices(services = []) {
  return (services || []).map((service) => ({
    ...service,
    name: visibleServiceName(service),
    description: visibleServiceDescription(service),
  }))
}

export function visibleHeroSlides(slides = []) {
  return (slides || []).map((slide) => ({
    ...slide,
    title: readableHeading(slide?.title || ''),
    subtitle: stripKeywordStuffing(slide?.subtitle || ''),
  }))
}

// Indian mobile numbers (optional +91), as owners type them in post text.
// Same formats validPhone accepts: 7070996655, 70709 96655, +91-7070996655, +917070996655, 07070996655.
const PHONE = /(?:\+91[\s-]?|\b0|\b)[6-9]\d{4}[\s-]?\d{5}\b/g
// Own-site URLs typed in post text become real internal links (path-only href).
const OWN_URL = /https:\/\/(?:www\.)?waterproofingoslservices\.com(\/[a-z0-9\-/]*)?/gi
const MARKDOWN_LINK = /\[([^\]]+)\]\((\/[a-z0-9\-/]*|https:\/\/(?:www\.)?waterproofingoslservices\.com(?:\/[a-z0-9\-/]*)?)\)/gi
const inline = (line) =>
  esc(line)
    .replace(MARKDOWN_LINK, (m, label, href) => {
      const path = href.replace(/^https:\/\/(?:www\.)?waterproofingoslservices\.com/i, '') || '/'
      return `<a href="${path}">${label}</a>`
    })
    .replace(OWN_URL, (m, path) => `<a href="${path || '/'}">${m}</a>`)
    .replace(PHONE, (m) => `<a href="tel:+91${m.replace(/\D/g, '').slice(-10)}">${m}</a>`)
const BULLET = /^[-•*]\s+/
const NUMBERED = /^\d+[.)]\s/
// A lone short line without sentence punctuation is a heading the author typed on its own line.
// It must end in a letter, digit, "?" or ")" (so not "।", "!", quotes or an emoji).
// Not headings: "Label: value" lines (Business Name: …, Location: …), URLs, phone numbers.
const isHeading = (line) => line.length <= 90 && /[\p{L}\p{M}\p{N}?)]$/u.test(line) && !/https?:\/\/|\d[\d\s-]{8,}\d|^[^:]{1,30}:\s/.test(line)
// Numbered lines ("1. Roof waterproofing", "2. Who provides …?") sit under a section heading, so they get h3.
const heading = (line, tag = NUMBERED.test(line) ? 'h3' : 'h2') =>
  `<${tag}>${inline(blogHeading({ title: line }))}</${tag}>`
const isFaqHeading = (line) => /^frequently asked questions\b/i.test(line)
const isQuestion = (line) => /\?$/.test(line) && isHeading(line)

// Post text is plain text from the admin editor: blank lines separate blocks, "- " starts a list item.
// shortcut: headings are inferred from line shape, not marked up; switch to explicit "## " syntax if authors need control.
export function postHtml(text = '', title = '') {
  // Compare text, not slugs: toSlug() reduces Hindi to '' and would match any Hindi first line.
  const norm = (s) => blogHeading({ title: s }).toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim()
  const h1 = norm(title)
  const blocks = stripKeywordStuffing(text).split(/\n\s*\n/)
    .map((b) => b.split('\n').map((l) => l.trim()).filter(Boolean))
    .filter((lines) => lines.length)
  return blocks.map((lines, i) => {
    if (lines.length === 1 && isHeading(lines[0])) {
      if (i === 0 && h1 && norm(lines[0]) === h1) return '' // repeats the page H1
      return heading(lines[0])
    }
    const isH1Repeat = i === 0 && h1 && norm(lines[0]) === h1
    const body = isH1Repeat ? lines.slice(1) : lines
    if (!body.length) return ''

    // Older posts put a heading directly above its paragraph, or a whole FAQ section in one block.
    if (isFaqHeading(body[0]) && body.length > 1) {
      let html = heading(body[0], 'h2')
      let answer = []
      const flushAnswer = () => {
        if (answer.length) html += `<p>${answer.map(inline).join('<br />')}</p>`
        answer = []
      }
      for (const line of body.slice(1)) {
        if (isQuestion(line)) {
          flushAnswer()
          html += heading(line, 'h3')
        } else {
          answer.push(line)
        }
      }
      flushAnswer()
      return html
    }

    let html = ''
    const start = body.length > 1 && isHeading(body[0]) && !BULLET.test(body[1] || '') ? 1 : 0
    if (start) html += heading(body[0])
    let list = []
    let para = []
    const flush = () => {
      if (para.length) html += `<p>${para.map(inline).join('<br />')}</p>`
      if (list.length) html += `<ul>${list.map((l) => `<li>${inline(l)}</li>`).join('')}</ul>`
      para = []
      list = []
    }
    for (let j = start; j < body.length; j++) {
      const line = body[j]
      if (BULLET.test(line)) {
        if (para.length) flush()
        list.push(line.replace(BULLET, ''))
      } else if (!para.length && isHeading(line) && BULLET.test(body[j + 1] || '')) {
        // A heading typed directly above its list, with no blank line between them.
        flush()
        html += heading(line)
      } else {
        if (list.length) flush()
        para.push(line)
      }
    }
    flush()
    return html
  }).filter(Boolean).join('\n')
}

// Other published posts, starting after the current one, so each post links onward and the set rotates.
export function relatedBlogs(blogs = [], blog, n = 4) {
  const list = blogs.filter((b) => b.published !== false && toSlug(b.slug))
  const i = list.findIndex((b) => toSlug(b.slug) === toSlug(blog.slug))
  return [...list.slice(i + 1), ...list.slice(0, Math.max(i, 0))].slice(0, n)
}

export function blogPublishIssues(blog = {}) {
  const issues = []
  const slug = toSlug(blog.slug)
  if (!slug) issues.push('Add a valid URL slug.')
  if (!String(blog.title || '').trim()) issues.push('Add a blog title.')
  if (slug && REDIRECTED_BLOG_SLUGS.has(slug)) issues.push('This URL redirects to another post. Use the canonical URL.')
  if (PLACEHOLDER_BLOG_LABELS.test(String(blog.content || ''))) {
    issues.push('Remove admin form labels from the article content.')
  }
  const text = stripKeywordStuffing(blog.content || '').replace(/\s+/g, ' ').trim()
  if (!text) {
    issues.push('Add real article content before publishing.')
  } else if (text.length < MIN_BLOG_CONTENT_CHARS && !youTubeId(blog.youtube_url)) {
    issues.push(`Article content is too short (${text.length} characters). Add at least ${MIN_BLOG_CONTENT_CHARS} characters or attach a video.`)
  }
  return issues
}

export function isPublishableBlog(blog = {}) {
  return blog.published !== false && blogPublishIssues(blog).length === 0
}

export function youTubeId(url) {
  if (!url) return null
  // Only real ID characters, so the value is safe in URLs and HTML attributes.
  const match = url.match(/(?:youtu\.be\/|v\/|u\/\w\/|embed\/|shorts\/|watch\?v=|&v=)([\w-]{11})(?![\w-])/)
  return match ? match[1] : null
}
