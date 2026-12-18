import Hero from '../components/Hero'
import Wheel from '../components/Wheel'
import Plates from '../components/Plates'
import { Link } from '../lib/router'
import { words } from '../lib/words'

const floor = ['sofas-main', 'gallery-7', 'chairs-3', 'dining-detail', 'gallery-1', 'wardrobes-main', 'gallery-9', 'gallery-5', 'sofas-detail', 'beds-wide', 'chairs-2', 'cupboards-wide']

export default function Home() {
  return (
    <>
      <Hero />

      <section className="essay wrap" aria-labelledby="say-title">
        <h2 id="say-title" className="kicker" data-rise>About Aaina</h2>
        <p className="essay__t" data-words>{words('A showroom and wholesale dealer, where every piece is here to be seen, sat on and opened in person.')}</p>
        <p data-rise><Link className="way" to="/about">How a visit works</Link></p>
      </section>

      <Wheel />

      <section className="sec wrap" aria-labelledby="floor-title">
        <div className="bar">
          <h2 id="floor-title" className="bar__t" data-rise>From the showroom floor</h2>
          <p className="bar__note">Open any photo to see it larger or to ask about it.</p>
        </div>
        <Plates slots={floor} />
        <p className="more"><Link className="way" to="/gallery">See every photo</Link></p>
      </section>
    </>
  )
}
