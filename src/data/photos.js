/**
 * Every photograph on the site: what it shows, which collection it belongs to and its
 * original size (used for uncropped layouts). Files live in src/images as <slot>-480/800/1600.webp.
 * To add one: put <slot>.jpg in photos-original/, run `npm run images`, then add a line here.
 */
const p = (slot, cat, w, h, alt) => ({ slot, cat, w, h, ar: w / h, alt })

export const photos = [
  p('sofas-main', 'sofas', 1200, 1500, 'Teal tufted velvet sofa set with a matching ottoman table'),
  p('gallery-6', 'sofas', 845, 1127, 'Emerald green tufted velvet sofa'),
  p('sofas-detail', 'sofas', 757, 757, 'Pink channel-tufted three-seat sofa'),
  p('room-living', 'sofas', 1440, 900, 'Red velvet L-shaped sofa in a living room'),
  p('contact-wide', 'sofas', 1080, 463, 'Teal and beige velvet sofas with scatter cushions'),
  p('gallery-2', 'sofas', 721, 721, 'Carved wooden sofa set with cream cushions'),
  p('gallery-9', 'sofas', 1152, 720, 'Wooden sofa cum bed with patterned cushions'),
  p('sofa-corner-beige', 'sofas', 1080, 610, 'Beige corner sofa with nesting marble tables on the showroom floor'),
  p('sofa-corner-tan', 'sofas', 1080, 813, 'Tan suede corner sofa with adjustable headrests'),
  p('sofa-chesterfield-cream', 'sofas', 1280, 622, 'Cream button-tufted chesterfield sofa in a living room'),
  p('sofa-corner-leather', 'sofas', 1080, 810, 'Dark brown leather corner sofa'),
  p('sofa-wooden-set', 'sofas', 800, 800, 'Solid wood sofa set with grey cushions and a matching coffee table'),
  p('sofa-recliner-set', 'sofas', 1080, 488, 'Blue fabric recliner set: three-seat sofa and two armchairs'),
  p('sofa-sectional-grey', 'sofas', 1280, 597, 'Charcoal sectional sofa with two ottomans'),

  p('gallery-1', 'beds', 960, 1200, 'Upholstered bed frame with a tufted headboard'),
  p('room-bedroom', 'beds', 1600, 1000, 'Bedroom with a wooden bed and an upholstered headboard'),
  p('gallery-3', 'beds', 1200, 1600, 'Storage bed with the lift-up base open'),
  p('beds-wide', 'beds', 1200, 675, 'Storage bed in a dark wood finish with a brass inlay strip'),
  p('bed-channel-oak', 'beds', 1540, 1100, 'Walnut-finish storage bed with a cream channel headboard'),
  p('bed-blue-brass', 'beds', 1079, 987, 'Storage bed with a navy and brass panelled headboard'),
  p('bed-panel-wall', 'beds', 1080, 525, 'Cream upholstered wall panel with a diamond pattern'),

  p('dining-main', 'dining', 768, 960, 'Wooden dining set with a marble-look top and blue seats'),
  p('dining-detail', 'dining', 864, 864, 'Dining table with a white top and six high-back wooden chairs'),
  p('room-dining', 'dining', 1152, 720, 'Dining set with a floral upholstered bench and chairs'),
  p('showroom-1', 'dining', 1080, 720, 'Glass-top dining set with teal seats on the showroom floor'),
  p('gallery-4', 'dining', 1152, 720, 'Dining table with a white top and grey upholstered chairs'),
  p('gallery-5', 'dining', 720, 900, 'Glass-top wooden dining table with carved chairs'),
  p('about-1', 'dining', 720, 900, 'Six-seat glass-top dining set with teal seats in the showroom'),
  p('dining-mosaic', 'dining', 720, 1280, 'Dark wood dining table with a mosaic inlay and floral seats'),
  p('dining-glass-four', 'dining', 720, 1280, 'Four-seat glass-top dining set in dark wood'),
  p('dining-teak-glass', 'dining', 1024, 768, 'Teak dining set with a carved glass-top table and patterned seats'),

  p('chairs-1', 'chairs', 900, 1200, 'Blue velvet wingback chair with channel tufting and brass legs'),
  p('chairs-3', 'chairs', 540, 722, 'Tan leather wingback chair with button tufting and nailhead trim'),
  p('chairs-2', 'chairs', 946, 1261, 'Teal fabric recliner armchair'),

  p('wardrobes-main', 'wardrobes', 747, 1120, 'Sliding wardrobe with grey doors and brass arc inlays'),
  p('gallery-7', 'wardrobes', 1563, 1563, 'Sliding wardrobe with blue and cream geometric panels'),
  p('hero-main', 'wardrobes', 853, 1280, 'Sliding wardrobe with blue and marble-look doors'),
  p('wardrobes-detail', 'wardrobes', 1358, 1358, 'Wardrobe with cream and black doors and brass lines'),
  p('gallery-8', 'wardrobes', 1280, 1600, 'Wardrobe with a mirror door and a lit interior'),
  p('wardrobe-arc-walnut', 'wardrobes', 747, 1600, 'Walnut wardrobe with white arched door panels'),
  p('wardrobe-lilac', 'wardrobes', 700, 1500, 'Lilac four-door wardrobe with a mirror and drawers'),
  p('wardrobe-teal-oak', 'wardrobes', 597, 1280, 'Sliding wardrobe in oak with teal and white glass doors'),
  p('wardrobe-mirror-oak', 'wardrobes', 1048, 1850, 'Oak sliding wardrobe with a full mirror door'),
  p('wardrobe-blue-six', 'wardrobes', 747, 1600, 'Six-door wardrobe in powder blue'),
  p('almirah-navy', 'wardrobes', 845, 1280, 'Steel almirah in navy with a centre mirror'),
  p('almirah-brown', 'wardrobes', 1074, 1280, 'Steel almirah in dark brown with a mirror and drawers'),

  p('cupboards-detail', 'cupboards', 1171, 1464, 'Glass-front display cabinet with warm interior lighting'),
  p('cupboards-wide', 'cupboards', 1196, 797, 'White shelving cupboard with lockable compartments'),
  p('tv-unit', 'cupboards', 721, 1600, 'TV unit with oak shelves and white cabinets'),
  p('almirah-shelves', 'cupboards', 1154, 1600, 'Steel cupboard open to white shelves and a locker'),

  p('intro-detail', null, 486, 607, 'Navy velvet panel with brass inlay lines'),
]

export const photo = (slot) => photos.find((x) => x.slot === slot)
export const photosOf = (cat) => photos.filter((x) => x.cat === cat)
