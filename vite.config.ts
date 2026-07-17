import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Custom domain (62lower.ie) serves from the root, so base is '/'.
// public/CNAME is copied into dist/ on build to hold the custom domain.
export default defineConfig({
  base: '/',
  // Pinned so the magic-link redirect (allow-listed at localhost:5173) always
  // matches. strictPort fails loudly if 5173 is taken rather than silently
  // moving to 5174, which would break the redirect.
  server: { port: 5173, strictPort: true },
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
