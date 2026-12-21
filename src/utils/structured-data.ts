import { BLOG_LIST_DESC, blogDescription, blogHeading, blogPath, plainExcerpt, youTubeId } from './seo'
import type { Blog, Company, PublicContent, Service, SiteProduct, Testimonial } from '@/lib/types'

const ALT_NAME = 'Om Shree Lakshmipati Enterprises'
const LOGO = { path: '/oslLogo.jpeg', width: 1024, height: 1024 }
const SITE_NAME = 'OSL Waterproofing Solution & Chemicals'

const bySort = <T extends { sort_order?: number }>(list: T[] = []) =>
  [...list].sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))

export const scriptJson = (value: unknown) =>
  JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replaceAll(String.fromCharCode(0x2028), '\\u2028')
    .replaceAll(String.fromCharCode(0x2029), '\\u2029')

const isoDate = (iso?: string) => {
  if (!iso) return undefined
  const date = new Date(iso)
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString().slice(0, 10)
}

const businessId = (site: string) => `${site}/#business`

function reviewsJsonLd(testimonials: Testimonial[] = []) {
  return testimonials.flatMap((t) => {
    const rating = Number(t.rating)
    if (!t.name || !t.text || t.rating == null || !Number.isFinite(rating)) return []
    return [
      {
        '@type': 'Review',
        reviewBody: t.text,
        author: { '@type': 'Person', name: t.name },
        reviewRating: {
          '@type': 'Rating',
          ratingValue: Math.min(5, Math.max(1, rating)),
          bestRating: 5,
          worstRating: 1,
        },
      },
    ]
  })
}

export function businessJsonLd(site: string, content: PublicContent) {
  const company: Company = content.company || {}
  const name = company.name || SITE_NAME
  const reviews = reviewsJsonLd(content.testimonials)
  const average =
    reviews.length > 0
      ? reviews.reduce((sum, r) => sum + r.reviewRating.ratingValue, 0) / reviews.length
      : undefined

  const business = {
    '@type': 'HomeAndConstructionBusiness',
    '@id': businessId(site),
    name,
    alternateName: name === ALT_NAME ? undefined : ALT_NAME,
    areaServed: [
      { '@type': 'City', name: 'Patna' },
      { '@type': 'State', name: 'Bihar' },
    ],
    hasOfferCatalog: content.siteProducts?.length
      ? {
          '@type': 'OfferCatalog',
          name: 'Waterproofing chemicals',
          itemListElement: bySort(content.siteProducts)
            .filter((p: SiteProduct) => p.name)
            .map((p: SiteProduct) => ({
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Product',
                name: p.name,
                category: p.category || undefined,
              },
            })),
        }
      : undefined,
    url: `${site}/`,
    logo: { '@type': 'ImageObject', url: site + LOGO.path, width: LOGO.width, height: LOGO.height },
    image: site + LOGO.path,
    description: company.tagline || undefined,
    telephone: company.phone1 || undefined,
    email: company.email || undefined,
    foundingDate: company.founded || undefined,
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
    ...(reviews.length
      ? {
          review: reviews,
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: Number(average?.toFixed(2)),
            reviewCount: reviews.length,
            bestRating: 5,
            worstRating: 1,
          },
        }
      : {}),
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      business,
      {
        '@type': 'WebSite',
        '@id': `${site}/#website`,
        url: `${site}/`,
        name,
        inLanguage: 'en-IN',
        publisher: { '@id': businessId(site) },
      },
    ],
  }
}

function breadcrumbs(site: string, trail: [string, string][]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: site + path,
    })),
  }
}

export function blogImage(blog: Blog) {
  const yt = youTubeId(blog.youtube_url)
  if (yt) return { url: `https://img.youtube.com/vi/${yt}/hqdefault.jpg`, width: 480, height: 360 }
  return blog.image_url ? { url: blog.image_url } : null
}

export function blogListJsonLd(site: string) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Blog',
        '@id': `${site}/blogs#blog`,
        url: `${site}/blogs`,
        name: `${SITE_NAME} Blog`,
        description: BLOG_LIST_DESC,
        inLanguage: 'en-IN',
        publisher: { '@type': 'Organization', name: SITE_NAME, url: `${site}/` },
      },
      breadcrumbs(site, [
        ['Home', '/'],
        ['Blog', '/blogs'],
      ]),
    ],
  }
}

export function blogPostJsonLd(site: string, blog: Blog) {
  const path = blogPath(blog.slug)
  const image = blogImage(blog)
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: plainExcerpt(blogHeading(blog), 110),
        description: blogDescription(blog),
        datePublished: blog.created_at || undefined,
        mainEntityOfPage: site + path,
        image: image ? image.url : site + LOGO.path,
        inLanguage: 'en-IN',
        author: { '@type': 'Organization', name: SITE_NAME, url: `${site}/` },
        publisher: {
          '@type': 'Organization',
          name: SITE_NAME,
          url: `${site}/`,
          logo: {
            '@type': 'ImageObject',
            url: site + LOGO.path,
            width: LOGO.width,
            height: LOGO.height,
          },
        },
      },
      breadcrumbs(site, [
        ['Home', '/'],
        ['Blog', '/blogs'],
        [blogHeading(blog), path],
      ]),
    ],
  }
}
