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

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Keep the old Vite public env names working while projects move to NEXT_PUBLIC_*.
  env: {
    NEXT_PUBLIC_SUPABASE_URL: supabaseUrl || '',
    NEXT_PUBLIC_SUPABASE_ANON_KEY: supabaseAnonKey || '',
    NEXT_PUBLIC_GA_ID: gaId || '',
  },
  images: {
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
      { source: '/roof-waterproofing-contractor-patna', destination: '/blog/roof-waterproofing-contractor-patna', permanent: true },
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
        ],
      },
    ]
  },
}

export default nextConfig
