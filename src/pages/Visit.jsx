import PageHead from '../components/PageHead'
import Photo from '../components/Photo'
import Act from '../components/Act'
import Add from '../components/Add'
import { site, hasPhone, hasWhatsApp, telHref, waHref } from '../data/site'

const tips = [
  'Measure the room and the wall where the piece will go.',
  'Take a photo of the space on your phone.',
  'Seen something on this site? Open the photo and send it to us on WhatsApp, so we know what you are coming to see.',
]

export default function Visit() {
  return (
    <>
      <PageHead kicker="Aaina Furniture" title="Visit the showroom" aside={<Photo slot="contact-wide" eager open={false} sizes="(min-width: 1024px) 44vw, 92vw" />}>
        <p>See the furniture in person: sit on it, open the doors and measure it. Message us first if you are coming for something in particular.</p>
        <p className="cover__ways">
          <Act className="way" href={waHref()}>WhatsApp us</Act>
          {hasPhone() && <><span aria-hidden="true">|</span><a className="way" href={telHref()}>Call {site.phone}</a></>}
          {site.mapsLink && <><span aria-hidden="true">|</span><a className="way" href={site.mapsLink} target="_blank" rel="noopener">Get directions</a></>}
        </p>
      </PageHead>

      <section className="sec sec--top" aria-label="Showroom details">
        <div className="wrap facts">
          <div className="fact">
            <h2>Address</h2>
            {site.address.length ? <p>{site.address.map((l) => <span key={l}>{l}<br /></span>)}</p> : <p><Add>showroom address</Add></p>}
          </div>
          <div className="fact">
            <h2>Opening hours</h2>
            {site.hours.length ? (
              <ul className="hours">{site.hours.map((h) => <li key={h.day}><span>{h.day}</span><span>{h.time}</span></li>)}</ul>
            ) : <p><Add>opening hours</Add></p>}
          </div>
          <div className="fact">
            <h2>Phone and WhatsApp</h2>
            {hasPhone() || hasWhatsApp() ? (
              <p>
                {hasPhone() && <a href={telHref()}>{site.phone}</a>}
                {hasPhone() && hasWhatsApp() && <br />}
                {hasWhatsApp() && <a href={waHref()} target="_blank" rel="noopener">WhatsApp {site.whatsappShown}</a>}
              </p>
            ) : <p><Add>phone and WhatsApp number</Add></p>}
          </div>
          <div className="fact">
            <h2>Paying</h2>
            <p>All credit cards accepted.<br />0% interest EMI through Bajaj Finserv.</p>
          </div>
        </div>
        {site.mapsEmbed && (
          <div className="wrap map">
            <iframe title="Map to the Aaina Furniture showroom" src={site.mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          </div>
        )}
      </section>

      <section className="sec" aria-labelledby="tips-title">
        <div className="wrap">
          <div className="bar"><h2 id="tips-title" className="bar__t" data-rise>Before you come</h2></div>
          <ul className="tips">{tips.map((t) => <li key={t} data-rise><p>{t}</p></li>)}</ul>
        </div>
      </section>
    </>
  )
}
