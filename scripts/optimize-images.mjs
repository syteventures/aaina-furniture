// Usage: put originals in /photos-original named after the slot (see README), then `npm run images`.
// Writes src/images/<slot>-480.webp, -800.webp and -1600.webp. Logos (logo.svg / logo.png) are copied as is.
import sharp from 'sharp'
import fs from 'node:fs'
import path from 'node:path'

const SRC = 'photos-original'
const OUT = 'src/images'
fs.mkdirSync(OUT, { recursive: true })

// photos-refined/ holds cleaned and sharpened versions of the originals; a file there wins over the
// original of the same slot. Its <slot>-hero files are the graded hero photos and keep their own grade.
const REFINED = 'photos-refined'
const list = (dir) => (fs.existsSync(dir) ? fs.readdirSync(dir) : []).filter((f) => /\.(jpe?g|png|webp|avif|svg)$/i.test(f))
const files = new Map()
for (const dir of [SRC, REFINED]) {
  for (const f of list(dir)) files.set(path.parse(f).name.toLowerCase().replace(/\s+/g, '-'), { dir, f })
}
if (!files.size) console.log(`No photos found in ${SRC}/ yet.`)

for (const [slot, { dir, f }] of files) {
  const file = path.join(dir, f)
  if (slot === 'logo') {
    fs.copyFileSync(file, path.join(OUT, `logo${path.parse(f).ext.toLowerCase()}`))
    console.log('logo copied')
    continue
  }
  if (/\.svg$/i.test(f)) continue
  const graded = slot.endsWith('-hero')
  for (const w of [480, 800, 1600]) {
    let img = sharp(file).rotate().resize({ width: w, withoutEnlargement: true })
    // One grade for every photo, so they look shot on the same day: cool phone whites
    // pulled towards the site's ivory, a touch less saturation, a little more contrast.
    if (!graded) img = img.recomb([[1.03, 0.03, 0], [0.01, 1.0, 0.01], [0, 0.04, 0.92]]).modulate({ saturation: 0.93 }).linear(1.05, -6)
    await img.webp({ quality: graded ? 80 : 78 }).toFile(path.join(OUT, `${slot}-${w}.webp`))
  }
  console.log('optimised', slot, dir === REFINED ? '(refined)' : '')
}
