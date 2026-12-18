# Aaina Furniture: design direction

This is the brief every page, post and printed piece follows. If something here and the code disagree, fix the code.

## The idea: the showroom at night

The site should feel like walking into the showroom after closing, with the lights on over the furniture. Two moments are 3D, and they are the two things a visitor would do in the real shop: walk down the aisle, and turn to look at what is on the floor. Everything else is flat, calm and easy to read.

- **3D, used twice.** The home hero is a walk through a showroom hall built from the owner's photos (three.js). The collections are a carousel of photos standing in a circle that turns as you scroll (CSS 3D).
- **2D everywhere else.** Photo indexes, page headers, About and Visit are flat layouts on warm black or ivory. Photos tilt slightly towards the pointer and catch a soft light, which is the only 3D touch outside the two big moments.
- **One accent.** Brass, for small type, hover and focus. No gradients, glass, patterns or glow.

An earlier version used velvet gradients, a mirror-work pattern, liquid glass and a round lens over the hero. The owner found it fussy and too much like a template, so all of it was removed.

## Palette

| Name | Hex | Use |
|---|---|---|
| Warm black | `#121110` | Hero, carousel, page headers, invitation, footer, nav |
| Photo ground | `#24211e` | Behind photos while they load, on dark |
| Brass | `#c9a25a` | Accent on dark: small capitals, hover, focus |
| Brass, deep | `#8a6420` | Accent on ivory (passes 4.5:1) |
| Ivory | `#f4efe6` | Reading ground, text on dark |
| Ink | `#18150f` | Text on ivory |

## Type

- **Newsreader** (variable, optical sizes) for headlines, collection names and captions. Collection names are set in capitals with open tracking, like a nameplate.
- **Hanken Grotesk** for body text, links and buttons.
- **Instrument Serif** only inside the logo, as drawn in `brand/`.
- Sizes are set in rem against the screen lock (desktop drawn at 1440 px wide, phone at 390 px).

## Controls

- Buttons are plain rectangles: solid ivory on dark, or an outline. They turn brass on hover.
- The nav is a solid warm black bar across the top with a hairline under it. It hides while you scroll down and comes back when you scroll up.
- On phones a solid bar at the bottom holds WhatsApp, and Call once the phone number is added.

## Motion

Each effect has one job. All of them are off when the visitor asks for reduced motion, and the page reads fully without them.

| Where | Effect | Job |
|---|---|---|
| Home hero | A hall with the owner's photos in frames down both sides, on a glossy floor with strip lights overhead. Scrolling walks you down it; the pointer turns your head a little; pointing at a photo swings it towards you and clicking opens its collection | The first impression: being in the shop |
| Home, collections | Twelve photos standing in a circle, seen from slightly above with reflections on the floor. Scrolling turns it left to right and it settles on one photo; the name below changes with it | Shows all six collections in one gesture |
| Photo indexes | Columns drift at two speeds; the grid leans slightly with scroll speed | Makes long photo lists feel alive |
| Photos | Tilt a few degrees towards the pointer, with a soft light that follows it | Shows what can be clicked |
| Headlines | Words light up one by one as they scroll in | Pace for reading |
| Between pages | The old page drops back in depth and the new page slides up over it | Ties the pages together |

With reduced motion the hero is a still photo of a room and the carousel lies flat as a grid of the six collections.

## Page plan

- **Home:** 3D hall hero, a short line about the showroom, the collection carousel, photos from the showroom floor, the visit invitation.
- **Collections, a collection, Gallery, About, Visit, Not found:** each opens on a warm black header with a large title, then ivory reading sections. Every page except Visit ends with the visit invitation.

## Performance and access

- The hero opens on a still photo, which is what counts for loading speed. three.js (about 130 KB compressed) loads only after the page is up: when the browser is idle on desktop, and at the first touch or after a few seconds on phones. It never loads with reduced motion, and the scene pauses when the hero is off screen or the tab is hidden.
- The hero's walk uses a sticky stage inside a taller header (CSS), not a JavaScript pin, so the page never moves the headline after it has painted.
- Carousel photos turned edge-on are not clickable; the front photo and its two neighbours are, and "All six collections" is always there.
- Targets: LCP under 2.5 s on mobile, CLS under 0.05, Lighthouse mobile Performance 90 or more and Accessibility 95 or more.

## Content rules

- Only the owner's own photos. Pinterest and other sites are for studying layouts, never as images.
- No invented facts, prices, slogans, reviews or numbers. Missing details show as a marked note until the owner supplies them.
- No fake numbering, no mono micro-labels.

## References studied

Kinfolk and Cereal (editorial pacing, captions under small photos), gallery and showroom walk-throughs on Awwwards-listed furniture and architecture sites (a camera moving down a corridor of framed work), and Apple's product carousels (photos on a turning ring with floor reflections).
