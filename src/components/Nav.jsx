import { useEffect, useRef, useState } from 'react'
import Logo from './Logo'
import { anchor, goTo, getLenis } from '../lib/scroll'
import { waHref, telHref, hasPhone } from '../data/site'

const links = [
  ['Collections', '#sofas'],
  ['Gallery', '#gallery'],
  ['Rooms', '#rooms'],
  ['About', '#about'],
  ['Showroom', '#visit'],
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [solid, setSolid] = useState(false)
  const btn = useRef(null)
  const firstLink = useRef(null)

  // Hide on scroll down, show on scroll up. Also tell the category bar where to sit.
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setSolid(y > 24)
      if (Math.abs(y - last) > 6) {
        const hide = y > last && y > 240
        setHidden(hide)
        document.documentElement.dataset.nav = hide ? 'hide' : 'show'
        last = y
      }
    }
    document.documentElement.dataset.nav = 'show'
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock scroll and handle Escape while the menu is open.
  useEffect(() => {
    if (!open) return
    const lenis = getLenis()
    lenis?.stop()
    document.documentElement.classList.add('menu-open')
    firstLink.current?.focus()
    const onKey = (e) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => {
      lenis?.start()
      document.documentElement.classList.remove('menu-open')
      window.removeEventListener('keydown', onKey)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  const close = () => {
    setOpen(false)
    btn.current?.focus()
  }

  const go = (e) => {
    setOpen(false)
    // wait a tick so scroll is unlocked before we move
    const href = e.currentTarget.getAttribute('href')
    e.preventDefault()
    setTimeout(() => goTo(href.slice(1)), 30)
  }

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className={`nav${hidden && !open ? ' nav--hidden' : ''}${solid ? ' nav--solid' : ''}${open ? ' nav--open' : ''}`}>
        <div className="nav__bar">
          <Logo onDark={open} />
          <nav className="nav__links" aria-label="Primary">
            {links.map(([label, href]) => (
              <a key={href} href={href} onClick={anchor}>{label}</a>
            ))}
          </nav>
          <a className="btn btn--small nav__cta" href={waHref()} target={waHref().startsWith('http') ? '_blank' : undefined} rel="noopener">
            WhatsApp
          </a>
          <button
            ref={btn}
            className="nav__toggle"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            <span className="nav__toggle-text" aria-hidden="true">{open ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </header>

      <div id="menu" className={`menu${open ? ' menu--open' : ''}`} hidden={!open}>
        <nav aria-label="Mobile">
          <ul>
            {links.map(([label, href], i) => (
              <li key={href}>
                <a ref={i === 0 ? firstLink : null} href={href} onClick={go}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="menu__actions">
          <a className="btn" href={waHref()} target={waHref().startsWith('http') ? '_blank' : undefined} rel="noopener">WhatsApp us</a>
          {hasPhone() && <a className="btn btn--line" href={telHref()}>Call</a>}
        </div>
      </div>
    </>
  )
}
