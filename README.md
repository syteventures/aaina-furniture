# Aaina Furniture website

Single-page showroom website. React 19, Vite, GSAP (ScrollTrigger) and Lenis smooth scrolling.
Fonts are self-hosted (Instrument Serif, Hanken Grotesk). No ecommerce, no backend.

## Run it

```bash
npm install
npm run dev        # local preview
npm run build      # production build into dist/
```

## 1. Add the real facts (one file)

Open `src/data/site.js`. Fill in `phone`, `whatsapp` (digits only, with country code), `address`, `hours`,
`mapsEmbed` / `mapsLink` and `social`. Every WhatsApp and Call button on the page uses these.
Until then the showroom section shows clearly marked `[ADD: ...]` notes.
`reviews` stays empty until you have genuine customer words; the section is hidden while it is empty.

## 2. Photos

All 29 slots are already filled with photos from the WhatsApp zips (cropped copies are in `photos-original/`). To swap one, replace the file of the same name and run `npm run images`.

### How it works

1. Put each photo in `photos-original/`, named exactly after its slot (table below), e.g. `sofas-main.jpg`.
2. Run `npm run images`. It creates optimised 800 px and 1600 px WebP files in `src/images/`.
3. Run `npm run dev` or `npm run build`. Filled slots show your photo, empty slots keep a quiet placeholder.

Photos are cropped to the shown ratio automatically (centre crop), so shoot a little loose around the furniture.
When all photos are in, set `showSlotLabels: false` in `src/data/site.js`.

Logo: put `logo.svg` or `logo.png` in `photos-original/` and run `npm run images`. Until then an AF monogram in an arch is used.

| Slot name | Crop (w/h) | What goes there |
|---|---|---|
| `hero-main` | 2/3 | Portrait. Your strongest room or piece. Shown in an arch. |
| `intro-detail` | 4/5 | Portrait detail: fabric, wood grain or a handle. |
| `sofas-main` | 4/5 | Portrait sofa photo. |
| `sofas-detail` | 1/1 | Square close-up. |
| `beds-wide` | 16/9 | Wide landscape bed photo, full width. |
| `dining-main` | 4/5 | Portrait dining table with chairs. |
| `dining-detail` | 1/1 | Square close-up. |
| `chairs-1` | 3/4 | Portrait chair photo. |
| `chairs-2` | 3/4 | Portrait chair photo. |
| `chairs-3` | 3/4 | Portrait chair photo. |
| `wardrobes-main` | 2/3 | Tall portrait wardrobe. Shown in an arch. |
| `wardrobes-detail` | 1/1 | Square close-up of doors or handles. |
| `cupboards-wide` | 3/2 | Landscape cupboard photo. |
| `cupboards-detail` | 4/5 | Portrait detail. |
| `gallery-1` | 4/5 | Gallery. Any category. |
| `gallery-2` | 1/1 | Gallery. |
| `gallery-3` | 3/4 | Gallery. |
| `gallery-4` | 16/10 | Gallery, landscape. |
| `gallery-5` | 4/5 | Gallery. |
| `gallery-6` | 3/4 | Gallery. |
| `gallery-7` | 1/1 | Gallery. |
| `gallery-8` | 4/5 | Gallery. |
| `gallery-9` | 16/10 | Gallery, landscape. |
| `room-living` | 16/10 | Wide living room scene (showroom or a customer home with permission). |
| `room-bedroom` | 16/10 | Wide bedroom scene. |
| `room-dining` | 16/10 | Wide dining scene. |
| `about-1` | 4/5 | Portrait showroom interior or the shopfront. |
| `showroom-1` | 3/2 | Landscape showroom or shopfront photo. |
| `contact-wide` | 21/9 | Very wide, closing image. Showroom interior or shopfront. |

## Structure

- `src/components/` one component per section (Hero, Intro, CategoryNav, Collections, Gallery, Rooms, About, Trust, Showroom, Contact)
- `src/data/site.js` facts and category copy, `src/data/slots.js` photo slots
- `src/lib/motion.js` all GSAP and Lenis motion. Everything is skipped when the visitor prefers reduced motion.
- `src/styles.css` the whole design system

## Notes

- Categories (sofas, beds, dining tables, chairs, wardrobes, cupboards) are the brief's suggestions. Edit `categories` in `site.js` and the matching blocks in `Collections.jsx` if the showroom sells something different.
- The About text says "furniture showroom and wholesale dealer" because that is what the visiting card says. Change it if that is not right.
- Add an `og:image` tag in `index.html` once a share photo exists.
