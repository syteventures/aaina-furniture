import { page } from './lib/page'
import { categories, category, site } from './data/site'

const Home = page(() => import('./pages/Home.jsx'))
const Collections = page(() => import('./pages/Collections.jsx'))
const Category = page(() => import('./pages/Category.jsx'))
const Gallery = page(() => import('./pages/Gallery.jsx'))
const About = page(() => import('./pages/About.jsx'))
const Visit = page(() => import('./pages/Visit.jsx'))
const NotFound = page(() => import('./pages/NotFound.jsx'))

const t = (s) => `${s} | ${site.name}`

/** Every page and its title and description. Adding a page: add it here and to `paths`. */
export function match(path) {
  switch (path) {
    case '/':
      return { page: Home, title: `${site.name} | Furniture showroom and wholesale dealer`, description: 'Aaina Furniture is a furniture showroom and wholesale dealer. See sofas, beds, dining tables, chairs, wardrobes and cupboards in person, or message us on WhatsApp.' }
    case '/collections':
      return { page: Collections, title: t('Collections'), description: 'Sofas, beds, dining tables, chairs, wardrobes and cupboards at the Aaina Furniture showroom.' }
    case '/gallery':
      return { page: Gallery, title: t('Gallery'), description: 'Photos from the Aaina Furniture showroom floor, sorted by collection.' }
    case '/about':
      return { page: About, title: t('About'), description: 'Aaina Furniture is a furniture showroom and wholesale dealer. How a visit works, and buying in quantity.' }
    case '/visit':
      return { page: Visit, title: t('Visit the showroom'), description: 'Address, opening hours, phone and WhatsApp for the Aaina Furniture showroom.' }
  }
  const id = path.match(/^\/collections\/([a-z]+)$/)?.[1]
  const c = id && category(id)
  if (c) return { page: Category, params: { id }, title: t(c.name), description: `${c.name} at Aaina Furniture. ${c.line}` }
  return { page: NotFound, title: t('Page not found'), description: 'This page does not exist.', status: 404 }
}

export const paths = ['/', '/collections', ...categories.map((c) => `/collections/${c.id}`), '/gallery', '/about', '/visit']
