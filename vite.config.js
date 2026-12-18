import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Lets the browser fetch the fonts from the HTML, before any CSS or JS runs.
 * (Each page's main photo is preloaded by React itself: eager images with fetchPriority="high".)
 */
function preloadFont() {
  return {
    name: 'preload-font',
    transformIndexHtml: {
      order: 'post',
      handler(_html, ctx) {
        // The latin files every page paints with: display serif, text serif and the sans.
        const want = /(instrument-serif-latin-400-normal|newsreader-latin-opsz-normal|hanken-grotesk-latin-wght-normal)-.*\.woff2$/
        const fonts = ctx.bundle ? Object.keys(ctx.bundle).filter((f) => want.test(f)) : []
        return fonts.map((f) => ({ tag: 'link', injectTo: 'head', attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: `/${f}`, crossorigin: '' } }))
      },
    },
  }
}

export default defineConfig({
  plugins: [react(), preloadFont()],
  build: { chunkSizeWarningLimit: 700, manifest: true },
})
