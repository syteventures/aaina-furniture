import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { anim } from '../lib/anim'
import { onLightbox } from '../lib/lightbox'
import { getLenis } from '../lib/scroll'
import { waHref } from '../data/site'
import { navigate } from '../lib/router'

const reduced = () => !anim() || window.matchMedia('(prefers-reduced-motion: reduce)').matches
const BEHIND = '#main, .nav, .cta, .footer, .mbar, .skip'

/**
 * Where the photo sits on the page, expressed as a transform + clip of the open frame.
 * The frame is scaled so it covers the page photo, then clipped to the photo's crop.
 */
function fromPage(figure, frame) {
  const S = figure.getBoundingClientRect()
  const F = frame.getBoundingClientRect()
  const s = Math.max(S.width / F.width, S.height / F.height)
  const cx = (F.width - S.width / s) / 2
  const cy = (F.height - S.height / s) / 2
  return {
    x: S.left - F.left - cx * s,
    y: S.top - F.top - cy * s,
    scale: s,
    clipPath: `inset(${cy}px ${cx}px ${cy}px ${cx}px)`,
  }
}

/** One viewer for every photo: the photo grows out of its place on the page and shrinks back. */
export default function Lightbox() {
  const [item, setItem] = useState(null)
  const [src, setSrc] = useState('')
  const root = useRef(null)
  const frame = useRef(null)
  const closeBtn = useRef(null)
  const busy = useRef(false)

  useEffect(() => onLightbox((it) => !busy.current && setItem(it)), [])

  // Start with the copy already on screen, then swap in the large file once it has loaded.
  useEffect(() => {
    if (!item) return
    setSrc(item.img.currentSrc || item.hi)
    const big = new Image()
    big.src = item.hi
    big.onload = () => setSrc(item.hi)
  }, [item])

  useLayoutEffect(() => {
    if (!item) return
    const media = item.figure.querySelector('.photo__media')
    getLenis()?.stop()
    document.documentElement.classList.add('lb-open')
    document.querySelectorAll(BEHIND).forEach((el) => (el.inert = true))
    closeBtn.current.focus({ preventScroll: true })

    if (!reduced()) {
      const { gsap } = anim()
      busy.current = true
      media.style.visibility = 'hidden'
      gsap.fromTo(frame.current, { ...fromPage(item.figure, frame.current), transformOrigin: '0 0' }, {
        x: 0, y: 0, scale: 1, clipPath: 'inset(0px 0px 0px 0px)', duration: 0.85, ease: 'expo.inOut',
        onComplete: () => (busy.current = false),
      })
      gsap.fromTo('.lb__backdrop', { opacity: 0 }, { opacity: 1, duration: 0.6, ease: 'power2.out' })
      gsap.fromTo('.lb__meta', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6, delay: 0.55, ease: 'expo.out' })
    }

    const onKey = (e) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item])

  const finish = () => {
    item.figure.querySelector('.photo__media').style.visibility = ''
    document.querySelectorAll(BEHIND).forEach((el) => (el.inert = false))
    document.documentElement.classList.remove('lb-open')
    getLenis()?.start()
    item.trigger.focus({ preventScroll: true })
    busy.current = false
    setItem(null)
  }

  const close = () => {
    if (busy.current && !reduced()) return
    if (reduced()) return finish()
    busy.current = true
    const { gsap } = anim()
    gsap.to('.lb__meta', { opacity: 0, duration: 0.2 })
    gsap.to('.lb__backdrop', { opacity: 0, duration: 0.6, delay: 0.15, ease: 'power2.in' })
    gsap.to(frame.current, { ...fromPage(item.figure, frame.current), duration: 0.75, ease: 'expo.inOut', onComplete: finish })
  }

  if (!item) return null
  const ar = item.img.naturalWidth && item.img.naturalHeight ? item.img.naturalWidth / item.img.naturalHeight : 4 / 5
  const ask = waHref(`Hello Aaina Furniture, I saw a ${item.ask || 'piece of furniture'} on your website and would like to know more about it.`)

  return (
    <div ref={root} className="lb dark" role="dialog" aria-modal="true" aria-label={item.alt}>
      <button type="button" className="lb__backdrop" aria-label="Close" tabIndex={-1} onClick={close} />
      <div className="lb__inner">
        <div ref={frame} className="lb__frame" style={{ '--ar': ar }}>
          <img src={src || item.img.currentSrc || item.hi} alt={item.alt} />
        </div>
        <div className="lb__meta">
          <p className="lb__cap">{item.caption || item.alt}</p>
          <div className="lb__actions">
            <a className="btn" href={ask} target={ask.startsWith('http') ? '_blank' : undefined} rel="noopener"
              onClick={(e) => { if (!ask.startsWith('http')) { e.preventDefault(); finish(); navigate(ask) } }}>
              Ask about this on WhatsApp
            </a>
            <button ref={closeBtn} type="button" className="btn btn--line" onClick={close}>Close</button>
          </div>
        </div>
      </div>
    </div>
  )
}
