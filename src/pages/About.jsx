import PageHead from '../components/PageHead'
import Photo from '../components/Photo'
import Act from '../components/Act'
import { site, waHref } from '../data/site'

const visit = [
  ['Visit or message', 'Walk into the showroom, or send us a message on WhatsApp first.'],
  ['Tell us the room', 'What you are furnishing, how much space you have and what you have in mind.'],
  ['See it in person', 'Look at the pieces, sit on them, open the doors and ask us anything.'],
]

export default function About() {
  return (
    <>
      <PageHead kicker="Aaina means mirror" title="About Aaina" aside={<Photo slot="showroom-1" ratio={3 / 2} eager open={false} sizes="(min-width: 1024px) 44vw, 92vw" />}>
        <p>Aaina Furniture is a showroom and wholesale dealer for wooden and steel furniture in Kondhwa, Pune. Sofas, beds, dining tables, chairs, wardrobes and cupboards stand on the floor, so you can see them properly before you decide. We also do modular kitchens.</p>
        <p className="phead__note">The name means mirror. A good room reflects the people who live in it.</p>
      </PageHead>

      <section className="sec" aria-labelledby="how-title">
        <div className="wrap">
          <div className="bar"><h2 id="how-title" className="bar__t" data-rise>How a visit works</h2></div>
          <ul className="steps">
            {visit.map(([t, d]) => (
              <li key={t} data-rise><h3>{t}</h3><p>{d}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec" aria-labelledby="bulk-title">
        <div className="wrap split">
          <Photo slot="gallery-4" ratio={3 / 2} className="split__photo" reveal sizes="(min-width: 1024px) 44vw, 92vw" />
          <div className="split__text" data-rise>
            <h2 id="bulk-title">Buying in quantity</h2>
            <p>Aaina is also a wholesale dealer. If you are furnishing more than one room or buying for a business, message us with what you need and how many.</p>
            <Act className="way" href={waHref('Hello Aaina Furniture, I would like to ask about buying furniture in quantity.')}>Ask about wholesale</Act>
          </div>
        </div>
      </section>

      {site.reviews.length > 0 && (
        <section className="sec" aria-labelledby="say-title">
          <div className="wrap">
            <div className="bar"><h2 id="say-title" className="bar__t">What customers say</h2></div>
            <ul className="trio">
              {site.reviews.map((r) => (
                <li key={r.name + r.quote}><blockquote>{r.quote}</blockquote><p>{r.name}</p></li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  )
}
