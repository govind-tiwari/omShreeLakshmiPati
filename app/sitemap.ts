import type { MetadataRoute } from 'next'
import { getPublicContent, getPublishedBlogs } from '@/lib/content'
import { SERVICE_PAGES } from '@/lib/services'
import { getSiteUrl } from '@/lib/site'
import type { PublicContent } from '@/lib/types'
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

  try {
    content = await getPublicContent()
  } catch (error) {
    // Keep the static service URLs available if the content database is down.
    console.error('Sitemap: failed to load content', error)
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
      url: `${site}/blogs`,
      ...(latestPost ? { lastModified: latestPost } : {}),
    },
    ...postUrls,
  ]
}
