import { readFile } from 'node:fs/promises'
import { isAbsolute, resolve } from 'node:path'
import { cache } from 'react'
import { hasServerSupabaseEnv, getPublicSupabase } from './supabase/server'
import type {
  Blog,
  Company,
  HeroSlide,
  PublicContent,
  Service,
  SiteProduct,
  SiteProject,
  Testimonial,
} from './types'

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

async function fetchPublicContent(): Promise<PublicContent> {
  const fixture = fixturePath()
  if (fixture) {
    return { ...EMPTY, ...(JSON.parse(await readFile(fixture, 'utf8')) as Partial<PublicContent>) }
  }

  if (!hasServerSupabaseEnv()) {
    if (process.env.VERCEL) {
      throw new Error('Missing Supabase environment variables for the production build.')
    }
    return EMPTY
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

  return {
    company: (assertResult<Company[]>(company, 'company')[0] ?? {}) as Company,
    heroSlides: assertResult<HeroSlide[]>(heroSlides, 'hero_slides'),
    siteProducts: assertResult<SiteProduct[]>(siteProducts, 'site_products'),
    services: assertResult<Service[]>(services, 'services'),
    testimonials: assertResult<Testimonial[]>(testimonials, 'testimonials'),
    siteProjects: assertResult<SiteProject[]>(siteProjects, 'site_projects'),
    blogs: assertResult<Blog[]>(blogs, 'blogs'),
  }
}

// React cache deduplicates the Supabase reads shared by layout, page and generateMetadata.
export const getPublicContent = cache(fetchPublicContent)

// Only published posts appear on the public site.
export function getPublishedBlogs(content: PublicContent) {
  return content.blogs.filter((b) => b.published !== false && b.slug?.trim())
}
