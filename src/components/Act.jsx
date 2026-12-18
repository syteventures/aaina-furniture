import { Link } from '../lib/router'

/** A button-link that goes inside the site (router) or out (WhatsApp, phone, maps) as needed. */
export default function Act({ href, children, ...p }) {
  if (href.startsWith('/')) return <Link to={href} {...p}>{children}</Link>
  const web = href.startsWith('http')
  return <a href={href} target={web ? '_blank' : undefined} rel={web ? 'noopener' : undefined} {...p}>{children}</a>
}

export const Arrow = () => (
  <svg className="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
)
