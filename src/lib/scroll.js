let lenis = null
export const setLenis = (l) => {
  lenis = l
}
export const getLenis = () => lenis

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function goTo(id) {
  const el = document.getElementById(id)
  if (!el) return
  // Lenis and native scrolling both honour the element's CSS scroll-margin-top.
  if (lenis) lenis.scrollTo(el, { duration: 1.3 })
  else el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' })
  history.replaceState(null, '', `#${id}`)
}

/** onClick handler for in-page links */
export function anchor(e) {
  const href = e.currentTarget.getAttribute('href') || ''
  if (!href.startsWith('#') || href === '#') return
  e.preventDefault()
  goTo(href.slice(1))
}
