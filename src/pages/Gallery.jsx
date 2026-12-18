import { useState } from 'react'
import PageHead from '../components/PageHead'
import Plates from '../components/Plates'
import { categories } from '../data/site'
import { photos } from '../data/photos'

export default function Gallery() {
  const [cat, setCat] = useState('all')
  const list = photos.filter((p) => p.cat && (cat === 'all' || p.cat === cat)).map((p) => p.slot)
  const tabs = [['all', 'Everything'], ...categories.map((c) => [c.id, c.name])]

  return (
    <>
      <PageHead kicker="From the showroom floor" title="The gallery">
        <p>Every photo from the showroom. Open one to see it larger or to ask about it on WhatsApp.</p>
      </PageHead>
      <section className="gallery dark" aria-label="Photos">
        <div className="wrap sec sec--top">
        <div className="chips" role="group" aria-label="Show">
          {tabs.map(([id, name]) => (
            <button key={id} type="button" className="chip" aria-pressed={cat === id} onClick={() => setCat(id)}>{name}</button>
          ))}
        </div>
        <Plates key={cat} slots={list} first={6} />
        </div>
      </section>
    </>
  )
}
