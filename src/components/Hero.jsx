import { useEffect, useRef, useState } from 'react'
import Act from './Act'
import { Link, navigate } from '../lib/router'
import { photo } from '../data/photos'
import { category, waHref } from '../data/site'
import { sourcesFor, urlFor } from '../lib/images'
import { still } from '../lib/motion'
import { loadAnim } from '../lib/anim'

/** The photos standing down the hall, alternating left and right, every collection twice. */
const HALL = ['gallery-6', 'gallery-1', 'dining-main', 'chairs-1', 'hero-main', 'cupboards-detail', 'sofas-main', 'room-bedroom', 'dining-detail', 'chairs-3', 'wardrobes-main', 'cupboards-wide']
const STILL = 'room-living'

/**
 * The opening. First paint is a still photo of a room with the headline. Once the page is
 * up (on phones, at the first touch), it becomes a 3D walk through the showroom: scrolling
 * moves you down the hall for a short while, then the page carries on as normal.
 * Reduced motion, no WebGL, or arriving already scrolled: the still photo stays.
 */
export default function Hero() {
  const root = useRef(null)
  const canvas = useRef(null)
  const copy = useRef(null)
  const [on, setOn] = useState(false)
  const [focus, setFocus] = useState(0)

  useEffect(() => {
    if (still()) return
    const small = window.matchMedia('(max-width: 767px)').matches
    let dead = false
    let started = false
    let scene = null
    let st = null
    const start = () => {
      if (dead || started || window.scrollY > 40) return
      started = true
      Promise.all([import('../lib/showroom3d'), loadAnim()]).then(([{ createShowroom }, { ScrollTrigger }]) => {
        if (dead || !canvas.current) return
        scene = createShowroom(canvas.current, HALL.map((s) => ({ src: urlFor(s, '800'), ar: photo(s).ar })), {
          onFocus: setFocus,
          onPick: (i) => navigate(`/collections/${photo(HALL[i]).cat}`),
        })
        scene.ready.then(() => {
          if (dead) return
          setOn(true)
          // Measure after React has made the header tall.
          requestAnimationFrame(() => requestAnimationFrame(() => {
            if (dead) return
            st = ScrollTrigger.create({
              // The hall is a sticky stage inside a taller header (CSS), so nothing is moved in the page.
              trigger: root.current, start: 'top top', end: 'bottom bottom', refreshPriority: 1,
              onUpdate: (s) => {
                scene.setProgress(s.progress)
                const k = Math.min(s.progress * 4, 1)
                if (copy.current) { copy.current.style.opacity = 1 - k; copy.current.style.transform = `translateY(${-k * 3}rem)` }
                root.current?.style.setProperty('--shade', 1 - k)
              },
            })
            ScrollTrigger.refresh()
          }))
        })
      }).catch(() => {}) // no WebGL: the still photo stays
    }
    // Desktops: once the page is idle. Phones: at the first touch, or after a few seconds.
    const idle = 'requestIdleCallback' in window
    const id = small ? setTimeout(start, 3500) : idle ? requestIdleCallback(start, { timeout: 1200 }) : setTimeout(start, 600)
    const evs = ['touchstart', 'pointerdown', 'keydown']
    if (small) evs.forEach((e) => window.addEventListener(e, start, { once: true, passive: true }))
    return () => {
      dead = true
      small || !idle ? clearTimeout(id) : cancelIdleCallback(id)
      evs.forEach((e) => window.removeEventListener(e, start))
      st?.kill()
      scene?.destroy()
    }
  }, [])

  const p = photo(HALL[focus])
  const c = category(p.cat)
  const s = sourcesFor(STILL)

  return (
    <header ref={root} className={`hero dark${on ? ' is-3d' : ''}`}>
      <div className="hero__stage">
        <div className="hero__media">
          <img className="hero__still" src={s.src} srcSet={s.srcSet} sizes="100vw" alt=""
            width={photo(STILL).w} height={photo(STILL).h} fetchPriority="high" decoding="sync" />
          <canvas ref={canvas} className="hero__gl" aria-hidden="true" />
        </div>

        <div ref={copy} className="hero__in wrap">
          <p className="kicker rise">Aaina Furniture, showroom and wholesale</p>
          <h1 className="hero__t rise rise--2">
            Furniture you can sit on, open and measure <em>before</em> it comes home.
          </h1>
          <p className="hero__ways rise rise--3">
            <Link className="btn" to="/collections">See the collections</Link>
            <Act className="btn btn--line" href={waHref()}>Message us on WhatsApp</Act>
          </p>
        </div>

        {on && (
          <div className="hero__hud" aria-hidden="true">
            <p className="hero__now"><span className="hero__cat">{c.name}</span><span>{p.alt}</span></p>
            <p className="hero__hint">Scroll to walk through the showroom.<span className="hero__click"> Click a photo to open its collection.</span></p>
          </div>
        )}
      </div>
    </header>
  )
}
