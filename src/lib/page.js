import { createElement, lazy } from 'react'

/**
 * A code-split page. preload() fetches its chunk; once loaded the page renders
 * synchronously, so pre-rendering and hydration never hit a loading state.
 */
export function page(load) {
  let C = null
  const Lazy = lazy(() => load().then((m) => ((C = m.default), m)))
  const P = (props) => createElement(C || Lazy, props)
  P.preload = () => (C ? Promise.resolve() : load().then((m) => void (C = m.default)))
  return P
}
