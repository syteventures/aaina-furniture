/**
 * Writes a finished HTML file for every page, so each URL opens with its content,
 * title and description already in place (fast first paint, readable by search engines).
 * Runs after `vite build` and the server build; see "build" in package.json.
 */
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = path.resolve('dist')
const ssr = path.resolve('dist-ssr')
const { render, paths, site } = await import(pathToFileURL(path.join(ssr, 'entry-server.js')).href)
const tpl = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
// Each page's own code chunks, so the browser fetches them alongside the main bundle instead of after it.
const manifest = JSON.parse(fs.readFileSync(path.join(dist, '.vite/manifest.json'), 'utf8'))
const chunksFor = (src) => {
  const seen = new Set()
  const walk = (key) => {
    const c = manifest[key]
    if (!c || seen.has(c.file)) return
    seen.add(c.file)
    ;(c.imports || []).forEach((k) => !manifest[k].isEntry && walk(k))
  }
  walk(src)
  return [...seen]
}
const pageSrc = (p) => 'src/pages/' + (p === '/' ? 'Home' : p === '/collections' ? 'Collections' : p.startsWith('/collections/') ? 'Category' : p === '/gallery' ? 'Gallery' : p === '/about' ? 'About' : p === '/visit' ? 'Visit' : 'NotFound') + '.jsx'
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

for (const p of [...paths, '/404']) {
  const { html, title, description } = await render(p)
  const url = site.url + (p === '/' ? '/' : p)
  let out = tpl
    .replace('<div id="root"></div>', `<div id="root" data-path="${p}">${html}</div>`)
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${esc(description)}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${esc(title)}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${esc(description)}`)
  const pre = chunksFor(pageSrc(p)).map((f) => `<link rel="modulepreload" crossorigin href="/${f}">`).join('\n    ')
  out = out.replace('</head>', `  ${pre}\n  </head>`)
  if (p !== '/404') out = out.replace('</head>', `  <link rel="canonical" href="${url}" />\n    <meta property="og:url" content="${url}" />\n  </head>`)
  else out = out.replace('</head>', '  <meta name="robots" content="noindex" />\n  </head>')
  const file = p === '/' ? 'index.html' : `${p.slice(1)}.html`
  fs.mkdirSync(path.dirname(path.join(dist, file)), { recursive: true })
  fs.writeFileSync(path.join(dist, file), out)
  console.log('prerendered', p)
}

const today = new Date().toISOString().slice(0, 10)
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${site.url}${p === '/' ? '/' : p}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`)
fs.rmSync(ssr, { recursive: true, force: true })
fs.rmSync(path.join(dist, '.vite'), { recursive: true, force: true })
