import { useEffect } from 'react'
import { loadAnim } from './anim'
import { setLenis } from './scroll'

export const EASE = 'expo.out'
export const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Motion rules: nothing here is needed to read the page. With reduced motion asked for,
 * none of it runs and the CSS shows everything at rest (see "Motion" in styles.css).
 * Opening animations above the fold are CSS keyframes; this file handles scroll and pointer.
 */

/** Smooth scrolling for the whole site, driven by GSAP's ticker. */
export function useSmooth() {
  useEffect(() => {
    if (still()) return
    let stop = () => {}
    let dead = false
    loadAnim().then(({ gsap, ScrollTrigger, Lenis }) => {
      if (dead) return
      const lenis = new Lenis({ lerp: 0.09, smoothWheel: true })
      setLenis(lenis)
      lenis.on('scroll', ScrollTrigger.update)
      const tick = (t) => lenis.raf(t * 1000)
      gsap.ticker.add(tick)
      gsap.ticker.lagSmoothing(0)
      stop = () => { gsap.ticker.remove(tick); lenis.destroy(); setLenis(null) }
    })
    return () => { dead = true; stop() }
  }, [])
}

/** Per page: pinned scenes (collection carousel), reveals, drift, lean and word light-up. */
export function useReveal(ref) {
  useEffect(() => {
    if (still()) return
    let ctx = null
    let dead = false
    loadAnim().then(({ gsap, ScrollTrigger }) => {
      if (dead || !ref.current) return
      const off = []
      ctx = gsap.context(() => {
        // Pinned scenes first, so everything below them is measured with their pin space.
        gsap.utils.toArray("[data-wheel]").forEach((sec) => {
          const spin = sec.querySelector(".wheel__pre")
          const ring = sec.querySelector(".wheel__ring")
          const items = Array.from(sec.querySelectorAll(".wheel__item"))
          const name = sec.querySelector("[data-wheel-name]")
          const line = sec.querySelector("[data-wheel-line]")
          const n = items.length
          const step = 360 / n
          let on = 0
          // Only the photo in front and its two neighbours take clicks; the ones turned edge-on are too thin to aim at.
          const aim = (i) => items.forEach((el, j) => { const d = Math.abs(j - i); el.inert = Math.min(d, n - d) > 1 })
          aim(0)
          // The name is set letter by letter so each change can roll through a mask.
          const letters = (t) => name.replaceChildren(...[...t].map((ch) => {
            const s = document.createElement("span")
            s.className = "wheel__ch"
            s.textContent = ch === " " ? "\u00a0" : ch
            return s
          }))
          letters(name.textContent)
          let swap = null
          const pick = () => {
            const r = gsap.getProperty(spin, "rotationY") + gsap.getProperty(ring, "rotationY")
            const i = ((Math.round(r / step) % n) + n) % n
            if (i === on) return
            items[on].classList.remove("is-on")
            items[i].classList.add("is-on")
            on = i
            aim(i)
            const { name: t, line: l } = items[i].dataset
            swap?.kill()
            swap = gsap.timeline()
              .to(name.children, { yPercent: -110, duration: 0.3, ease: "power2.in", stagger: 0.012, overwrite: true }, 0)
              .to(line, { opacity: 0, y: -6, duration: 0.25, ease: "power2.in", overwrite: true }, 0)
              .add(() => {
                letters(t)
                line.textContent = l
                gsap.fromTo(name.children, { yPercent: 110 }, { yPercent: 0, duration: 0.9, ease: EASE, stagger: 0.03 })
                gsap.fromTo(line, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.9, ease: EASE, delay: 0.1, overwrite: true })
              })
          }
          // Already turning as it comes into view, then pinned while it turns through every collection.
          gsap.fromTo(spin, { rotationY: -step * 1.5 }, { rotationY: 0, ease: "none", onUpdate: pick, scrollTrigger: { trigger: sec, start: "top bottom", end: "top top", scrub: 1.2 } })
          gsap.to(ring, { rotationY: step * (n - 1), ease: "none", onUpdate: pick, scrollTrigger: { trigger: sec, start: "top top", end: () => "+=" + innerHeight * 2.6, pin: true, scrub: 1.2, snap: { snapTo: 1 / (n - 1), duration: { min: 0.5, max: 1.1 }, delay: 0.12, ease: "power3.inOut" }, invalidateOnRefresh: true } })
        })

        // One batched trigger per photo; tweens are only made when photos come into view,
        // and photos arriving together open one after another.
        const reveals = gsap.utils.toArray("[data-reveal]")
        const zoom = (el) => !el.hasAttribute("data-parallax") && el.querySelector(".photo__media")
        gsap.set(reveals, { clipPath: "inset(0 0 100% 0)" })
        reveals.forEach((el) => { const m = zoom(el); if (m) gsap.set(m, { scale: 1.15 }) })
        ScrollTrigger.batch(reveals, {
          start: "top 90%",
          once: true,
          onEnter: (els) => els.forEach((el, k) => {
            // When done, the clip is handed back to CSS so hover frames can use it.
            const done = () => { el.classList.add("is-in"); gsap.set(el, { clearProps: "clipPath" }) }
            gsap.to(el, { clipPath: "inset(0 0 0% 0)", duration: 1.2, ease: EASE, delay: k * 0.08, onComplete: done })
            const m = zoom(el)
            if (m) gsap.to(m, { scale: 1, duration: 1.6, ease: EASE, delay: k * 0.08 })
          }),
        })
        gsap.utils.toArray("[data-parallax] .photo__media").forEach((m) => {
          gsap.fromTo(m, { yPercent: -5 }, { yPercent: 5, ease: "none", scrollTrigger: { trigger: m.parentElement, start: "top bottom", end: "bottom top", scrub: true } })
        })
        gsap.utils.toArray("[data-rise]").forEach((el) => {
          gsap.fromTo(el, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 1, ease: EASE, scrollTrigger: { trigger: el, start: "top 92%", once: true } })
        })
        // Alternate columns of a photo index drift at a second speed.
        gsap.utils.toArray("[data-drift]").forEach((el) => {
          gsap.to(el, { yPercent: -100 * el.dataset.drift, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } })
        })
        // Words light up one by one. Colour, not opacity, so unlit words still pass 3:1.
        gsap.utils.toArray("[data-words]").forEach((el) => {
          const dark = el.dataset.words === "dark"
          gsap.fromTo(el.querySelectorAll(".w"), { color: dark ? "#6d807a" : "#86817a" }, { color: dark ? "#f4efe6" : "#18150f", stagger: 0.12, ease: "none", scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 55%", scrub: true } })
        })
        // 3D tilt under the pointer, with a soft highlight that follows it (mouse only).
        if (window.matchMedia("(hover: hover)").matches) {
          gsap.utils.toArray("[data-tilt]").forEach((el) => {
            gsap.set(el, { transformPerspective: 900 })
            const rx = gsap.quickTo(el, "rotationX", { duration: 0.6, ease: "power3" })
            const ry = gsap.quickTo(el, "rotationY", { duration: 0.6, ease: "power3" })
            const move = (e) => {
              const b = el.getBoundingClientRect()
              const x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height
              ry((x - 0.5) * 12)
              rx((0.5 - y) * 12)
              el.style.setProperty("--gx", x * 100 + "%")
              el.style.setProperty("--gy", y * 100 + "%")
            }
            const leave = () => { rx(0); ry(0) }
            el.addEventListener("pointermove", move)
            el.addEventListener("pointerleave", leave)
            off.push(() => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave) })
          })
        }
        // Photo grids lean a little with scroll speed and settle when scrolling stops.
        const lean = gsap.utils.toArray("[data-skew]")
        if (lean.length) {
          const set = gsap.quickSetter(lean, "skewY", "deg")
          const clamp = gsap.utils.clamp(-3.5, 3.5)
          const proxy = { s: 0 }
          ScrollTrigger.create({
            onUpdate: (self) => {
              const s = clamp(self.getVelocity() / -450)
              if (Math.abs(s) > Math.abs(proxy.s)) {
                proxy.s = s
                gsap.to(proxy, { s: 0, duration: 0.8, ease: "power3", overwrite: true, onUpdate: () => set(proxy.s) })
              }
            },
          })
        }
        return () => off.forEach((f) => f())
      }, ref)
      requestAnimationFrame(() => ScrollTrigger.refresh())
    })
    return () => { dead = true; ctx?.revert() }
  }, [ref])
}
