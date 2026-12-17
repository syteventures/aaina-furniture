import Photo from './Photo'
import { categories, waHref } from '../data/site'

const cat = (id) => categories.find((c) => c.id === id)

function Ask({ name }) {
  const href = waHref(`Hello Aaina Furniture, I am interested in ${name.toLowerCase()}. Could you share more details?`)
  return (
    <a className="textlink" href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener">
      Ask about {name.toLowerCase()}
    </a>
  )
}

/* Each category has its own composition so the page never settles into a rhythm. */

function Sofas() {
  const c = cat('sofas')
  return (
    <section id="sofas" className="coll coll--sofas">
      <div className="wrap coll__grid">
        <Photo slot="sofas-main" className="c-main" reveal parallax sizes="(min-width: 900px) 55vw, 100vw" />
        <Photo slot="sofas-detail" className="c-detail" reveal sizes="(min-width: 900px) 22vw, 44vw" />
        <div className="c-text" data-rise>
          <h2>{c.name}</h2>
          <p>{c.line}</p>
          <Ask name={c.name} />
        </div>
      </div>
    </section>
  )
}

function Beds() {
  const c = cat('beds')
  return (
    <section id="beds" className="coll coll--beds">
      <div className="wrap coll__head" data-rise>
        <h2>{c.name}</h2>
        <div>
          <p>{c.line}</p>
          <Ask name={c.name} />
        </div>
      </div>
      <Photo slot="beds-wide" className="c-full" ratioMobile="4 / 3" reveal parallax sizes="100vw" />
    </section>
  )
}

function Dining() {
  const c = cat('dining')
  return (
    <section id="dining" className="coll coll--dining">
      <div className="coll__split">
        <div className="c-text" data-rise>
          <h2>{c.name}</h2>
          <p>{c.line}</p>
          <Ask name={c.name} />
          <Photo slot="dining-detail" className="c-detail" reveal sizes="(min-width: 900px) 18vw, 40vw" />
        </div>
        <Photo slot="dining-main" className="c-main" reveal parallax sizes="(min-width: 900px) 50vw, 100vw" />
      </div>
    </section>
  )
}

function Chairs() {
  const c = cat('chairs')
  return (
    <section id="chairs" className="coll coll--chairs">
      <div className="wrap coll__head coll__head--center" data-rise>
        <h2>{c.name}</h2>
        <div>
          <p>{c.line}</p>
          <Ask name={c.name} />
        </div>
      </div>
      <div className="chairs__row">
        <Photo slot="chairs-1" reveal sizes="(min-width: 900px) 28vw, 64vw" />
        <Photo slot="chairs-2" reveal sizes="(min-width: 900px) 28vw, 64vw" />
        <Photo slot="chairs-3" reveal sizes="(min-width: 900px) 28vw, 64vw" />
      </div>
    </section>
  )
}

function Wardrobes() {
  const c = cat('wardrobes')
  return (
    <section id="wardrobes" className="coll coll--wardrobes">
      <div className="wrap coll__arch">
        <div className="c-text" data-rise>
          <h2>{c.name}</h2>
        </div>
        <div className="c-arch">
          <Photo slot="wardrobes-main" reveal parallax sizes="(min-width: 900px) 30vw, 76vw" />
        </div>
        <div className="c-side" data-rise>
          <p>{c.line}</p>
          <Ask name={c.name} />
        </div>
        <Photo slot="wardrobes-detail" className="c-detail" reveal sizes="(min-width: 900px) 22vw, 40vw" />
      </div>
    </section>
  )
}

function Cupboards() {
  const c = cat('cupboards')
  return (
    <section id="cupboards" className="coll coll--cupboards">
      <div className="wrap">
        <div className="cup__images">
          <Photo slot="cupboards-wide" className="cup__wide" reveal sizes="(min-width: 900px) 58vw, 100vw" />
          <Photo slot="cupboards-detail" className="cup__tall" reveal parallax sizes="(min-width: 900px) 28vw, 60vw" />
        </div>
        <div className="cup__text" data-rise>
          <h2>{c.name}</h2>
          <div>
            <p>{c.line}</p>
            <Ask name={c.name} />
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Collections() {
  return (
    <>
      <Sofas />
      <Beds />
      <Dining />
      <Chairs />
      <Wardrobes />
      <Cupboards />
    </>
  )
}
