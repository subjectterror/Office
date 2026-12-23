import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: '/Office/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icon.svg'],
      manifest: {
        name: 'Офис 2000х',
        short_name: 'Офис 2000х',
        description: 'Пиксель-арт симулятор ночного офиса',
        theme_color: '#0d0f0d',
        background_color: '#0d0f0d',
        display: 'standalone',
        start_url: '/Office/',
        scope: '/Office/',
        icons: [
          { src: 'icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' }
        ]
      }
    })
  ]
})