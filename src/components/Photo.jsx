import { photo } from '../data/photos'
import { category } from '../data/site'
import { sourcesFor } from '../lib/images'
import { openLightbox } from '../lib/lightbox'

/**
 * One photograph. `ratio` crops it (width / height); without it the whole photo shows.
 * Photos that belong to a collection open in the viewer unless open={false}.
 */
export default function Photo({ slot, ratio, sizes = '100vw', eager = false, reveal = false, parallax = false, open = true, tilt = false, className = '', style, children }) {
  const p = photo(slot)
  if (!p) throw new Error(`Unknown photo: ${slot}`)
  const src = sourcesFor(slot)
  const c = p.cat && category(p.cat)
  const canOpen = open && c && src

  const show = (e) => {
    const figure = e.currentTarget.closest('.photo')
    openLightbox({ alt: p.alt, caption: c.name, ask: c.one, figure, img: figure.querySelector('img'), hi: src.src, trigger: e.currentTarget })
  }

  return (
    <figure
      className={`photo ${className}`}
      style={{ '--r': ratio || p.ar, ...style }}
      data-reveal={reveal ? '' : undefined}
      data-parallax={parallax ? '' : undefined}
      data-view={canOpen ? '' : undefined}
      data-tilt={tilt ? '' : undefined}
    >
      <div className="photo__media">
        {src ? (
          <img src={src.src} srcSet={src.srcSet} sizes={sizes} width={p.w} height={p.h} alt={p.alt}
            loading={eager ? 'eager' : 'lazy'} decoding={eager ? 'sync' : 'async'} fetchPriority={eager ? 'high' : undefined} />
        ) : (
          <div className="ph" role="img" aria-label={p.alt} />
        )}
      </div>
      {children}
      {canOpen && <button type="button" className="photo__open" onClick={show} aria-label={`View larger: ${p.alt}`} />}
    </figure>
  )
}
