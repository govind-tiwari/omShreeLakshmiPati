import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      // Load registerSW.js with defer so it does not block the first paint.
      injectRegister: 'script-defer',
      includeAssets: ['oslLogo.jpeg', 'logo-80.webp', 'favicon.svg', 'favicon-48.png', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png'],
      // HTML is prerendered after this service worker is built, so never cache it: pages always come from the network.
      workbox: { globPatterns: ['**/*.{js,css}'], navigateFallback: null },
      manifest: {
        name: 'OSL Waterproofing Solution & Chemicals',
        short_name: 'OSL Waterproofing',
        description: 'Leading Waterproofing Solutions in Patna, Bihar',
        theme_color: '#060f1e',
        background_color: '#060f1e',
        display: 'standalone',
        icons: [
          {
            src: 'icon-192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any'
          },
          {
            src: 'icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any'
          },
          {
            src: 'icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable'
          }
        ]
      }
    })
  ],
  server: { port: 3000 },
  build: { outDir: 'dist', sourcemap: false }
})
