import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// BASE_PATH lets the same build target a sub-path host (e.g. GitHub Pages)
// while Vercel keeps serving from the root.
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
})
