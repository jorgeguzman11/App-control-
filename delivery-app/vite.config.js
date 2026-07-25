import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' => relative asset paths, so the build works on GitHub Pages,
// Netlify, Vercel o cualquier subcarpeta sin reconfigurar.
export default defineConfig({
  plugins: [react()],
  base: './',
})
