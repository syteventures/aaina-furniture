import Photo from './Photo'

const sentence =
  'Aaina means mirror. A good room reflects the people who live in it, and the furniture is where that starts.'

export default function Intro() {
  return (
    <section className="intro" aria-labelledby="intro-text">
      <div className="wrap intro__grid">
        <p id="intro-text" className="intro__text" data-words>
          {sentence.split(' ').map((w, i) => (
            <span key={i} className="w">{w} </span>
          ))}
        </p>

        <div className="intro__side">
          <p className="intro__note" data-rise>
            Aaina is a furniture showroom. The pieces are here to be seen, sat on and opened, in person.
          </p>
          <p className="intro__script" lang="hi" aria-hidden="true">आईना</p>
        </div>

        <Photo
          slot="intro-detail"
          className="intro__photo"
          reveal
          parallax
          sizes="(min-width: 900px) 24vw, 56vw"
        />
      </div>
    </section>
  )
}
