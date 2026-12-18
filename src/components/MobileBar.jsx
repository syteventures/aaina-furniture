import Act from './Act'
import { hasPhone, telHref, waHref } from '../data/site'

/** Thumb-reach contact bar, phones only. */
export default function MobileBar() {
  return (
    <div className="mbar" role="region" aria-label="Contact">
      {hasPhone() && <a className="mbar__a" href={telHref()}>Call</a>}
      <Act className="mbar__a mbar__a--wa" href={waHref()}>WhatsApp</Act>
    </div>
  )
}
