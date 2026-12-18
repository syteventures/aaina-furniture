import { useEffect, useRef, useState } from 'react'
import Logo from './Logo'
import Roll from './Roll'
import Act from './Act'
import { Link, usePath } from '../lib/router'
import { getLenis } from '../lib/scroll'
import { waHref, telHref, hasPhone } from '../data/site'

export const pages = [
  ['Collections', '/collections'],
  ['Gallery', '/gallery'],
  ['About', '/about'],
  ['Visit', '/visit'],
]
const here = (path, to) => (path === to || path.startsWith(to + '/') ? 'page' : undefined)

export default function Nav() {
  const path = usePath()
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [solid, setSolid] = useState(false)
  const btn = useRef(null)
  const first = useRef(null)
  // Hide on scroll down, show on scroll up.
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setSolid(y > 24)
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 240)
        last = y
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [path])

  // Lock scroll and handle Escape while the phone menu is open.
  useEffect(() => {
    if (!open) return
    const lenis = getLenis()
    lenis?.stop()
    document.documentElement.classList.add('menu-open')
    first.current?.focus()
    const onKey = (e) => e.key === 'Escape' && (setOpen(false), btn.current?.focus())
    window.addEventListener('keydown', onKey)
    return () => {
      lenis?.start()
      document.documentElement.classList.remove('menu-open')
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className={`nav${hidden && !open ? ' nav--hidden' : ''}${solid ? ' nav--solid' : ''}${open ? ' nav--open' : ''}`}>
        <div className="nav__bar">
          <Logo />
          <nav className="nav__links" aria-label="Primary">
            {pages.map(([label, to]) => (
              <Link key={to} to={to} aria-current={here(path, to)}><Roll>{label}</Roll></Link>
            ))}
          </nav>
          <Act className="btn btn--small nav__cta" href={waHref()}>WhatsApp</Act>
          <button ref={btn} className="nav__toggle" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </header>

      <div id="menu" className="menu dark" hidden={!open}>
        <nav aria-label="Menu">
          <ul>
            {[['Home', '/'], ...pages].map(([label, to], i) => (
              <li key={to}>
                <Link ref={i === 0 ? first : null} to={to} aria-current={to === path ? 'page' : here(path, to === '/' ? '//' : to)}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="menu__actions">
          <Act className="btn" href={waHref()}>WhatsApp us</Act>
          {hasPhone() && <a className="btn btn--line" href={telHref()}>Call</a>}
        </div>
      </div>
    </>
  )
}
