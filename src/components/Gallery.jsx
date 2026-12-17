import { useEffect, useRef, useState } from 'react'
import Photo from './Photo'

const items = [
  ['gallery-1', 'Living'],
  ['gallery-2', 'Detail'],
  ['gallery-3', 'Bedroom'],
  ['gallery-4', 'Dining'],
  ['gallery-5', 'Storage'],
  ['gallery-6', 'Seating'],
  ['gallery-7', 'Detail'],
  ['gallery-8', 'Living'],
  ['gallery-9', 'Dining'],
]

/** Horizontal gallery: native scroll with snap, arrow buttons, mouse drag and a progress line. */
export default function Gallery() {
  const track = useRef(null)
  const [progress, setProgress] = useState(0)
  const drag = useRef({ down: false, x: 0, left: 0, moved: false })

  useEffect(() => {
    const el = track.current
    const onScroll = () => {
      const max = el.scrollWidth - el.clientWidth
      setProgress(max > 0 ? el.scrollLeft / max : 0)
    }
    onScroll()
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [])

  const by = (dir) => {
    const el = track.current
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: dir * el.clientWidth * 0.75, behavior: reduce ? 'auto' : 'smooth' })
  }

  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); by(1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); by(-1) }
  }

  // mouse drag (touch uses native scrolling)
  const down = (e) => {
    if (e.pointerType !== 'mouse') return
    const el = track.current
    drag.current = { down: true, x: e.clientX, left: el.scrollLeft }
    el.classList.add('is-drag')
  }
  const move = (e) => {
    if (!drag.current.down) return
    track.current.scrollLeft = drag.current.left - (e.clientX - drag.current.x)
  }
  const up = () => {
    drag.current.down = false
    track.current?.classList.remove('is-drag')
  }

  return (
    <section id="gallery" className="gallery" aria-labelledby="gallery-title">
      <div className="wrap gallery__head" data-rise>
        <h2 id="gallery-title">Gallery</h2>
        <p>A look through the showroom. Drag, swipe or use the arrows.</p>
        <div className="gallery__btns">
          <button className="round" onClick={() => by(-1)} aria-label="Previous photos">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <button className="round" onClick={() => by(1)} aria-label="Next photos">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      </div>

      <div
        ref={track}
        className="gallery__track"
        role="region"
        aria-label="Furniture gallery, scrollable"
        tabIndex={0}
        onKeyDown={onKey}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerLeave={up}
        data-lenis-prevent-wheel
      >
        {items.map(([slot, label]) => (
          <div className="gitem" key={slot}>
            <Photo slot={slot} sizes="(min-width: 900px) 30vw, 70vw" />
            <p className="gitem__cap">{label}</p>
          </div>
        ))}
      </div>

      <div className="wrap">
        <div className="gallery__bar" aria-hidden="true">
          <span style={{ transform: `scaleX(${0.12 + progress * 0.88})` }} />
        </div>
      </div>
    </section>
  )
}
