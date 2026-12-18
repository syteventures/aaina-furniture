import { createContext, useContext, useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { match } from '../routes'
import { getLenis } from './scroll'

/** A small History API router: no library, links work without JavaScript. */
const Ctx = createContext('/')
export const usePath = () => useContext(Ctx)
export const norm = (p) => (p.length > 1 ? p.replace(/\/+$/, '') : p) || '/'

let set = null
let key = 0
const spots = {}
const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function Router({ path, children }) {
  const [now, setNow] = useState(path)
  useEffect(() => {
    set = setNow
    history.scrollRestoration = 'manual'
    key = history.state?.k ?? 0
    history.replaceState({ k: key }, '')
    const pop = () => go(norm(location.pathname), history.state?.k)
    window.addEventListener('popstate', pop)
    return () => window.removeEventListener('popstate', pop)
  }, [])
  return <Ctx.Provider value={now}>{children}</Ctx.Provider>
}

async function go(path, popKey) {
  const route = match(path)
  await route.page.preload()
  const y = popKey !== undefined ? spots[popKey] || 0 : 0
  if (popKey !== undefined) key = popKey
  const swap = () => {
    flushSync(() => set(path))
    document.title = route.title
    const lenis = getLenis()
    lenis ? lenis.scrollTo(y, { immediate: true, force: true }) : window.scrollTo(0, y)
    if (popKey === undefined) document.getElementById('main')?.focus({ preventScroll: true })
  }
  if (document.startViewTransition && !still()) document.startViewTransition(swap)
  else swap()
}

export function navigate(to) {
  const url = new URL(to, location.href)
  if (url.origin !== location.origin) return void (location.href = to)
  const path = norm(url.pathname)
  spots[key] = window.scrollY
  if (path === norm(location.pathname)) return void (getLenis()?.scrollTo(0) ?? window.scrollTo({ top: 0, behavior: 'smooth' }))
  history.pushState({ k: ++key }, '', path)
  go(path)
}

export function Link({ to, onClick, onPointerEnter, ...p }) {
  return (
    <a
      href={to}
      {...p}
      onPointerEnter={(e) => { match(norm(to)).page.preload(); onPointerEnter?.(e) }}
      onClick={(e) => {
        onClick?.(e)
        if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
        e.preventDefault()
        navigate(to)
      }}
    />
  )
}
