/**
 * Every photograph slot on the site.
 * Drop a photo named after the slot key into /photos-original, run `npm run images`,
 * and it appears. Until then each slot shows a quiet tonal placeholder.
 * ratio = the crop the layout uses (width / height). Shoot or crop to suit if you can.
 */
export const slots = {
  'hero-main': { ratio: '2 / 3', alt: 'Furniture at the Aaina showroom', note: 'Portrait. Your strongest room or piece. Shown in an arch.' },
  'intro-detail': { ratio: '4 / 5', alt: 'Detail of a furniture piece', note: 'Portrait detail: fabric, wood grain or a handle.' },

  'sofas-main': { ratio: '4 / 5', alt: 'Sofa', note: 'Portrait sofa photo.' },
  'sofas-detail': { ratio: '1 / 1', alt: 'Sofa detail', note: 'Square close-up.' },
  'beds-wide': { ratio: '16 / 9', alt: 'Bed', note: 'Wide landscape bed photo, full width.' },
  'dining-main': { ratio: '4 / 5', alt: 'Dining table', note: 'Portrait dining table with chairs.' },
  'dining-detail': { ratio: '1 / 1', alt: 'Dining table detail', note: 'Square close-up.' },
  'chairs-1': { ratio: '3 / 4', alt: 'Chair', note: 'Portrait chair photo.' },
  'chairs-2': { ratio: '3 / 4', alt: 'Chair', note: 'Portrait chair photo.' },
  'chairs-3': { ratio: '3 / 4', alt: 'Chair', note: 'Portrait chair photo.' },
  'wardrobes-main': { ratio: '2 / 3', alt: 'Wardrobe', note: 'Tall portrait wardrobe. Shown in an arch.' },
  'wardrobes-detail': { ratio: '1 / 1', alt: 'Wardrobe detail', note: 'Square close-up of doors or handles.' },
  'cupboards-wide': { ratio: '3 / 2', alt: 'Cupboard', note: 'Landscape cupboard photo.' },
  'cupboards-detail': { ratio: '4 / 5', alt: 'Cupboard detail', note: 'Portrait detail.' },

  'gallery-1': { ratio: '4 / 5', alt: 'Furniture photo', note: 'Gallery. Any category.' },
  'gallery-2': { ratio: '1 / 1', alt: 'Furniture photo', note: 'Gallery.' },
  'gallery-3': { ratio: '3 / 4', alt: 'Furniture photo', note: 'Gallery.' },
  'gallery-4': { ratio: '16 / 10', alt: 'Furniture photo', note: 'Gallery, landscape.' },
  'gallery-5': { ratio: '4 / 5', alt: 'Furniture photo', note: 'Gallery.' },
  'gallery-6': { ratio: '3 / 4', alt: 'Furniture photo', note: 'Gallery.' },
  'gallery-7': { ratio: '1 / 1', alt: 'Furniture photo', note: 'Gallery.' },
  'gallery-8': { ratio: '4 / 5', alt: 'Furniture photo', note: 'Gallery.' },
  'gallery-9': { ratio: '16 / 10', alt: 'Furniture photo', note: 'Gallery, landscape.' },

  'room-living': { ratio: '16 / 10', alt: 'Living room furniture', note: 'Wide living room scene (showroom or a customer home with permission).' },
  'room-bedroom': { ratio: '16 / 10', alt: 'Bedroom furniture', note: 'Wide bedroom scene.' },
  'room-dining': { ratio: '16 / 10', alt: 'Dining room furniture', note: 'Wide dining scene.' },

  'about-1': { ratio: '4 / 5', alt: 'Inside the Aaina showroom', note: 'Portrait showroom interior or the shopfront.' },
  'showroom-1': { ratio: '3 / 2', alt: 'The Aaina showroom', note: 'Landscape showroom or shopfront photo.' },
  'contact-wide': { ratio: '21 / 9', alt: 'Aaina showroom', note: 'Very wide, closing image. Showroom interior or shopfront.' },
}
