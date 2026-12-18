/**
 * GSAP, ScrollTrigger and Lenis load after the page is up, so they never hold back the
 * first paint. Nothing on screen depends on them: the opening animations are plain CSS.
 */
let ready = null
let G = null

export function loadAnim() {
  ready ||= Promise.all([import('gsap'), import('gsap/ScrollTrigger'), import('lenis')])
    .then(([g, st, l]) => {
      g.default.registerPlugin(st.ScrollTrigger)
      return (G = { gsap: g.default, ScrollTrigger: st.ScrollTrigger, Lenis: l.default })
    })
    .catch((e) => {
      // If the motion code cannot load, show everything at rest.
      document.documentElement.classList.remove('js')
      throw e
    })
  return ready
}

/** The loaded libraries, or null if they have not arrived yet. */
export const anim = () => G
