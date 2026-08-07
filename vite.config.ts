/// <reference types="vitest" />
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [tailwindcss()],
  test: {
    environment: 'jsdom',
    globals: true,
  },
  build: {
    target: 'es2022',
    cssMinify: true,
    minify: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/lucide')) {
            return 'lucide';
          }
        },
      },
    },
  },
});

