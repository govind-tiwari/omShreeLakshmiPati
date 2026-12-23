import type { Metadata, Viewport } from 'next'
import '@/styles/globals.css'
import Analytics from '@/components/Analytics'
import { getPublicContent } from '@/lib/content'
import { DEFAULT_OG_IMAGE, SITE_NAME, getSiteUrl } from '@/lib/site'
import { businessJsonLd, scriptJson } from '@/utils/structured-data'

export const revalidate = 300

const siteUrl = getSiteUrl()
const defaultSocialImage = {
  url: `${siteUrl}${DEFAULT_OG_IMAGE}`,
  width: 1200,
  height: 630,
  alt: SITE_NAME,
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  description: 'Waterproofing contractor in Patna, Bihar, Jharkhand and Uttar Pradesh for roofs, terraces, bathrooms, basements and water tanks.',
  manifest: '/manifest.webmanifest',
  icons: {
    icon: [{ url: '/favicon-48.png', sizes: '48x48', type: 'image/png' }],
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: SITE_NAME,
    description: 'Waterproofing contractor in Patna, Bihar, Jharkhand and Uttar Pradesh for roofs, terraces, bathrooms, basements and water tanks.',
    url: `${siteUrl}/`,
    siteName: SITE_NAME,
    locale: 'en_IN',
    type: 'website',
    images: [defaultSocialImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_NAME,
    description: 'Waterproofing contractor in Patna, Bihar, Jharkhand and Uttar Pradesh for roofs, terraces, bathrooms, basements and water tanks.',
    images: [defaultSocialImage.url],
  },
}

export const viewport: Viewport = {
  themeColor: '#060f1e',
  width: 'device-width',
  initialScale: 1,
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const content = await getPublicContent()
  const site = getSiteUrl()

  return (
    <html lang="en-IN">
      <head>
        <link rel="preload" href="/fonts/dm-sans-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/playfair-display-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <noscript>
          <style>{`[style*="opacity:0"],[style*="opacity: 0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <script
          type="speculationrules"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              prefetch: [
                {
                  source: 'list',
                  urls: ['/services', '/waterproofing-cost-in-patna', '/contact'],
                  eagerness: 'moderate',
                },
              ],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: scriptJson(businessJsonLd(site, content)) }}
        />
      </head>
      <body>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
