# Typography, palette and layout

## Type casting

Set actual copy in the candidate faces. Test the hardest product name, a two-line editorial title, a long paragraph, prices, numerals, punctuation, navigation, and accents in all required languages. Judge the silhouette, x-height, counters and weight contrast. Decide which face carries the personality and which supports reading. Use a third voice only when it has a defined job.

These starting pairs have widely available open-source distributions. Verify the license and exact file for the project. Keep required license files. Check glyph coverage especially for scripts and currencies.

| Direction | Display | Reading and UI | Optional detail |
| --- | --- | --- | --- |
| Fashion campaign | Anton | Instrument Sans | Mrs Saint Delafield |
| Contemporary luxury | Bodoni Moda | Manrope | Italiana |
| Sculptural objects | Instrument Serif | Archivo | DM Mono |
| Street sport | Archivo Black | Archivo | Archivo Narrow |
| Watch editorial | Custom condensed lettering | Manrope | Instrument Serif Italic |
| Creative code | Space Grotesk | Geist | Geist Mono |
| Independent journal | Libre Caslon Display | Newsreader | IBM Plex Mono |
| Experimental agency | Bricolage Grotesque | Instrument Sans | DM Mono |
| Architectural index | Big Shoulders Display | Newsreader | Fragment Mono |
| Industrial tools | Anybody | IBM Plex Sans | IBM Plex Mono |
| Artist archive | Cormorant Garamond | Manrope | Space Mono |
| Independent food brand | Fraunces | Archivo | Hand-drawn mark |
| Jewelry | Italiana | Instrument Sans | Pinyon Script |
| Minimal furniture | Antonio | Newsreader | Small caps |
| Music and culture | Unbounded | Archivo | Space Mono |
| Warm editorial software | DM Serif Display | Geist | Tabular numerals |

For licensed projects, explore Druk Condensed with Suisse International, PP Neue Machina with Neue Montreal, Canela with Söhne, PP Editorial New with PP Mori, GT Super with Graphik, ABC Diatype with Reckless Neue, Founders Grotesk with Tiempos, or Monument Extended with a restrained grotesk. Check commercial web rights and permitted hosting. Never assume a supplied desktop font includes a web license.

### Typesetting procedure

- Start at comfortable reading sizes around 16–20 px, line height 1.4–1.65, and 45–75 characters per line. Short captions can be smaller if they remain legible.
- Set a headline by measuring actual line breaks at narrow, medium and wide widths. Use fluid ranges. A starting example is `font-size: clamp(3rem, 9vw, 11rem)`. Test zoom and long strings. A narrow column may need a container-based rule.
- Give display type tighter leading only after checking descenders, accents, and adjacent lines. Adjust tracking and individual logo pairs optically. Keep utility labels easy to read.
- Use intentional line breaks on important display text. Remove desktop-only breaks on small screens if they strand words. Balance short headings and avoid isolated final words.
- Use real italic cuts and legible script accents. Keep the essential proposition and controls readable without decorative lettering. Never bake important copy into a photograph.
- Align baselines, edges and optical centers. Check round glyph overshoot, icon alignment and punctuation. Prefer tabular figures for changing totals.
- Use local WOFF2, subset safely, preload only critical cuts, and set suitable fallbacks. Test with web fonts blocked and with text enlarged. Avoid loading a family for one tiny accent.

## Palette studies

Treat these as relationships to explore, not guaranteed accessible text/background pairs. Pick one direction and tune it to the imagery.

| Character | Ink | Paper | Signal | Supporting color |
| --- | --- | --- | --- | --- |
| Italian editorial | #171310 | #F7F3EA | #E93424 | #75131C |
| Athletics | #101010 | #F5F5F0 | #1745FF | #CEFF36 |
| Evening | #231D19 | #F2EBDF | #541C26 | #C5A46D |
| Industrial | #191919 | #EAEAE6 | #FF4D00 | #A5A5A5 |
| Nordic | #242A24 | #F7F6F0 | #465540 | #D9E3CF |
| Studio | #151515 | #F9F8F3 | #1833FF | #FFEE58 |
| Retro sport | #30231E | #F6E8CD | #DB402C | #94B5C8 |
| Beauty | #472D27 | #F2E4DE | #A97C69 | #DCA9AA |
| Experimental | #111111 | #EFEFEA | #C5FF00 | #888983 |
| Architectural | #212121 | #F0EEE8 | #B4452F | #77736B |

Define semantic tokens for ink, surface, inverse, action, focus, error, muted text and borders. Check normal text at 4.5:1, large text at 3:1, and essential non-text indicators at 3:1 against adjacent colors. Test every animated frame behind navigation and controls. Use a local scrim or relocate text when the image is too variable. Keep status understandable without color.

## Composition

Build a baseline grid. A plausible starting point is 12 columns on desktop, 6–8 at tablet sizes and 4 on mobile, with fluid margins, type-related spacing, and a deliberate full-bleed exception. Use CSS Grid or flex layout before absolute positioning. A display overlap can break the grid while useful controls stay in flow.

Explore an asymmetric opening, split-screen demonstration, staggered contact sheet, editorial table of contents, full-width still, offset narrow text, sticky image and changing notes, or typographic pause. Pick based on the actual content. Avoid a parade of equal-height blocks. Preserve repeated structures when they aid comparison.

For an About page, try a headline spanning the spread, a small aligned caption and a portrait interrupting a margin. Follow with a narrow essay alongside a much larger extract. On mobile move the extract into reading order, reframe the portrait and shorten the measure. Retain the same visual hierarchy without absolute collisions.
