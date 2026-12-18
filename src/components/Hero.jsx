import { useEffect, useRef, useState } from 'react'
import Act from './Act'
import { Link } from '../lib/router'
import { photo } from '../data/photos'
import { category, waHref } from '../data/site'
import { sourcesFor } from '../lib/images'
import { still } from '../lib/motion'

/**
 * Even slots run down the left half of the diptych, odd slots up the right; a phone shows slot 1
 * first. Each uses its graded <slot>-hero file (studio backdrop and cinematic grade, made from the
 * owner's photo; see photos-refined/), falling back to the plain photo.
 */
const SLIDES = ['wardrobes-main', 'chairs-3', 'gallery-6', 'cupboards-detail', 'hero-main', 'dining-detail', 'bed-channel-oak', 'chairs-2']
const SIZES = '(min-width: 1024px) 50vw, 100vw'
const HOLD = 4800
/** Where to hold a crop when the half is a different shape from the photo. */
const FOCUS = { 'wardrobes-main': '50% 78%', 'bed-channel-oak': '30% 50%' }

/**
 * The opening, a diptych in the manner of a showroom window: two photos side by side, and the
 * halves change in turn, the left one wiping down and the right one wiping up, like a reflection
 * (aaina is a mirror). A phone shows one photo at a time. The name runs the full width below.
 * Slide states count back from the newest: on (wiping in), near (the other half, or on a phone the
 * one being covered), far (being covered in its half on a wide screen).
 * It pauses off screen, in a hidden tab, on the Pause button, and never plays with reduced motion.
 */
export default function Hero() {
  const root = useRef(null)
  const imgs = useRef([])
  const [at, setAt] = useState(1)
  const [moved, setMoved] = useState(false)
  const [more, setMore] = useState(false)
  const [held, setHeld] = useState(false)
  const [calm, setCalm] = useState(false)
  const [seen, setSeen] = useState(true)
  const [hidden, setHidden] = useState(false)
  const n = SLIDES.length

  useEffect(() => {
    setCalm(still())
    const load = () => setTimeout(() => setMore(true), 400)
    if (document.readyState === 'complete') load()
    else window.addEventListener('load', load, { once: true })
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting))
    io.observe(root.current)
    const vis = () => setHidden(document.hidden)
    document.addEventListener('visibilitychange', vis)
    return () => {
      window.removeEventListener('load', load)
      io.disconnect()
      document.removeEventListener('visibilitychange', vis)
    }
  }, [])

  const play = more && !held && !calm && seen && !hidden

  // Moves on after the hold, but only once the next photo has loaded, so a half never wipes onto nothing.
  useEffect(() => {
    if (!play) return
    let live = true
    const t = setTimeout(() => {
      const i = (at + 1) % n
      const go = () => { if (live) { setMoved(true); setAt(i) } }
      const im = imgs.current[i]
      if (im && !im.complete) im.addEventListener('load', go, { once: true })
      else go()
    }, HOLD)
    return () => { live = false; clearTimeout(t) }
  }, [play, at, n])

  const state = ['is-on', 'is-near', 'is-far']

  return (
    <header ref={root} className={`hero dark${held || !seen || hidden ? ' is-paused' : ''}${moved ? '' : ' is-start'}`}>
      <div className="hero__show" role="region" aria-roledescription="slideshow" aria-label="Photos from the collections">
        {SLIDES.map((slot, i) => {
          const p = photo(slot)
          const c = category(p.cat)
          const s = sourcesFor(`${slot}-hero`) || sourcesFor(slot)
          const d = (at - i + n) % n
          const on = d === 0
          return (
            <figure key={slot} className={`hero__slide hero__slide--${i % 2 ? 'b' : 'a'} ${state[d] || ''}`} aria-hidden={on ? undefined : true}>
              {(i < 2 || more) && (
                <img ref={(el) => { imgs.current[i] = el }} src={s.src} srcSet={s.srcSet} sizes={SIZES} alt={p.alt}
                  width={p.w} height={p.h} style={FOCUS[slot] && { objectPosition: FOCUS[slot] }} {...(i === 1 ? { fetchPriority: 'high' } : i === 0 ? {} : { decoding: 'async' })} />
              )}
              <figcaption className="hero__cap">
                <Link to={`/collections/${c.id}`} tabIndex={on ? undefined : -1}>{c.name}</Link>
                <span>{p.alt}</span>
              </figcaption>
            </figure>
          )
        })}
      </div>

      <div className="hero__in">
        <div className="hero__row rise rise--2">
          <p className="hero__lede">Wooden and steel furniture, on show in Kondhwa, Pune.</p>
          <p className="hero__ways">
            <Link className="btn" to="/collections">See the collections</Link>
            <Act className="btn btn--line hero__wa" href={waHref()}>Message us on WhatsApp</Act>
            {!calm && (
              <button type="button" className="hero__hold" onClick={() => setHeld((h) => !h)} aria-label={held ? 'Play the slideshow' : 'Pause the slideshow'}>
                {held ? 'Play' : 'Pause'}
              </button>
            )}
          </p>
        </div>
        <h1 className="hero__t"><span>Aaina</span> <span>Furniture</span></h1>
      </div>
    </header>
  )
}
