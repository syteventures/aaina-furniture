import Act from './Act'
import Photo from './Photo'
import { site, hasPhone, telHref, waHref } from '../data/site'
import { words } from '../lib/words'

/** The closing invitation on every page except Visit: one showroom photo and the ways in, on the dark ground. */
export default function Cta() {
  return (
    <section className="feature dark" aria-labelledby="cta-title">
      <div className="feature__in wrap">
        <p className="kicker" data-rise>Visit the showroom</p>
        <h2 id="cta-title" className="feature__t" data-words="dark">{words('Come and see it in person. Sit on it, open the doors and measure it.')}</h2>
        <div className="feature__mirror">
          <Photo tilt slot="about-1" ratio={4 / 5} open={false} reveal className="feature__photo" sizes="(min-width: 1024px) 22vw, 60vw" />
        </div>
        <p className="feature__note" data-rise>Message us on WhatsApp before you come, or ask about any piece you have seen here.</p>
        <p className="feature__ways" data-rise>
          <Act className="btn" href={waHref()}>WhatsApp us</Act>
          {hasPhone() && <a className="btn btn--line" href={telHref()}>Call {site.phone}</a>}
          <Act className="btn btn--line" href="/visit">Opening hours and directions</Act>
        </p>
      </div>
    </section>
  )
}
