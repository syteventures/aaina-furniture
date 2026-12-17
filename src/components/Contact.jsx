import Photo from './Photo'
import Logo from './Logo'
import { site, hasPhone, telHref, waHref } from '../data/site'

export default function Contact() {
  const wa = waHref()
  return (
    <>
      <section className="contact" aria-labelledby="contact-title">
        <Photo slot="contact-wide" className="contact__photo" ratioMobile="4 / 3" reveal parallax sizes="100vw" />
        <div className="contact__band">
          <div className="wrap contact__inner">
            <h2 id="contact-title" data-rise>Come and see it in person.</h2>
            <div className="contact__actions">
              <a className="btn btn--ink" href={wa} target={wa.startsWith('http') ? '_blank' : undefined} rel="noopener">WhatsApp us</a>
              {hasPhone() && <a className="btn btn--ink-line" href={telHref()}>Call {site.phone}</a>}
              <a className="btn btn--ink-line" href="#visit">Find the showroom</a>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="wrap footer__inner">
          <Logo onDark />
          <p>&copy; {new Date().getFullYear()} {site.name}</p>
          <ul>
            {site.social.instagram && <li><a href={site.social.instagram} target="_blank" rel="noopener">Instagram</a></li>}
            {site.social.facebook && <li><a href={site.social.facebook} target="_blank" rel="noopener">Facebook</a></li>}
            <li><a href="#top">Back to top</a></li>
          </ul>
        </div>
      </footer>
    </>
  )
}
