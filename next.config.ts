import type { NextConfig } from 'next'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.VITE_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY
const gaId = process.env.NEXT_PUBLIC_GA_ID || process.env.VITE_GA_ID

const locationBlogSlugs = [
  'waterproofing-service-contractor-company-in-sasaram-rohtas-bihar',
  'waterproofing-service-contractor-company-in-bodh-gaya-bihar',
  'waterproofing-service-contractor-company-in-biharsharif-nalanda-bihar',
  'waterproofing-service-contractor-company-in-purnia-bihar',
  'waterproofing-service-contractor-company-in-darbhanga-bihar',
  'waterproofing-service-contractor-company-in-lucknow-uttar-pradesh',
  'waterproofing-service-waterproofing-contractor-waterproofing-company-in-varanasi-banaras-uttar-pradesh-osl-waterproofing-solution-chemicals',
  'waterproofing-service-contractor-company-in-buxar-bihar',
  'waterproofing-services-contractor-in-ara-bihar',
  'waterproofing-services-contractor-in-hajipur-bihar',
  'waterproofing-services-contractor-in-bhagalpur-bihar',
  'waterproofing-services-in-ranchi-jharkhand',
  'waterproofing-contractor-gaya-bihar',
  'waterproofing-contractor-rajgir',
  'waterproofing-service-contractor-company-in-patna-bihar',
  'waterproofing-contractor-jhajha',
  'waterproofing-services-in-bokaro-jharkhand',
  'waterproofing-contractor-deoghar-jharkhand',
  'waterproofing-contractor-hazaribagh-jharkhand',
]

const locationBlogAliases: [string, string][] = [
  ['waterproofing-contractor-sasaram', 'waterproofing-service-contractor-company-in-sasaram-rohtas-bihar'],
  ['waterproofing-contractor-bodh-gaya', 'waterproofing-service-contractor-company-in-bodh-gaya-bihar'],
  ['waterproofing-contractor-biharsharif', 'waterproofing-service-contractor-company-in-biharsharif-nalanda-bihar'],
  ['waterproofing-contractor-purnia', 'waterproofing-service-contractor-company-in-purnia-bihar'],
  ['waterproofing-contractor-darbhanga', 'waterproofing-service-contractor-company-in-darbhanga-bihar'],
  ['waterproofing-contractor-lucknow', 'waterproofing-service-contractor-company-in-lucknow-uttar-pradesh'],
  ['waterproofing-contractor-varanasi', 'waterproofing-service-waterproofing-contractor-waterproofing-company-in-varanasi-banaras-uttar-pradesh-osl-waterproofing-solution-chemicals'],
  ['waterproofing-contractor-buxar', 'waterproofing-service-contractor-company-in-buxar-bihar'],
  ['waterproofing-contractor-ara', 'waterproofing-services-contractor-in-ara-bihar'],
  ['waterproofing-contractor-hajipur', 'waterproofing-services-contractor-in-hajipur-bihar'],
  ['waterproofing-contractor-bhagalpur', 'waterproofing-services-contractor-in-bhagalpur-bihar'],
  ['waterproofing-contractor-ranchi', 'waterproofing-services-in-ranchi-jharkhand'],
  ['waterproofing-contractor-gaya', 'waterproofing-contractor-gaya-bihar'],
  ['waterproofing-contractor-patna', 'waterproofing-service-contractor-company-in-patna-bihar'],
  ['waterproofing-contractor-deoghar', 'waterproofing-contractor-deoghar-jharkhand'],
  ['waterproofing-contractor-hazaribagh', 'waterproofing-contractor-hazaribagh-jharkhand'],
  ['waterproofing-contractor-bokaro', 'waterproofing-services-in-bokaro-jharkhand'],
]

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  // Keep the old Vite public env names working while projects move to NEXT_PUBLIC_*.
  env: {
    NEXT_PUBLIC_SUPABASE_URL: supabaseUrl || '',
    NEXT_PUBLIC_SUPABASE_ANON_KEY: supabaseAnonKey || '',
    NEXT_PUBLIC_GA_ID: gaId || '',
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 86400,
    remotePatterns: [
      { protocol: 'https', hostname: '**.supabase.co', pathname: '/**' },
      { protocol: 'https', hostname: 'img.youtube.com', pathname: '/**' },
    ],
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'waterproofingoslservices.com' }],
        destination: 'https://www.waterproofingoslservices.com/:path*',
        permanent: true,
      },
      ...locationBlogSlugs.map((slug) => ({
        source: `/${slug}`,
        destination: `/blog/${slug}`,
        permanent: true,
      })),
      ...locationBlogAliases.map(([alias, slug]) => ({
        source: `/${alias}`,
        destination: `/blog/${slug}`,
        permanent: true,
      })),
      { source: '/roof-waterproofing-contractor-patna', destination: '/blog/roof-waterproofing-contractor-patna', permanent: true },
      {
        // GSC-indexed legacy URL (clicks recorded Dec 2026) with no route:
        // Patna is served by the homepage hub, not a separate district page.
        source: '/waterproofing-contractor-in-patna',
        destination: '/#patna-waterproofing',
        permanent: true,
      },
      {
        source: '/waterproofing-services-in-gaya-bihar',
        destination: '/blog/waterproofing-contractor-gaya-bihar',
        permanent: true,
      },
      {
        source: '/blog/waterproofing-services-in-gaya-bihar',
        destination: '/blog/waterproofing-contractor-gaya-bihar',
        permanent: true,
      },
    ]
  },
  async headers() {
    return [
      {
        source: '/admin/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      },
      {
        source: '/admin',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      },
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
          {
            // Report-only first: observe violations before enforcing a CSP that
            // could break GA4, Supabase images/forms, or YouTube embeds.
            key: 'Content-Security-Policy-Report-Only',
            value:
              "default-src 'self'; base-uri 'self'; frame-ancestors 'self'; object-src 'none'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https:; font-src 'self' data:; connect-src 'self' https://*.supabase.co https://www.google-analytics.com https://www.googletagmanager.com; frame-src https://www.youtube.com https://www.youtube-nocookie.com; form-action 'self'",
          },
        ],
      },
      {
        // Self-hosted fonts and icons rarely change; cache them long-term.
        source: '/fonts/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
      {
        source: '/:file(icon-192.png|icon-512.png|apple-touch-icon.png|favicon-48.png|logo-80.webp)',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=604800' }],
      },
    ]
  },
}

export default nextConfig
