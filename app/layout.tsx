import type { Metadata, Viewport } from 'next'
import '@/styles/globals.css'
import Analytics from '@/components/Analytics'
import { getPublicContent } from '@/lib/content'
import { getSiteUrl } from '@/lib/site'
import { businessJsonLd, scriptJson } from '@/utils/structured-data'

export const revalidate = 300

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  manifest: '/manifest.webmanifest',
  icons: {
    icon: [{ url: '/favicon-48.png', sizes: '48x48', type: 'image/png' }],
    apple: '/apple-touch-icon.png',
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: scriptJson(businessJsonLd(site, content)) }}
        />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
