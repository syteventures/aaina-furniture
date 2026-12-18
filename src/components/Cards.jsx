import Photo from './Photo'
import { Link } from '../lib/router'
import { categories } from '../data/site'
import { photosOf } from '../data/photos'

/** The six collections as story cards: photo, a small line of facts, the name, one sentence. */
export default function Cards({ eager = false }) {
  return (
    <ul className="cards" data-skew>
      {categories.map((c, i) => (
        <li key={c.id} className="card">
          <Link to={`/collections/${c.id}`} className="card__link">
            <Photo tilt slot={c.cover} ratio={4 / 5} open={false} reveal={!eager} eager={eager && i < 3} sizes="(min-width: 1024px) 30vw, 46vw" />
            <span className="card__meta">Collection, {photosOf(c.id).length} photos</span>
            <span className="card__t">{c.name}</span>
            <span className="card__d">{c.line}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
