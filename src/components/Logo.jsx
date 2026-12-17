import { logoUrl } from '../lib/images'

/** Interim AF monogram in an arch. Drop a real logo.svg / logo.png into src/images to replace it. */
export default function Logo({ onDark = false }) {
  return (
    <a className={`logo${onDark ? ' logo--dark' : ''}`} href="#top" aria-label="Aaina Furniture, back to top">
      {logoUrl ? (
        <img className="logo__img" src={logoUrl} alt="" height="36" />
      ) : (
        <svg className="logo__mark" viewBox="0 0 40 48" aria-hidden="true">
          <path d="M3 46V21a17 17 0 0 1 34 0v25z" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <text x="20" y="38" textAnchor="middle" fontFamily="'Instrument Serif', Georgia, serif" fontSize="19" fill="currentColor">
            AF
          </text>
        </svg>
      )}
      <span className="logo__text">
        <span className="logo__name">Aaina</span>
        <span className="logo__sub">Furniture</span>
      </span>
    </a>
  )
}
