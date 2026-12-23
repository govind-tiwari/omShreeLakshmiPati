import { readFile } from 'node:fs/promises'
import { isAbsolute, resolve } from 'node:path'
import { cache } from 'react'
import { hasServerSupabaseEnv, getPublicSupabase } from './supabase/server'
import { sanitizePublicContent } from './content-sanitizer'
import type {
  Blog,
  Company,
  HeroSlide,
  Project,
  PublicContent,
  Service,
  SiteProduct,
  SiteProject,
  Testimonial,
} from './types'
import { isPublishableBlog, stripKeywordStuffing, toSlug } from '../utils/seo'
import { STATIC_GUIDES } from './hinglish-guides'

const EMPTY: PublicContent = {
  company: {},
  heroSlides: [],
  siteProducts: [],
  services: [],
  testimonials: [],
  siteProjects: [],
  blogs: [],
}

function fixturePath() {
  const configured = process.env.CONTENT_FIXTURE
  if (!configured) return null
  return isAbsolute(configured) ? configured : resolve(process.cwd(), configured)
}

function assertResult<T>(result: { data: T | null; error: { message?: string } | null }, table: string): T {
  if (result.error) {
    throw new Error(`Supabase ${table} failed: ${result.error.message || 'unknown error'}`)
  }
  return (result.data ?? ([] as T))
}

const isMissingProjectsTable = (message?: string) =>
  /public\.projects|relation "projects" does not exist/i.test(message || '')

async function fetchPublicContent(): Promise<PublicContent> {
  const fixture = fixturePath()
  if (fixture) {
    const loaded = { ...EMPTY, ...(JSON.parse(await readFile(fixture, 'utf8')) as Partial<PublicContent>) }
    return sanitizePublicContent(loaded)
  }

  if (!hasServerSupabaseEnv()) {
    if (process.env.VERCEL) {
      throw new Error('Missing Supabase environment variables for the production build.')
    }
    return sanitizePublicContent(EMPTY)
  }

  const supabase = getPublicSupabase()
  const [company, heroSlides, siteProducts, services, testimonials, siteProjects, blogs] =
    await Promise.all([
      supabase.from('company').select('*').limit(1),
      supabase.from('hero_slides').select('*').order('sort_order'),
      supabase.from('site_products').select('*').order('sort_order'),
      supabase.from('services').select('*').order('sort_order'),
      supabase.from('testimonials').select('*').order('created_at'),
      supabase.from('site_projects').select('*').order('sort_order'),
      supabase.from('blogs').select('*').eq('published', true).order('created_at', { ascending: false }),
    ])

  return sanitizePublicContent({
    company: (assertResult<Company[]>(company, 'company')[0] ?? {}) as Company,
    heroSlides: assertResult<HeroSlide[]>(heroSlides, 'hero_slides'),
    siteProducts: assertResult<SiteProduct[]>(siteProducts, 'site_products'),
    services: assertResult<Service[]>(services, 'services'),
    testimonials: assertResult<Testimonial[]>(testimonials, 'testimonials'),
    siteProjects: assertResult<SiteProject[]>(siteProjects, 'site_projects'),
    blogs: assertResult<Blog[]>(blogs, 'blogs'),
  })
}

// React cache deduplicates the Supabase reads shared by layout, page and generateMetadata.
export const getPublicContent = cache(fetchPublicContent)

const cleanProjectText = (value?: string) =>
  typeof value === 'string' ? stripKeywordStuffing(value) : value

function sanitizeProjects(projects: Project[]): Project[] {
  return projects
    .filter((project) => project.slug?.trim() && project.title?.trim())
    .map((project) => ({
      ...project,
      slug: project.slug.trim(),
      title: cleanProjectText(project.title) || project.title,
      location: cleanProjectText(project.location),
      problem: cleanProjectText(project.problem),
      solution: cleanProjectText(project.solution),
      materials_used: cleanProjectText(project.materials_used),
      image_urls: Array.isArray(project.image_urls) ? project.image_urls : [],
    }))
}

async function fetchPublicProjects(): Promise<Project[]> {
  const fixture = fixturePath()
  if (fixture) {
    const loaded = JSON.parse(await readFile(fixture, 'utf8')) as { projects?: Project[] }
    return Array.isArray(loaded.projects) ? sanitizeProjects(loaded.projects) : []
  }

  if (!hasServerSupabaseEnv()) {
    if (process.env.VERCEL) {
      throw new Error('Missing Supabase environment variables for the production build.')
    }
    return []
  }

  const supabase = getPublicSupabase()
  const result = await supabase
    .from('projects')
    .select('*')
    .order('created_at', { ascending: false })
  if (result.error && isMissingProjectsTable(result.error.message)) {
    // Keep deploys working until the reviewed projects migration runs. Remove after rollout.
    console.warn('Supabase projects table is missing. Run supabase/migrations/20261222_projects.sql.')
    return []
  }
  return sanitizeProjects(assertResult<Project[]>(result, 'projects'))
}

export const getPublicProjects = cache(fetchPublicProjects)

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  const projects = await getPublicProjects()
  return projects.find((project) => project.slug === slug)
}

// Only published posts with real content appear on the public site.
// Static guides (src/lib/hinglish-guides.ts) merge with CMS posts; a CMS post
// with the same slug wins so a guide can move into the admin editor cleanly.
// This single merge point feeds /blogs, /blog/[slug], related guides and the
// sitemap, so static guides are listed, routable and in sitemap.xml.
export function getPublishedBlogs(content: PublicContent) {
  const cms = content.blogs.filter(isPublishableBlog)
  const cmsSlugs = new Set(cms.map((blog) => toSlug(blog.slug)))
  const statik = STATIC_GUIDES.filter(
    (guide) => isPublishableBlog(guide) && !cmsSlugs.has(toSlug(guide.slug)),
  )
  return [...statik, ...cms]
}
