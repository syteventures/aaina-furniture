import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { setLenis } from './scroll'

gsap.registerPlugin(ScrollTrigger)

const EASE = 'expo.out'

/**
 * All motion lives here. Everything is applied only when the visitor has NOT asked
 * for reduced motion, and the page is fully visible without it.
 * Purposeful set: smooth scroll, hero opening, photo reveals, light parallax,
 * the intro sentence lighting up word by word, and section titles rising once.
 */
export function useMotion() {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const lenis = new Lenis({ lerp: 0.09, smoothWheel: true })
      setLenis(lenis)
      lenis.on('scroll', ScrollTrigger.update)
      const tick = (t) => lenis.raf(t * 1000)
      gsap.ticker.add(tick)
      gsap.ticker.lagSmoothing(0)

      document.documentElement.classList.add('motion')

      // Hero opening: the arch opens like a mirror being uncovered.
      const tl = gsap.timeline({ defaults: { ease: EASE }, onComplete: () => gsap.set('.hero .t', { overflow: 'visible', paddingRight: 0 }) })
      tl.from('.hero .t > span', { yPercent: 115, duration: 1.3, stagger: 0.12 }, 0.1)
        .fromTo('.hero .arch__clip', { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.5 }, 0)
        .from('.hero .arch__clip .photo__media', { scale: 1.25, duration: 1.8 }, 0)
        .from('.hero [data-hero-in]', { opacity: 0, y: 18, duration: 1, stagger: 0.08 }, 0.7)

      // Photo reveals
      gsap.utils.toArray('[data-reveal]').forEach((el) => {
        const media = el.querySelector('.photo__media')
        gsap.fromTo(
          el,
          { clipPath: 'inset(0 0 100% 0)' },
          {
            clipPath: 'inset(0 0 0% 0)',
            duration: 1.3,
            ease: EASE,
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          },
        )
        if (media && !el.hasAttribute('data-parallax')) {
          gsap.fromTo(media, { scale: 1.18 }, {
            scale: 1,
            duration: 1.8,
            ease: EASE,
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          })
        }
      })

      // Gentle parallax inside the frame
      gsap.utils.toArray('[data-parallax] .photo__media').forEach((media) => {
        gsap.fromTo(media, { yPercent: -5 }, {
          yPercent: 5,
          ease: 'none',
          scrollTrigger: { trigger: media.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
        })
      })

      // Text rising once
      gsap.utils.toArray('[data-rise]').forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 32,
          duration: 1.1,
          ease: EASE,
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        })
      })

      // Intro sentence lights up word by word, tied to scroll
      const words = gsap.utils.toArray('[data-words] .w')
      if (words.length) {
        gsap.fromTo(words, { opacity: 0.16 }, {
          opacity: 1,
          stagger: 0.12,
          ease: 'none',
          scrollTrigger: { trigger: '[data-words]', start: 'top 82%', end: 'bottom 52%', scrub: true },
        })
      }

      requestAnimationFrame(() => ScrollTrigger.refresh())

      return () => {
        gsap.ticker.remove(tick)
        lenis.destroy()
        setLenis(null)
        document.documentElement.classList.remove('motion')
      }
    })

    return () => mm.revert()
  }, [])
}
