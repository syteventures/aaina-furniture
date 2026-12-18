import Photo from './Photo'
import { Link } from '../lib/router'
import { categories } from '../data/site'

/** Two photos per collection, the six covers first, so each collection comes round twice. */
const RING = [
  ...categories.map((c) => ({ c, s: c.cover })),
  ...categories.map((c) => ({ c, s: c.pair.find((x) => x !== c.cover) || c.pair[0] })),
]

/**
 * The collections on a 3D carousel: twelve photos standing on a circle, seen from a little
 * above, with their reflections on the floor. Scrolling turns it left to right while the
 * section is pinned (lib/motion.js, [data-wheel]); the name below is the photo in front.
 * The first six photos are the links; the second round repeats them for the eye only.
 */
export default function Wheel() {
  const first = RING[0].c
  return (
    <section className="wheel dark" aria-labelledby="wheel-title" data-wheel>
      <div className="wheel__stage">
        <div className="wheel__top wrap">
          <h2 id="wheel-title" className="kicker">The collections</h2>
          <Link className="btn btn--line btn--small" to="/collections">All six collections</Link>
        </div>
        <div className="wheel__spin">
          <div className="wheel__pre">
            <ul className="wheel__ring" style={{ '--n': RING.length }}>
              {RING.map(({ c, s }, i) => (
                <li key={s} className={`wheel__item${i === 0 ? ' is-on' : ''}`} style={{ '--i': i }}
                  data-name={c.name} data-line={c.line} aria-hidden={i >= categories.length || undefined}>
                  <Link to={`/collections/${c.id}`} className="wheel__card" tabIndex={i >= categories.length ? -1 : undefined} aria-label={c.name}>
                    <Photo slot={s} ratio={4 / 5} open={false} sizes="(min-width: 1024px) 22vw, 50vw" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="wheel__plate" aria-hidden="true">
          <span className="wheel__name" data-wheel-name>{first.name}</span>
          <span className="wheel__line" data-wheel-line>{first.line}</span>
        </div>
      </div>
    </section>
  )
}
