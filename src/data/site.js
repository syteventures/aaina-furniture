/**
 * ONE PLACE FOR EVERY REAL FACT.
 * Fill these in and the whole site updates (buttons, showroom section, footer).
 * Anything left empty shows a clearly marked [ADD: ...] note, never an invented fact.
 */
export const site = {
  name: 'Aaina Furniture',
  short: 'Aaina',

  // Phone shown on the page, e.g. '+91 98765 43210'
  phone: '',
  // Digits only, country code first, e.g. '919876543210'. Powers every WhatsApp button.
  whatsapp: '',

  // Address lines, e.g. ['Shop 4, Example Road', 'City 411001']
  address: [],
  // Google Maps: "Share > Embed a map" gives an iframe src. Paste only the src URL.
  mapsEmbed: '',
  // Google Maps share link (opens directions)
  mapsLink: '',

  // Opening hours rows, e.g. [{ day: 'Monday to Saturday', time: '10:00 am to 9:00 pm' }]
  hours: [],

  social: { instagram: '', facebook: '' },

  // Add ONLY genuine customer words, e.g. [{ quote: '...', name: 'Name, Area' }].
  // While this is empty, the reviews section is not shown at all.
  reviews: [],

  // Shows the small file name on empty photo slots. Switch off before launch.
  showSlotLabels: true,
}

export const hasPhone = () => site.phone.trim() !== ''
export const hasWhatsApp = () => site.whatsapp.replace(/\D/g, '') !== ''

export const telHref = () =>
  hasPhone() ? `tel:${site.phone.replace(/[^\d+]/g, '')}` : '#visit'

export const waHref = (text = 'Hello Aaina Furniture, I would like to know more about your furniture.') =>
  hasWhatsApp()
    ? `https://wa.me/${site.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`
    : '#visit'

export const mapsHref = () => site.mapsLink || '#visit'

export const categories = [
  {
    id: 'sofas',
    name: 'Sofas',
    line: 'Come and sit on them. A sofa is the one piece you should never choose from a photograph.',
  },
  {
    id: 'beds',
    name: 'Beds',
    line: 'Beds and bedroom pieces, shown together so you can see how a room comes together.',
  },
  {
    id: 'dining',
    name: 'Dining tables',
    line: 'Tables for family meals and for the days the whole family turns up.',
  },
  {
    id: 'chairs',
    name: 'Chairs',
    line: 'Dining chairs, accent chairs and everything that earns a corner.',
  },
  {
    id: 'wardrobes',
    name: 'Wardrobes',
    line: 'Doors, drawers and hanging space. Bring your measurements and we will talk through the options.',
  },
  {
    id: 'cupboards',
    name: 'Cupboards',
    line: 'Storage for the living room, the kitchen and the corners in between.',
  },
]
