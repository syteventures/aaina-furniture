import Photo from './Photo'

const steps = [
  ['Visit or message', 'Walk into the showroom, or send us a message on WhatsApp.'],
  ['Tell us the room', 'What you are furnishing, how much space you have and what you have in mind.'],
  ['See it in person', 'Look at the pieces, sit on them, open the doors and ask us anything.'],
]

export default function About() {
  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <div className="wrap about__grid">
        <div className="about__lead" data-rise>
          <h2 id="about-title">A showroom, not a catalogue.</h2>
          <p>
            Aaina Furniture is a furniture showroom and wholesale dealer. We would rather you see the
            furniture properly than choose from a screen.
          </p>
        </div>

        <Photo slot="about-1" className="about__photo" reveal parallax sizes="(min-width: 900px) 30vw, 70vw" />

        <div className="about__steps">
          <h3 className="about__sub">How a visit works</h3>
          <ol>
            {steps.map(([t, d]) => (
              <li key={t}>
                <span className="step__t">{t}</span>
                <span className="step__d">{d}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
