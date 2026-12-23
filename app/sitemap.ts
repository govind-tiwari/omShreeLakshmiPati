import type { MetadataRoute } from 'next'
import { getPublicContent, getPublicProjects, getPublishedBlogs } from '@/lib/content'
import { DISTRICT_PAGES, STATE_HUBS } from '@/lib/districts'
import { SERVICE_PAGES } from '@/lib/services'
import { getSiteUrl } from '@/lib/site'
import type { Project, PublicContent } from '@/lib/types'
import { blogPath } from '@/utils/seo'

export const revalidate = 300

const asDate = (value?: string) => {
  if (!value) return undefined
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? undefined : date
}

const latest = (dates: (Date | undefined)[]) =>
  dates.reduce<Date | undefined>((newest, date) => {
    if (!date) return newest
    return !newest || date > newest ? date : newest
  }, undefined)

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = getSiteUrl()
  let content: PublicContent | undefined
  let projects: Project[] = []

  try {
    content = await getPublicContent()
  } catch (error) {
    // Keep the static service URLs available if the content database is down.
    console.error('Sitemap: failed to load content', error)
  }

  try {
    projects = await getPublicProjects()
  } catch (error) {
    console.error('Sitemap: failed to load projects', error)
  }

  const companyUpdated = asDate(content?.company.updated_at)
  const posts = content ? getPublishedBlogs(content) : []
  const seen = new Set<string>()
  const postUrls: MetadataRoute.Sitemap = []
  const postDates: (Date | undefined)[] = []

  for (const blog of posts) {
    const path = blogPath(blog.slug)
    if (seen.has(path)) continue
    seen.add(path)
    const lastModified = asDate(blog.updated_at) ?? asDate(blog.created_at)
    postDates.push(lastModified)
    postUrls.push({
      url: site + path,
      ...(lastModified ? { lastModified } : {}),
    })
  }

  const latestPost = latest(postDates)
  const seenProjects = new Set<string>()
  const projectUrls: MetadataRoute.Sitemap = []
  const projectDates: (Date | undefined)[] = []

  for (const project of projects) {
    const slug = project.slug?.trim()
    if (!slug || seenProjects.has(slug)) continue
    seenProjects.add(slug)
    const lastModified = asDate(project.updated_at) ?? asDate(project.created_at)
    projectDates.push(lastModified)
    projectUrls.push({
      url: `${site}/projects/${encodeURIComponent(slug)}`,
      ...(lastModified ? { lastModified } : {}),
    })
  }

  const latestProject = latest(projectDates)

  return [
    {
      url: `${site}/`,
      ...(companyUpdated ? { lastModified: companyUpdated } : {}),
    },
    {
      url: `${site}/services`,
      ...(companyUpdated ? { lastModified: companyUpdated } : {}),
    },
    ...SERVICE_PAGES.map((service) => ({
      url: `${site}/services/${service.slug}`,
      ...(companyUpdated ? { lastModified: companyUpdated } : {}),
    })),
    {
      url: `${site}/projects`,
      ...(latestProject ? { lastModified: latestProject } : {}),
    },
    ...projectUrls,
    {
      url: `${site}/products`,
      ...(companyUpdated ? { lastModified: companyUpdated } : {}),
    },
    {
      url: `${site}/waterproofing-cost-in-patna`,
      ...(companyUpdated ? { lastModified: companyUpdated } : {}),
    },
    ...STATE_HUBS.map((hub) => ({
      url: `${site}/${hub.slug}`,
      ...(companyUpdated ? { lastModified: companyUpdated } : {}),
    })),
    ...DISTRICT_PAGES.map((district) => ({
      url: `${site}/${district.slug}`,
      ...(companyUpdated ? { lastModified: companyUpdated } : {}),
    })),
    {
      url: `${site}/about`,
      ...(companyUpdated ? { lastModified: companyUpdated } : {}),
    },
    {
      url: `${site}/contact`,
      ...(companyUpdated ? { lastModified: companyUpdated } : {}),
    },
    { url: `${site}/privacy-policy` },
    { url: `${site}/terms` },
    {
      url: `${site}/blogs`,
      ...(latestPost ? { lastModified: latestPost } : {}),
    },
    ...postUrls,
  ]
}
