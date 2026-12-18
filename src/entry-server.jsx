import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import { match, paths } from './routes'

export { paths }
export { site } from './data/site'

export async function render(path) {
  const route = match(path)
  await route.page.preload()
  const html = renderToString(<StrictMode><App path={path} /></StrictMode>)
  return { html, title: route.title, description: route.description }
}
