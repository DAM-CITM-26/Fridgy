import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: '/Fridgy/',

  plugins: [
    react(),

    VitePWA({
      registerType: 'autoUpdate',

      manifest: {
        name: 'Fridgy',
        short_name: 'Fridgy',
        description: 'Gestión de nevera, recetas y lista de la compra',
        lang: 'es',

        theme_color: '#32965D',
        background_color: '#FFFFFF',

        display: 'standalone',

        start_url: '/Fridgy/',
        scope: '/Fridgy/',

        icons: [
          {
            src: 'icon-192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'icon-512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ]
});
