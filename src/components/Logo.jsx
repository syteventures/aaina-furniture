import { Link } from '../lib/router'

/** The Aaina mark: an arched mirror on a floor line, a carved serif A and a copper glint. Files in /brand. */
export function Mark({ className = 'logo__mark' }) {
  return (
    <svg className={className} viewBox="-1 2 42 50" aria-hidden="true">
      <path d="M3 50V20a17 17 0 0 1 34 0v30" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M0 50.2h40" stroke="currentColor" strokeWidth="1.2" />
      <path d="M20 7.5 10.6 50" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <path d="M19.1 7.5h2.2L31.4 50h-5.1z" fill="currentColor" />
      <path d="M13.8 36.2h10.6" stroke="currentColor" strokeWidth="1.3" />
      <path className="logo__glint" d="M7.2 22.5 10.8 16.6M7.6 28.4 13.4 19" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}

export default function Logo() {
  return (
    <Link className="logo" to="/">
      <Mark />
      <span className="logo__text">
        <span className="logo__name">Aaina</span>{" "}
        <span className="logo__sub">Furniture</span>
        <span className="sr-only">, home</span>
      </span>
    </Link>
  )
}
