import Photo from './Photo'
import { anchor } from '../lib/scroll'

const rooms = [
  { slot: 'room-living', title: 'The living room', text: 'Sofas, chairs and storage: the pieces a living room is built around.', link: ['sofas', 'See sofas'] },
  { slot: 'room-bedroom', title: 'The bedroom', text: 'A bed and a wardrobe, chosen to sit well together.', link: ['beds', 'See beds'] },
  { slot: 'room-dining', title: 'The dining room', text: 'A table and chairs for ordinary dinners and full houses.', link: ['dining', 'See dining tables'] },
]

/** Three full-screen rooms that slide over each other as you scroll (CSS sticky, no scripts). */
export default function Rooms() {
  return (
    <section id="rooms" className="rooms" aria-labelledby="rooms-title">
      <div className="wrap rooms__head" data-rise>
        <h2 id="rooms-title">Picture it at home</h2>
        <p>Furniture makes sense once it is in a room. Three rooms to start from.</p>
      </div>
      <div className="rooms__stack">
        {rooms.map((r, i) => (
          <article className="room" key={r.slot} style={{ '--i': i }}>
            <Photo slot={r.slot} className="room__photo" ratio="16 / 10" ratioMobile="4 / 3" sizes="100vw" />
            <div className="room__card">
              <h3>{r.title}</h3>
              <p>{r.text}</p>
              <a className="textlink textlink--light" href={`#${r.link[0]}`} onClick={anchor}>{r.link[1]}</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
