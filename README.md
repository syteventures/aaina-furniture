# Aaina Furniture website

Live site: https://aaina-furniture.vercel.app

Multi-page showroom website: Home, Collections (plus one page per collection), Gallery, About and Visit.
React 19 and Vite, with a small built-in router (no router library). Every page is pre-rendered to its own HTML file at build time.
GSAP (ScrollTrigger) and Lenis load after the page is up.
Fonts are self-hosted (Instrument Serif, Newsreader, Hanken Grotesk). No ecommerce, no backend.

## Run it

```bash
npm install
npm run dev        # local preview
npm run build      # production build into dist/ (client, server render, then one HTML file per page)
npm run preview    # serve dist/ locally
```

## 1. Add the real facts (one file)

Open `src/data/site.js`. Phone, WhatsApp, address, opening hours and the map come from the visiting card and the
Google listing. Every WhatsApp and Call button on the site uses them. `social` is still empty.
Anything left empty shows a clearly marked `[ADD: ...]` note on the Visit page instead of an invented fact.
`reviews` stays empty until you have genuine customer words; the block on the About page is hidden while it is empty.
Set `url` to the real domain before launch (used for canonical links and `sitemap.xml`, and in `public/robots.txt`).

## 2. Photos

All 51 photos are listed in `src/data/photos.js`: file name, collection, size and alt text. Collection pages and the gallery read from that list, so a photo added there appears in the right places on its own.

To add or swap a photo:
1. Put it in `photos-original/` (e.g. `sofas-4.jpg`) and run `npm run images`. That applies the shared colour grade and writes 480, 800 and 1600 px WebP files to `src/images/`. A file of the same name in `photos-refined/` is used instead of the original: those are AI-upscaled, cleaned and sharpened copies. The `<slot>-hero` files there are the hero photos, with a studio backdrop where the original background was messy and a cinematic grade; they keep their own grade.
2. Add a line to `src/data/photos.js` with its collection, pixel size and a plain description.

Photos are never cropped in the collection grids and gallery (justified rows keep every photo whole). Cards and page headers crop to 4:5.
`photos-original/_backup/` keeps untouched originals of any photo that was trimmed (chairs-3 had black bars).

Logo: put `logo.svg` or `logo.png` in `photos-original/` and run `npm run images`. Until then an AF monogram in an arch is used.

## Structure

- `src/routes.js` every page, its URL, title and description
- `src/pages/` one file per page, each loaded only when needed
- `src/components/` shared parts: Nav, Hero (the opening diptych), Wheel (the 3D collection carousel), Cards, Plates (photo index), PageHead (page header), Cta (closing invitation), Photo, Lightbox, Footer
- `src/lib/router.jsx` the router: History API, view transitions between pages, scroll restored on Back
- `src/lib/motion.js` smooth scroll, the pinned carousel, reveals, drift, lean, photo tilt and word light-up; `src/lib/anim.js` loads GSAP and Lenis lazily
- `src/entry-server.jsx` and `scripts/prerender.mjs` write `dist/<page>.html`, `404.html` and `sitemap.xml`
- `src/styles.css` the whole design system (12-column grid on desktop)
- `vercel.json` clean URLs (`/about` serves `about.html`) and long caching for hashed assets

## Look and logo

The design direction, colours, type and logo rules are in `DESIGN-DIRECTION.md`. Logo files (SVG, light, reversed and one-colour versions, plus the favicon) are in `brand/`; open `brand/index.html` or `brand/brand-sheet.png` for the brand sheet.

## Screens, motion and interaction

- **Screen lock.** Laptops and PCs (1024 px and up) are drawn at 1440 px wide and scale as one picture: the root font size is `100vw / 1440 * 16` and everything is in rem, so 1280 to 2560 screens all show the same composition. Phones (under 768 px) are drawn at 390 px and scale the same way. See the top of `src/styles.css`.
- **Grid.** Desktop is a 12-column grid; every block starts and ends on a column line. Phones and tablets stack in one column.
- **The hero diptych.** Two photos side by side under the nav, split by a brass hairline, with the name Aaina Furniture set across the full width at the foot. The halves change in turn: the left one wipes down and the right one wipes up, like a reflection (aaina means mirror), with a band of light riding the edge of each wipe and a warm pool of light drifting over both. A phone shows one photo at a time with the name on two lines. It pauses off screen, in a hidden tab and on its Pause button. The first two photos are in the prerendered HTML; the other six load after the page is up.
- **Collection carousel.** Twelve photos on a turntable under a walnut arch, with floor reflections. The front photo stands tall in the middle, with its neighbours close beside it and the next pair running off both edges. It turns left to right while you scroll, settles on one photo at a time (the front one steps forward and grows), and the name below rolls in to match.
- **Gallery.** A lit dark room: grain, warm light and a faint brass diamond lattice behind framed photos.
- **Photo tilt.** On a mouse or trackpad, photos tilt a few degrees towards the pointer and catch a soft light.
- **Page changes.** The old page drops back in depth and the new one slides up over it (View Transitions API).
- **Photo viewer.** Collection and gallery photos open in a full view with an "Ask about this on WhatsApp" button.
- **Speed.** The opening animations above the fold are CSS, so nothing waits for JavaScript. Each page's HTML preloads its main photo, its fonts and its own code.
- Everything respects reduced motion: the hero shows its first photos and does not play, the carousel lies flat as a grid, and the page is complete with no animation.

## Notes

- Categories (sofas, beds, dining tables, chairs, wardrobes, cupboards) are the brief's suggestions. Edit `categories` in `site.js` (and the photo list in `photos.js`) if the showroom sells something different.
- The About text says "showroom and wholesale dealer for wooden and steel furniture" and mentions modular kitchens because the visiting card says so. Change it if that is not right.
- The card also says all credit cards are accepted and 0% interest EMI is available through Bajaj Finserv; both are on the Visit page.
- Add an `og:image` tag in `index.html` once a share photo exists.
