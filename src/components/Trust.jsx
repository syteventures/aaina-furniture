import { site } from '../data/site'

/** Only renders when real customer words are added to site.reviews. */
export default function Trust() {
  if (!site.reviews.length) return null
  const [lead, ...rest] = site.reviews
  return (
    <section className="trust" aria-labelledby="trust-title">
      <div className="wrap trust__grid">
        <h2 id="trust-title" className="sr-only">What customers say</h2>
        <figure className="trust__lead" data-rise>
          <blockquote>{lead.quote}</blockquote>
          <figcaption>{lead.name}</figcaption>
        </figure>
        <div className="trust__rest">
          {rest.map((r) => (
            <figure key={r.name + r.quote}>
              <blockquote>{r.quote}</blockquote>
              <figcaption>{r.name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
