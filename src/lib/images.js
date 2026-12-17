// Collects every optimised photo in src/images at build time.
// Missing files never cause a request (no 404s): the slot just shows a placeholder.
const files = import.meta.glob('../images/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  query: '?url',
  import: 'default',
})
const logos = import.meta.glob('../images/logo.{svg,png,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
})

const index = {}
for (const [path, url] of Object.entries(files)) {
  const file = path.split('/').pop().toLowerCase()
  const m = file.match(/^(.*?)(?:-(800|1600))?\.(jpg|jpeg|png|webp|avif)$/)
  if (!m) continue
  const [, slot, w] = m
  index[slot] ||= {}
  index[slot][w || 'full'] = url
}

export function sourcesFor(slot) {
  const s = index[slot]
  if (!s) return null
  if (s['800'] && s['1600']) {
    return { src: s['1600'], srcSet: `${s['800']} 800w, ${s['1600']} 1600w` }
  }
  const only = s['1600'] || s.full || s['800']
  return { src: only, srcSet: undefined }
}

export const logoUrl = Object.values(logos)[0] || null
