import Photo from './Photo'
import { anchor } from '../lib/scroll'
import { waHref } from '../data/site'

/**
 * Aaina means "mirror". The wordmark is split around a tall arch, like a mirror
 * standing between the two halves of the name. On phones the halves rejoin
 * beneath the arch and read as one word.
 */
export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <h1 id="hero-title" className="sr-only">Aaina Furniture, a furniture showroom</h1>

      <div className="hero__lead" data-hero-in>
        <p>
          A furniture showroom for sofas, beds, dining tables, chairs, wardrobes and cupboards.
        </p>
        <div className="hero__actions">
          <a className="btn" href="#sofas" onClick={anchor}>See the collections</a>
          <a className="btn btn--line" href={waHref()} target={waHref().startsWith('http') ? '_blank' : undefined} rel="noopener">
            Message on WhatsApp
          </a>
        </div>
      </div>

      <p className="hero__aside" data-hero-in>
        Aaina means mirror.
      </p>

      <div className="hero__stage" aria-hidden="true">
        <span className="t t--a"><span>Aa</span></span>
        <div className="arch">
          <div className="arch__clip">
            <Photo slot="hero-main" ratio="2 / 3" eager sizes="(min-width: 900px) 30vw, 80vw" tone="clay" />
          </div>
        </div>
        <span className="t t--b"><span>ina</span></span>
      </div>
    </section>
  )
}
