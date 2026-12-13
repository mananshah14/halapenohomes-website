# Halapeno Homes — design system

> Note (13 Dec 2026): the page ground is **olive**, always. The cream-page version described as v14 was rejected by the owner the same day; the colour table below is corrected, the rest still applies.

The site is built from the brand deck's four colours and one typeface, and from one idea: each screen shows one photograph, one heading and one action, and leaves the empty space empty.

## Colour (brand deck only)
| Role | Value | Use |
|---|---|---|
| Olive | `#7c714e` | Page ground, nav, panels |
| Cream | `#eadccc` | Type on olive, primary button |
| Brown | `#543e2c` | Secondary ground (gallery, close), the wordmark over a bright photo, lightbox ground |
| Tan | `#9d8164` | Hairlines and the wordmark's full stop only; never body text on cream (contrast) |

Hairlines on cream: `rgba(84,62,44,.14)`; on olive: `rgba(234,220,204,.18)`. No gradients, no glass, no coloured shadows beyond the deck card's `rgba(84,62,44,.18)`.

## Type
Chillax 600 for everything that is a heading, Chillax 400 for everything else. Pinyon Script only for the brand's "ghar."-style sign-off inside a heading — one per screen at most.
Scale at 1440: hero wordmark 128/0.92 · opening line 72/1.02 · section heading 60–66/1.02 · form and box headings 24 · body 17/1.6 · captions 14. At 390: wordmark 12.5vw · headings 34–36 · body 16.
No all-caps labels, no tracked eyebrows, no numbered markers (nothing on the page is a sequence), no middle dots.

## Layout
Container 1280, side gutter `clamp(20px, 4.5vw, 64px)`, section padding `clamp(80px, 10vw, 150px)`. Two-column grids collapse to one under 960. Photos are always 3:4 (the phone shots' native proportion) and never cropped; tiles are downscaled, never stretched past 961 px.

## Components
Buttons: 48 px, 1 px brown outline, 2 px radius, sentence case; one filled primary per screen. On olive the outline and fill flip to cream.
Rows (what's included): label in olive, name in Chillax 600, value right-aligned; hairline between rows because it separates information.
Deck: the one playful element — a stack of 3:4 cards you throw left or right.
Lightbox: brown at 96%, no chrome beyond close, arrows, caption and count.

## Motion
One orchestrated moment: the olive panels part on scroll (reversible) while the wordmark travels from the centre to the top-left and the photograph settles in. Everything else answers the person's action (deck throw, lightbox, details box). No per-section entrances, no parallax, no autoplay beyond the muted poster.

## Copy
The first page carries only the wordmark, "Ahmedabad" and "Scroll to open". Sentence case, plain verbs, no claims we cannot show in a photograph.
