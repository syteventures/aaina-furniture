import { slots } from '../data/slots'
import { site } from '../data/site'
import { sourcesFor } from '../lib/images'

const TONES = ['sand', 'clay', 'cream', 'walnut']
const toneFor = (key) => {
  let h = 0
  for (const c of key) h = (h * 31 + c.charCodeAt(0)) >>> 0
  return TONES[h % TONES.length]
}

/**
 * A photograph slot. Shows the real photo if one exists in src/images, otherwise a
 * quiet tonal placeholder that keeps the exact crop of the final layout.
 */
export default function Photo({
  slot,
  alt,
  ratio,
  ratioMobile,
  sizes = '100vw',
  eager = false,
  reveal = false,
  parallax = false,
  className = '',
  tone,
}) {
  const meta = slots[slot]
  if (!meta) throw new Error(`Unknown photo slot: ${slot}`)
  const r = ratio || meta.ratio
  const [rw, rh] = r.split('/').map(Number)
  const src = sourcesFor(slot)
  const label = alt || meta.alt
  const style = { '--r': r, '--rn': rw / rh }
  if (ratioMobile) style['--rm'] = ratioMobile

  return (
    <figure
      className={`photo ${className}`}
      style={style}
      data-reveal={reveal ? '' : undefined}
      data-parallax={parallax ? '' : undefined}
    >
      <div className="photo__media">
        {src ? (
          <img
            src={src.src}
            srcSet={src.srcSet}
            sizes={sizes}
            width={1600}
            height={Math.round((1600 * rh) / rw)}
            alt={label}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={eager ? 'high' : undefined}
          />
        ) : (
          <div className={`ph ph--${tone || toneFor(slot)}`} role="img" aria-label={label}>
            {site.showSlotLabels && <span>{slot}</span>}
          </div>
        )}
      </div>
    </figure>
  )
}
