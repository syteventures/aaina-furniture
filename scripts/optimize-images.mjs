// Usage: put originals in /photos-original named after the slot (see README), then `npm run images`.
// Writes src/images/<slot>-480.webp, -800.webp and -1600.webp. Logos (logo.svg / logo.png) are copied as is.
import sharp from 'sharp'
import fs from 'node:fs'
import path from 'node:path'

const SRC = 'photos-original'
const OUT = 'src/images'
fs.mkdirSync(OUT, { recursive: true })

const files = fs.readdirSync(SRC).filter((f) => /\.(jpe?g|png|webp|avif|svg)$/i.test(f))
if (!files.length) console.log(`No photos found in ${SRC}/ yet.`)

for (const f of files) {
  const { name, ext } = path.parse(f)
  const slot = name.toLowerCase().replace(/\s+/g, '-')
  if (slot === 'logo') {
    fs.copyFileSync(path.join(SRC, f), path.join(OUT, `logo${ext.toLowerCase()}`))
    console.log('logo copied')
    continue
  }
  if (/\.svg$/i.test(f)) continue
  for (const w of [480, 800, 1600]) {
    await sharp(path.join(SRC, f))
      .rotate()
      .resize({ width: w, withoutEnlargement: true })
      // One grade for every photo, so they look shot on the same day: cool phone whites
      // pulled towards the site's ivory, a touch less saturation, a little more contrast.
      .recomb([[1.03, 0.03, 0], [0.01, 1.0, 0.01], [0, 0.04, 0.92]])
      .modulate({ saturation: 0.93 })
      .linear(1.05, -6)
      .webp({ quality: 78 })
      .toFile(path.join(OUT, `${slot}-${w}.webp`))
  }
  console.log('optimised', slot)
}
