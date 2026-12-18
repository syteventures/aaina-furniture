import PageHead from '../components/PageHead'
import Plates from '../components/Plates'
import Act from '../components/Act'
import { Link } from '../lib/router'
import { categories, category, waHref } from '../data/site'
import { photosOf } from '../data/photos'

export default function Category({ params }) {
  const c = category(params.id)
  const next = categories[(categories.indexOf(c) + 1) % categories.length]
  const all = photosOf(c.id).map((p) => p.slot)
  const lower = c.name.toLowerCase()

  return (
    <>
      <PageHead
        crumb={<><Link to="/collections">Collections</Link> <span aria-hidden="true">/</span> <span aria-current="page">{c.name}</span></>}
        kicker={`Collection, ${all.length} photos`}
        title={c.name}
      >
        <p>{c.line}</p>
        <p className="cover__ways">
          <Act className="way" href={waHref(`Hello Aaina Furniture, I would like to know more about your ${lower}.`)}>Ask about {lower} on WhatsApp</Act>
          <span aria-hidden="true">|</span>
          <Act className="way" href="/visit">Visit the showroom</Act>
        </p>
      </PageHead>

      <section className="wrap sec sec--top" aria-label={`${c.name}: every photo`}>
        <Plates slots={all} first={4} />
      </section>

      <nav className="next wrap" aria-label="Next collection">
        <Link className="next__link" to={`/collections/${next.id}`}>
          <span className="kicker">Next collection</span>
          <span className="next__name">{next.name}</span>
        </Link>
      </nav>
    </>
  )
}
