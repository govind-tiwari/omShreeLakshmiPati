import type { Metadata } from 'next'
import { SITE_NAME, getSiteUrl } from './site'

type MetadataInput = {
  title: string
  description: string
  /** Canonical path. Omit on pages that must not declare a canonical URL. */
  path?: string
  type?: 'website' | 'article'
  image?: { url: string; width?: number; height?: number; alt: string }
  robots?: Metadata['robots']
}

const DEFAULT_IMAGE = {
  url: '/oslLogo.jpeg',
  width: 1024,
  height: 1024,
  alt: SITE_NAME,
}


export function buildMetadata({
  title,
  description,
  path,
  type = 'website',
  image,
  robots,
}: MetadataInput): Metadata {
  const site = getSiteUrl()
  const openGraphImage = image ?? DEFAULT_IMAGE
  return {
    metadataBase: new URL(site),
    title: { absolute: title },
    description,
    ...(path ? { alternates: { canonical: path } } : {}),
    openGraph: {
      title,
      description,
      ...(path ? { url: path } : {}),
      siteName: SITE_NAME,
      locale: 'en_IN',
      type,
      images: [openGraphImage],
    },
    twitter: {
      card: image ? 'summary_large_image' : 'summary',
      title,
      description,
      images: [openGraphImage],
    },
    ...(robots ? { robots } : {}),
  }
}
