import { useEffect, useRef, useState } from 'react'
import { categories } from '../data/site'
import { anchor } from '../lib/scroll'

/** Sticky horizontal category strip. Highlights the section currently in view. */
export default function CategoryNav() {
  const [active, setActive] = useState(null)
  const list = useRef(null)

  useEffect(() => {
    const els = categories.map((c) => document.getElementById(c.id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  // keep the active chip visible in the scrollable strip on phones
  useEffect(() => {
    const chip = list.current?.querySelector('[aria-current="true"]')
    const box = list.current
    if (!chip || !box) return
    const target = chip.offsetLeft - (box.clientWidth - chip.clientWidth) / 2
    box.scrollTo({ left: target, behavior: 'auto' })
  }, [active])

  return (
    <div className="catnav">
      <nav className="catnav__inner" aria-label="Furniture categories">
        <ul ref={list}>
          {categories.map((c) => (
            <li key={c.id}>
              <a href={`#${c.id}`} onClick={anchor} aria-current={active === c.id ? 'true' : undefined}>
                {c.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
