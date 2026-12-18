# Aaina Furniture: design direction

This is the brief every page, post and printed piece follows. If something here and the code disagree, fix the code.

## The idea: the showroom at night

The site should feel like walking into the showroom after closing, with the lights on over the furniture. The opening is a showroom window: two photos side by side, changing in turn like a reflection (aaina means mirror), under the name set as wide as a shop fascia. One moment is 3D: the collections turning on a turntable, as a visitor would turn to look at what is on the floor. Everything else is flat, calm and easy to read.

- **A diptych, then one 3D moment.** The home hero is two photos side by side that change in turn, graded like film stills. The collections are a carousel of photos on a turntable that turns as you scroll (CSS 3D).
- **2D everywhere else.** Photo indexes, page headers, About and Visit are flat layouts on warm black or ivory. The gallery sits in a lit dark room: fine grain, warm pools of light and a faint brass diamond lattice taken from the quilted panels in the showroom. Photos tilt slightly towards the pointer and catch a soft light, which is the only 3D touch outside the carousel.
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
- **Instrument Serif** for the logo, as drawn in `brand/`, and for the name Aaina Furniture set large in the hero. No slogan headline: the name runs the full width of the hero, with one plain line and the photos.
- Sizes are set in rem against the screen lock (desktop drawn at 1440 px wide, phone at 390 px).

## Controls

- Buttons are plain rectangles: solid ivory on dark, or an outline. They turn brass on hover.
- The nav is a solid warm black bar across the top with a hairline under it. It hides while you scroll down and comes back when you scroll up.
- On phones a solid bar at the bottom holds WhatsApp, and Call once the phone number is added.

## Motion

Each effect has one job. All of them are off when the visitor asks for reduced motion, and the page reads fully without them.

| Where | Effect | Job |
|---|---|---|
| Home hero | Two photos split by a brass hairline. The halves change in turn, the left wiping down and the right wiping up, with a band of light on the wipe edge; the photo underneath sinks into shadow and the new one settles from a slight push-in. A warm pool of light drifts across both | The first impression: the collections, as a lit showroom window |
| Home, collections | Twelve photos on a brass-ringed turntable under a fluted walnut arch, with reflections on the floor. The photo in front stands tall in the middle, its neighbours close beside it and the next pair running off both edges. Scrolling turns it left to right and it settles on one photo, which steps forward and grows; the name below rolls in letter by letter | Shows all six collections in one gesture |
| Photo indexes | Columns drift at two speeds; the grid leans slightly with scroll speed | Makes long photo lists feel alive |
| Photos | Tilt a few degrees towards the pointer, with a soft light that follows it | Shows what can be clicked |
| Headlines | Words light up one by one as they scroll in | Pace for reading |
| Between pages | The old page drops back in depth and the new page slides up over it | Ties the pages together |

With reduced motion the hero shows its first two photos without playing and the carousel lies flat as a grid of the six collections.

## Page plan

- **Home:** diptych hero, a short line about the showroom, the collection carousel, photos from the showroom floor, the visit invitation.
- **Collections, a collection, Gallery, About, Visit, Not found:** each opens on a warm black header with a large title, then ivory reading sections. Every page except Visit ends with the visit invitation.

## Performance and access

- The hero's first two photos are in the prerendered HTML, the one a phone shows with high fetch priority; the other six load after the page is up. A timer moves it on only once the next photo has loaded, and it stops when the hero is off screen or the tab is hidden.
- Photos: the collection photos are AI-upscaled (Real-ESRGAN) with a quarter of the original blended back so fabric and wood stay true, then cleaned and lightly sharpened. The hero photos also get a studio backdrop where the shop or street behind was messy (the piece itself is untouched) and a cinematic grade: filmic contrast, cool shadows, warm highlights, a soft key light, bloom, vignette and grain.
- The site has no WebGL and no three.js.
- The four fonts the first screen paints with are preloaded from the HTML. Grain is a 1 KB PNG tile, not an SVG filter, and page headers carry no background image (it would become the page's LCP element).
- Carousel photos turned edge-on are not clickable; the front photo and its two neighbours are, and "All six collections" is always there.
- Targets: LCP under 2.5 s on mobile, CLS under 0.05, Lighthouse mobile Performance 90 or more and Accessibility 95 or more.

## Content rules

- Only the owner's own photos. Pinterest and other sites are for studying layouts, never as images.
- No invented facts, prices, slogans, reviews or numbers. Missing details show as a marked note until the owner supplies them.
- No fake numbering, no mono micro-labels.

## References studied

Kinfolk and Cereal (editorial pacing, captions under small photos), editorial furniture sites that pair a large name with an index of collections and one photo at a time, and Apple's product carousels (photos on a turning ring with floor reflections).
