import type { Metadata } from 'next'
import { DEFAULT_OG_IMAGE, SITE_NAME, getSiteUrl } from './site'

type MetadataInput = {
  title: string
  description: string
  /** Canonical path. Omit on pages that must not declare a canonical URL. */
  path?: string
  type?: 'website' | 'article'
  locale?: string
  image?: { url: string; width?: number; height?: number; alt: string }
  robots?: Metadata['robots']
}

const DEFAULT_IMAGE = {
  url: DEFAULT_OG_IMAGE,
  width: 1200,
  height: 630,
  alt: SITE_NAME,
}

function absoluteUrl(site: string, url: string) {
  if (/^https?:\/\//i.test(url)) return url
  return `${site}${url.startsWith('/') ? url : `/${url}`}`
}

export function buildMetadata({
  title,
  description,
  path,
  type = 'website',
  locale = 'en_IN',
  image,
  robots,
}: MetadataInput): Metadata {
  const site = getSiteUrl()
  const openGraphImage = image ?? DEFAULT_IMAGE
  const absoluteImage = { ...openGraphImage, url: absoluteUrl(site, openGraphImage.url) }
  return {
    metadataBase: new URL(site),
    title: { absolute: title },
    description,
    ...(path ? { alternates: { canonical: absoluteUrl(site, path) } } : {}),
    openGraph: {
      title,
      description,
      ...(path ? { url: absoluteUrl(site, path) } : {}),
      siteName: SITE_NAME,
      locale,
      type,
      images: [absoluteImage],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [absoluteImage.url],
    },
    ...(robots ? { robots } : {}),
  }
}
