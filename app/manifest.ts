import type { MetadataRoute } from 'next'

// Preserve the Vite PWA manifest as a native Next.js metadata route.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'OSL Waterproofing Solution & Chemicals',
    short_name: 'OSL Waterproofing',
    description: 'Leading Waterproofing Solutions in Patna, Bihar',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#060f1e',
    theme_color: '#060f1e',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  }
}
