import type { MetadataRoute } from 'next'
import { getPublicContent, getPublishedBlogs } from '@/lib/content'
import { SERVICE_PAGES } from '@/lib/services'
import { getSiteUrl } from '@/lib/site'
import { blogPath } from '@/utils/seo'

export const revalidate = 300

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const content = await getPublicContent()
  const site = getSiteUrl()
  const posts = getPublishedBlogs(content)
  const seen = new Set<string>()
  const postUrls: MetadataRoute.Sitemap = []
  const companyUpdated = content.company.updated_at ? new Date(content.company.updated_at) : undefined

  for (const blog of posts) {
    const path = blogPath(blog.slug)
    if (seen.has(path)) continue
    seen.add(path)
    postUrls.push({
      url: site + path,
      ...(blog.created_at ? { lastModified: new Date(blog.created_at) } : {}),
    })
  }

  return [
    {
      url: `${site}/`,
      ...(content.company.updated_at ? { lastModified: new Date(content.company.updated_at) } : {}),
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
      ...(postUrls[0]?.lastModified ? { lastModified: postUrls[0].lastModified } : {}),
    },
    ...postUrls,
  ]
}
