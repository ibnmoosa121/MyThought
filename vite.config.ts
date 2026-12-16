import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { visualizer } from 'rollup-plugin-visualizer'
import path from 'path'
import fs from 'fs'

const realRoot = fs.realpathSync(__dirname)
if (process.cwd().toLowerCase() !== realRoot.toLowerCase()) {
  process.chdir(realRoot)
}

// https://vite.dev/config/
export default defineConfig({
  root: realRoot,
  plugins: [
    tailwindcss(), 
    react(),
    visualizer({
      filename: 'stats.html',
      open: false,
      gzipSize: true,
      brotliSize: true,
    })
  ],
  resolve: {
    alias: {
      "@": path.resolve(realRoot, "./src"),
    },
  },
  // Use root path '/' by default (Cloudflare Workers, Vercel, local preview).
  // Only use '/MyThought/' subpaths when explicitly deploying to GitHub Pages.
  base:
    process.env.DEPLOY_TARGET === 'daisyui'
      ? '/MyThought/daisyui/'
      : process.env.DEPLOY_TARGET === 'gh-pages'
        ? '/MyThought/'
        : '/',
  build: {
    chunkSizeWarningLimit: 2500,
  }
})
