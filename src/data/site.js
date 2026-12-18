/**
 * ONE PLACE FOR EVERY REAL FACT.
 * Fill these in and the whole site updates (buttons, Visit page, footer).
 * Anything left empty shows a clearly marked [ADD: ...] note, never an invented fact.
 */
export const site = {
  name: 'Aaina Furniture',
  short: 'Aaina',
  url: 'https://aaina-furniture.vercel.app', // change once the real domain is live

  // Phone shown on the page, e.g. '+91 98765 43210'
  phone: '+91 98504 06910',
  // Digits only, country code first, e.g. '919876543210'. Powers every WhatsApp button.
  whatsapp: '918149891295',
  whatsappShown: '+91 81498 91295',
  // Address lines, e.g. ['Shop 4, Example Road', 'City 411001']
  address: ['Sr No. 16/1B, Sherya Height', 'Opposite Sai Series, Kondhwa', 'Pune, Maharashtra 411048'],
  // Google Maps: "Share > Embed a map" gives an iframe src. Paste only the src URL.
  mapsEmbed: 'https://www.google.com/maps?q=AAINA+FURNITURE,+Sherya+Height,+Kondhwa,+Pune+411048&output=embed',
  // Google Maps share link (opens directions)
  mapsLink: 'https://share.google/RMLvz4hrgdwtiP6cP',
  // Opening hours rows, e.g. [{ day: 'Monday to Saturday', time: '10:00 am to 9:00 pm' }]
  hours: [
    { day: 'Monday to Saturday', time: '10:00 am to 10:00 pm' },
    { day: 'Sunday', time: '10:30 am to 10:00 pm' },
  ],
  social: { instagram: '', facebook: '' },
  // Add ONLY genuine customer words, e.g. [{ quote: '...', name: 'Name, Area' }]. Shown on the About page.
  reviews: [],
}

export const hasPhone = () => site.phone.trim() !== ''
export const hasWhatsApp = () => site.whatsapp.replace(/\D/g, '') !== ''
export const telHref = () => (hasPhone() ? `tel:${site.phone.replace(/[^\d+]/g, '')}` : '/visit')

/** Every WhatsApp button. Until the number is added they lead to the Visit page instead. */
export const waHref = (text = 'Hello Aaina Furniture, I would like to know more about your furniture.') =>
  hasWhatsApp() ? `https://wa.me/${site.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(text)}` : '/visit'

/** piece: the portrait photo shown in the arched mirror on the collection page and the Collections page. */
export const categories = [
  {
    id: 'sofas', piece: 'gallery-6', name: 'Sofas', one: 'sofa', cover: 'gallery-6', pair: ['sofas-main', 'sofas-detail'],
    line: 'Come and sit on them. A sofa is the one piece you should never choose from a photograph.',
  },
  {
    id: 'beds', piece: 'room-bedroom', name: 'Beds', one: 'bed', cover: 'gallery-1', pair: ['room-bedroom', 'gallery-3'],
    line: 'Upholstered frames and storage beds, shown with their headboards so you can see how a room comes together.',
  },
  {
    id: 'dining', piece: 'dining-main', name: 'Dining tables', one: 'dining table', cover: 'dining-main', pair: ['dining-main', 'dining-detail'],
    line: 'Tables for family meals and for the days the whole family turns up.',
  },
  {
    id: 'chairs', piece: 'chairs-1', name: 'Chairs', one: 'chair', cover: 'chairs-1', pair: ['chairs-3', 'chairs-1'],
    line: 'Wingbacks, recliners and everything that earns a corner.',
  },
  {
    id: 'wardrobes', piece: 'wardrobes-main', name: 'Wardrobes', one: 'wardrobe', cover: 'gallery-7', pair: ['wardrobes-main', 'gallery-7'],
    line: 'Doors, drawers and hanging space. Bring your measurements and we will talk through the options.',
  },
  {
    id: 'cupboards', piece: 'cupboards-detail', name: 'Cupboards', one: 'cupboard', cover: 'cupboards-detail', pair: ['cupboards-detail', 'cupboards-wide'],
    line: 'Display cabinets and shelving for the living room, the kitchen and the corners in between.',
  },
]

export const category = (id) => categories.find((c) => c.id === id)
