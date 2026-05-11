import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['oslLogo.jpeg'],
      manifest: {
        name: 'OSL Waterproofing Solution & Chemicals',
        short_name: 'OSL Waterproofing',
        description: 'Leading Waterproofing Solutions in Patna, Bihar',
        theme_color: '#060f1e',
        background_color: '#060f1e',
        display: 'standalone',
        icons: [
          {
            src: 'oslLogo.jpeg',
            sizes: '192x192',
            type: 'image/jpeg',
            purpose: 'any'
          },
          {
            src: 'oslLogo.jpeg',
            sizes: '512x512',
            type: 'image/jpeg',
            purpose: 'any'
          },
          {
            src: 'oslLogo.jpeg',
            sizes: '512x512',
            type: 'image/jpeg',
            purpose: 'maskable'
          }
        ]
      }
    })
  ],
  server: { port: 3000 },
  build: { outDir: 'dist', sourcemap: false }
})
