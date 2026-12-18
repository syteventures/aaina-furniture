import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource/instrument-serif/latin-400.css'
import '@fontsource-variable/newsreader/opsz.css'
import '@fontsource-variable/newsreader/opsz-italic.css'
import '@fontsource-variable/hanken-grotesk'
import './styles.css'
import App from './App.jsx'
import { match } from './routes'
import { norm } from './lib/router'

const root = document.getElementById('root')
const path = norm(location.pathname)
const app = <StrictMode><App path={path} /></StrictMode>

// Load this page's code first, then take over the pre-rendered HTML (or render fresh in dev).
match(path).page.preload().then(() => {
  if (root.dataset.path === path && root.firstElementChild) hydrateRoot(root, app)
  else createRoot(root).render(app)
})
