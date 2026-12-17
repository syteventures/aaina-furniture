import Photo from './Photo'
import Add from './Add'
import { site, hasPhone, hasWhatsApp, telHref, waHref, mapsHref } from '../data/site'

export default function Showroom() {
  const wa = waHref()
  return (
    <section id="visit" className="showroom" aria-labelledby="visit-title">
      <div className="wrap showroom__grid">
        <div className="showroom__head" data-rise>
          <h2 id="visit-title">Visit the showroom</h2>
        </div>

        <Photo slot="showroom-1" className="showroom__photo" reveal parallax sizes="(min-width: 900px) 50vw, 100vw" />

        <dl className="facts">
          <div>
            <dt>Address</dt>
            <dd>
              {site.address.length ? site.address.map((l) => <span key={l}>{l}<br /></span>) : <Add>showroom address</Add>}
            </dd>
          </div>
          <div>
            <dt>Phone and WhatsApp</dt>
            <dd>
              {hasPhone() || hasWhatsApp() ? (
                <>
                  {hasPhone() && <a href={telHref()}>{site.phone}</a>}
                  {hasPhone() && hasWhatsApp() && <br />}
                  {hasWhatsApp() && <a href={wa} target="_blank" rel="noopener">Message on WhatsApp</a>}
                </>
              ) : (
                <Add>phone and WhatsApp number</Add>
              )}
            </dd>
          </div>
          <div>
            <dt>Opening hours</dt>
            <dd>
              {site.hours.length ? (
                <ul className="hours">
                  {site.hours.map((h) => (
                    <li key={h.day}><span>{h.day}</span><span>{h.time}</span></li>
                  ))}
                </ul>
              ) : (
                <Add>opening hours</Add>
              )}
            </dd>
          </div>
        </dl>

        <div className="showroom__map">
          {site.mapsEmbed ? (
            <iframe
              title="Map to the Aaina Furniture showroom"
              src={site.mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          ) : (
            <div className="map-empty">
              <p>The map appears here once the address is added.</p>
            </div>
          )}
          {site.mapsLink && (
            <a className="textlink" href={mapsHref()} target="_blank" rel="noopener">Get directions</a>
          )}
        </div>
      </div>
    </section>
  )
}
