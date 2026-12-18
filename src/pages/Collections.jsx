import PageHead from '../components/PageHead'
import Cards from '../components/Cards'

export default function Collections() {
  return (
    <>
      <PageHead kicker="Aaina Furniture" title="The collections">
        <p>Sofas, beds, dining tables, chairs, wardrobes and cupboards. All of it is on the showroom floor, so you can see it before you decide.</p>
      </PageHead>
      <section className="wrap sec sec--top" aria-label="Collections">
        <Cards eager />
      </section>
    </>
  )
}
