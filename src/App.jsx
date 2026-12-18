import { useEffect, useRef } from 'react'
import { Router, usePath } from './lib/router'
import { match } from './routes'
import { useSmooth, useReveal } from './lib/motion'
import Nav from './components/Nav'
import Cta from './components/Cta'
import Footer from './components/Footer'
import MobileBar from './components/MobileBar'
import Lightbox from './components/Lightbox'

function Page({ children }) {
  const ref = useRef(null)
  useReveal(ref)
  return <div ref={ref}>{children}</div>
}

function Shell() {
  const path = usePath()
  const { page: P, params, title } = match(path)
  useSmooth()
  useEffect(() => { document.title = title }, [title])
  return (
    <>
      <Nav />
      <main id="main" tabIndex={-1}>
        <Page key={path}><P params={params} />{path !== '/visit' && <Cta />}</Page>
      </main>
      <Footer />
      <MobileBar />
      <Lightbox />
    </>
  )
}

export default function App({ path }) {
  return <Router path={path}><Shell /></Router>
}
