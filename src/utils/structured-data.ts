import { BLOG_LIST_DESC, blogDescription, blogHeading, blogPath, plainExcerpt, youTubeId } from './seo'
import type { Blog, Company, PublicContent } from '@/lib/types'

const LOGO = { path: '/oslLogo.jpeg', width: 1024, height: 1024 }
const SITE_NAME = 'OSL Waterproofing Solution & Chemicals'

export const scriptJson = (value: unknown) =>
  JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replaceAll(String.fromCharCode(0x2028), '\\u2028')
    .replaceAll(String.fromCharCode(0x2029), '\\u2029')

const businessId = (site: string) => `${site}/#business`

export const SERVICE_AREA_SERVED = ['Patna', 'Bihar', 'Jharkhand', 'Uttar Pradesh']

export interface ServiceSchemaInput {
  name: string
  serviceType: string
  description: string
  url: string
  siteUrl: string
  areaServed: string[]
  providerName?: string
  providerTelephone?: string
  /** Owner-confirmed starting rate; omitted where no rate is published. */
  startingRate?: { price: number; unit: string }
}

export function generateServiceSchema({
  name,
  serviceType,
  description,
  url,
  siteUrl,
  areaServed,
  providerName,
  providerTelephone,
  startingRate,
}: ServiceSchemaInput) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    serviceType,
    description,
    url,
    areaServed,
    provider: {
      '@type': 'HomeAndConstructionBusiness',
      '@id': businessId(siteUrl),
      name: providerName || SITE_NAME,
      url: `${siteUrl}/`,
      ...(providerTelephone ? { telephone: providerTelephone } : {}),
    },
    ...(startingRate
      ? {
          offers: {
            '@type': 'Offer',
            priceCurrency: 'INR',
            price: startingRate.price,
            description: `Starting rate ₹${startingRate.price} per ${startingRate.unit}; material and labour generally included, GST extra. Final quote after site inspection.`,
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              price: startingRate.price,
              priceCurrency: 'INR',
              unitText: `per ${startingRate.unit}`,
            },
          },
        }
      : {}),
  }
}

export function businessJsonLd(site: string, content: PublicContent) {
  const company: Company = content.company || {}
  const name = company.name || SITE_NAME

  // No self-serving review/aggregateRating markup and no Product catalog without real offers.
  const business = {
    '@type': 'HomeAndConstructionBusiness',
    '@id': businessId(site),
    name,
    areaServed: [
      { '@type': 'City', name: 'Patna' },
      { '@type': 'State', name: 'Bihar' },
      { '@type': 'State', name: 'Jharkhand' },
      { '@type': 'State', name: 'Uttar Pradesh' },
    ],
    url: `${site}/`,
    logo: { '@type': 'ImageObject', url: site + LOGO.path, width: LOGO.width, height: LOGO.height },
    image: site + LOGO.path,
    description: company.tagline || undefined,
    telephone: company.phone1 || '+91-7070996655',
    email: company.email || 'oslwaterproofingsolutionchemic@gmail.com',
    // Owner confirmed calls/WhatsApp are answered 24×7, matching the
    // Google Business Profile (Open 24 hours every day).
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '00:00',
      closes: '23:59',
    },
    foundingDate: '2014',
    priceRange: '₹30-₹100 starting rates',
    // Approximate Khemnichak locality coordinates (public geocoding of the
    // address area); hasMap uses a name+address query so it resolves to the
    // verified Google Business Profile rather than a guessed pin.
    geo: { '@type': 'GeoCoordinates', latitude: 25.578, longitude: 85.162 },
    hasMap:
      'https://www.google.com/maps/search/?api=1&query=' +
      encodeURIComponent('OSL Waterproofing Solution & Chemicals Khemnichak Patna 800027'),
    sameAs: ['https://www.indiamart.com/om-shree-lakshmipati-enterprises/'],
    address: {
      '@type': 'PostalAddress',
      streetAddress:
        company.address ||
        'Khemnichak, East Lakshmi Nagar, Ramkrishan Nagar, Patna, Bihar 800027',
      addressLocality: 'Patna',
      addressRegion: 'Bihar',
      // PIN confirmed by the owner on 2026-12-23.
      postalCode: '800027',
      addressCountry: 'IN',
    },
    // One owner-confirmed physical branch (Lucknow, GBP verified
    // 2026-12-24). Other districts are travel-team service areas only;
    // no branch/franchise claim is made for them.
    department: {
      '@type': 'HomeAndConstructionBusiness',
      '@id': `${site}/#lucknow-branch`,
      name: `${name} — Lucknow Branch`,
      url: `${site}/contact#lucknow-branch`,
      telephone: '+91-7070996655',
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '00:00',
        closes: '23:59',
      },
      hasMap:
        'https://www.google.com/maps/search/?api=1&query=' +
        encodeURIComponent('QX9H+66 Shanti Nager Baraulikhalilabad Lucknow Uttar Pradesh 226002'),
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'QX9H+66, Shanti Nager, Baraulikhalilabad',
        addressLocality: 'Lucknow',
        addressRegion: 'Uttar Pradesh',
        postalCode: '226002',
        addressCountry: 'IN',
      },
      parentOrganization: { '@id': businessId(site) },
    },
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
        dateModified: blog.updated_at || undefined,
        mainEntityOfPage: site + path,
        image: image ? image.url : site + LOGO.path,
        inLanguage: blog.faqs?.length ? 'hi-IN' : 'en-IN',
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
      // Static guides carry visible FAQs; mirror them exactly into FAQPage.
      ...(blog.faqs?.length
        ? [
            {
              '@type': 'FAQPage',
              '@id': `${site}${path}#faq`,
              inLanguage: 'hi-IN',
              mainEntity: blog.faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: { '@type': 'Answer', text: faq.answer },
              })),
            },
          ]
        : []),
    ],
  }
}
