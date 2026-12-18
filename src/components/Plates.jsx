import Photo from './Photo'
import { photo } from '../data/photos'
import { category } from '../data/site'

/**
 * An index of photos, as in a magazine's contents pages: each photo keeps its own shape,
 * sits on a shared baseline and has a short caption under it (collection, then what it
 * shows). Small photos on a lot of paper read as chosen, not dumped.
 * first: how many lead photos load at once (above the fold), without the reveal.
 */
export default function Plates({ slots, first = 0, className = '' }) {
  return (
    <ul className={`plates ${className}`} data-skew>
      {slots.map((s, i) => {
        const p = photo(s)
        return (
          <li key={s} className={`plate${p.ar > 1.15 ? ' plate--wide' : p.ar < 0.9 ? ' plate--tall' : ''}`} data-drift={i % 2 ? 0.14 : undefined}>
            <div className="plate__box">
              <Photo tilt slot={s} reveal={i >= first} eager={i < first} sizes="(min-width: 1024px) 18vw, 44vw" />
            </div>
            <p className="plate__cap">
              <span className="plate__cat">{p.cat ? category(p.cat).name : 'Detail'}</span>
              <span className="plate__t">{p.alt}</span>
            </p>
          </li>
        )
      })}
    </ul>
  )
}
