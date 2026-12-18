/** A label that rolls up to a copy of itself on hover (the copy is CSS, hidden from screen readers). */
export default function Roll({ children }) {
  return <span className="roll" data-t={children}><span>{children}</span></span>
}
