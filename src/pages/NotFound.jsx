import PageHead from '../components/PageHead'
import Cards from '../components/Cards'
import { Link } from '../lib/router'

export default function NotFound() {
  return (
    <>
      <PageHead kicker="Page not found" title="Not found">
        <p>This page has moved or never existed. The collections are below, or go back to the <Link to="/">home page</Link>.</p>
      </PageHead>
      <section className="wrap sec sec--top" aria-label="Collections"><Cards eager /></section>
    </>
  )
}
