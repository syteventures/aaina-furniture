/**
 * The opening of every inner page, on the dark ground: a short line on top, the title in capitals, one plain sentence, then (optionally) one photo.
 */
export default function PageHead({ kicker, title, children, aside, crumb }) {
  return (
    <header className="phead dark">
      <div className="phead__in wrap">
        {crumb && <nav className="crumb rise" aria-label="Breadcrumb">{crumb}</nav>}
        {kicker && <p className="kicker rise">{kicker}</p>}
        <h1 className="phead__t rise rise--2">{title}</h1>
        <div className="phead__lead rise rise--2">{children}</div>
        {aside && <div className="phead__aside rise rise--3">{aside}</div>}
      </div>
    </header>
  )
}
