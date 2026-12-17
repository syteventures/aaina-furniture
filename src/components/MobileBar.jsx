import { hasPhone, telHref, waHref } from '../data/site'

/** Thumb-reach contact bar, phones only. */
export default function MobileBar() {
  const wa = waHref()
  return (
    <div className="mbar" role="region" aria-label="Contact">
      {hasPhone() && <a className="mbar__a" href={telHref()}>Call</a>}
      <a className="mbar__a mbar__a--wa" href={wa} target={wa.startsWith('http') ? '_blank' : undefined} rel="noopener">WhatsApp</a>
    </div>
  )
}
