import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { tvkImageCompressorPlugin } from './scripts/compress-images.mjs';

export default defineConfig({
  plugins: [
    tvkImageCompressorPlugin(),
    laravel({
      input: ['resources/css/global.css', 'resources/js/main.jsx'],
      refresh: true,
    }),
    react(),
    tailwindcss(),
  ],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
        },
      },
    },
  },
});
