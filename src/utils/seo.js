// Shared by the React app and scripts/prerender.mjs (Node), so keep it free of browser and React APIs.

export const BRAND = 'OSL Waterproofing'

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

// Many stored titles already end with "| OSL…"; add the brand only when it is missing.
export const blogTitle = (blog) =>
  blog.meta_title || (/\bOSL\b/i.test(blog.title) ? blog.title : `${blog.title} | ${BRAND}`)

export function plainExcerpt(text = '', max = 160) {
  const flat = String(text).replace(/\s+/g, ' ').trim()
  return flat.length <= max ? flat : `${flat.slice(0, max - 1).replace(/\s+\S*$/, '')}…`
}

export const blogDescription = (blog) => blog.meta_desc || plainExcerpt(blog.content)

export function youTubeId(url) {
  if (!url) return null
  // Only real ID characters, so the value is safe in URLs and HTML attributes.
  const match = url.match(/(?:youtu\.be\/|v\/|u\/\w\/|embed\/|shorts\/|watch\?v=|&v=)([\w-]{11})(?![\w-])/)
  return match ? match[1] : null
}
