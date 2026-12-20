import Act from './Act'
import { Link } from '../lib/router'
import { pages } from './Nav'
import { Mark } from './Logo'
import Roll from './Roll'
import SyteCredit from './SyteCredit'
import { site, categories, hasPhone, hasWhatsApp, telHref, waHref } from '../data/site'

export default function Footer() {
  return (
    <footer className="footer dark">
      <div className="wrap footer__grid">
        <div className="footer__brand"><Mark className="footer__logo" /><p>A furniture showroom and wholesale dealer.</p></div>
        <nav className="footer__col footer__pages" aria-label="Pages">
          <h2>Pages</h2>
          <ul>{[['Home', '/'], ...pages].map(([l, to]) => <li key={to}><Link to={to}><Roll>{l}</Roll></Link></li>)}</ul>
        </nav>
        <nav className="footer__col footer__colls" aria-label="Collections">
          <h2>Collections</h2>
          <ul>{categories.map((c) => <li key={c.id}><Link to={`/collections/${c.id}`}><Roll>{c.name}</Roll></Link></li>)}</ul>
        </nav>
        <div className="footer__col footer__contact">
          <h2>Contact</h2>
          <ul>
            {hasWhatsApp() && <li><Act href={waHref()}>WhatsApp</Act></li>}
            {hasPhone() && <li><a href={telHref()}>{site.phone}</a></li>}
            {site.address.map((l) => <li key={l}>{l}</li>)}
            {site.social.instagram && <li><a href={site.social.instagram} target="_blank" rel="noopener">Instagram</a></li>}
            {site.social.facebook && <li><a href={site.social.facebook} target="_blank" rel="noopener">Facebook</a></li>}
            <li><Link to="/visit">Opening hours and directions</Link></li>
          </ul>
        </div>
        <div className="footer__base"><p>&copy; {new Date().getFullYear()} {site.name}</p><SyteCredit site="aaina" /></div>
      </div>
    </footer>
  )
}
