import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Lets the browser fetch the display font from the HTML, before any CSS or JS runs.
 * (Each page's main photo is preloaded by React itself: eager images with fetchPriority="high".)
 */
function preloadFont() {
  return {
    name: 'preload-font',
    transformIndexHtml: {
      order: 'post',
      handler(_html, ctx) {
        const font = ctx.bundle && Object.keys(ctx.bundle).find((f) => /instrument-serif-latin-400-normal-.*\.woff2$/.test(f))
        return font ? [{ tag: 'link', injectTo: 'head', attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: `/${font}`, crossorigin: '' } }] : []
      },
    },
  }
}

export default defineConfig({
  plugins: [react(), preloadFont()],
  build: { chunkSizeWarningLimit: 700, manifest: true },
})
