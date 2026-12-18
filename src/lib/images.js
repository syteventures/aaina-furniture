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
  const m = file.match(/^(.*?)(?:-(480|800|1600))?\.(jpg|jpeg|png|webp|avif)$/)
  if (!m) continue
  const [, slot, w] = m
  index[slot] ||= {}
  index[slot][w || 'full'] = url
}

export function sourcesFor(slot) {
  const s = index[slot]
  if (!s) return null
  const set = ['480', '800', '1600'].filter((w) => s[w])
  if (set.length > 1) {
    return { src: s['1600'] || s['800'], srcSet: set.map((w) => `${s[w]} ${w}w`).join(', ') }
  }
  const only = s['1600'] || s.full || s['800']
  return { src: only, srcSet: undefined }
}

export const logoUrl = Object.values(logos)[0] || null

/** One file of a slot at a given width (480, 800 or 1600), falling back to the largest. */
export const urlFor = (slot, w = '1600') => {
  const s = index[slot]
  return s && (s[w] || s['1600'] || s['800'] || s.full)
}
