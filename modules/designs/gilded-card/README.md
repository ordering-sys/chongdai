# Gilded Card

"The Gold Leaf Invitation" (Premium, wedding): one ivory cotton card on navy cloth, tied with blush silk, edged in burnished gold and dressed with rumdul, Cambodia's national flower.

## Scenes

| Scene | What happens | Files |
| --- | --- | --- |
| The Silk Knot | On the tap a highlight touches the rings and the knot gives (0–0.4 s), the loops run back through it and the tails slide out (0.4–0.9 s), the leaves swing (0.9–1.9 s), the arch settles (by 2.4 s). A second tap or a key skips it | `Doors.tsx`, `DoorsArt.tsx`, `tie.tsx`, `cover.tsx`, `carving.tsx` |
| The Rumdul Arch | The doors and the page carry the same wreath in the same place (`wreath.ts`), so the portrait is found in the frame the doors had. Without a photo the names stand in the arch; on a phone turned sideways they stand beside it | `hero.tsx` |
| The card | Rises leaning back out of the cloth, stands flat at 60% of its entrance, its lines join under the title, then it is ordinary page. The date, countdown and programme are on it | `motion.tsx`, `countdown.tsx`, `sections.tsx` |
| The Gilder's Prints | A translucent sheet lifts from one corner of each photograph, and the border pressed in the mat turns to gold behind the fold | `prints.tsx`, `viewer.tsx` |
| Venue and The Final Impression | The map in an arch, the thanks, and the double rule gathering round a rosette as the initials are pressed in | `sections.tsx`, `motion.tsx` |
| The Second Glint | Back at the top after reaching the seal, the arch catches the light once (650 ms). It takes another full reading to see it again; never with reduced motion | `hero.tsx` |

## Motion rules

- **One clock.** `scene.ts` reads the page once per scroll and writes `--p`, `--card`, `--away` or `--q`; `scene.css` draws every pose from them. No springs, no "once": the same place on the page always looks the same, down or up.
- **The default is the finished pose** (`var(--p, 1)`), so server HTML, reduced motion and scrolling previews show everything complete.
- Positions come from the layout (`topOf`), never `getBoundingClientRect` inside a sheet: the lean of the sheet would feed back into it. For the same reason the tab bar lays the sheets flat while the page measures where to go (`layFlat` in `Bar.tsx`).
- Prints stand one under another, finished, with a single photo, a screen under 540 px high, reduced motion or a preview box. The customer's photograph is never tinted, bent or cut.
- The Basic cover is the same doors, completely still.

## Art

All in `public/templates/gilded-card/`. Originals, cut-outs and scripts are kept outside the repository, in `template-source/gilded-card-source/upgrade/`.

| File | What | Source, licence and edits |
| --- | --- | --- |
| `rumdul-frame.webp` | The wreath round the arch (3 : 4, arranged on the arch in `wreath.ts`: change them together) | [Rumdoul.jpg](https://commons.wikimedia.org/wiki/File:Rumdoul.jpg), Wikimedia Commons, by ទេព សុវិចិត្រ, public domain. Flower, bud and leaves cut out, turned, mirrored and arranged; stems drawn |
| `rumdul-corner.webp`, `rumdul-sprig.webp` | Corner spray and title sprig | The same photograph |
| `cotton.webp`, `deckle.webp` | The card's paper and its torn edge (9-slice, 32 px) | [Paper001](https://ambientcg.com/view?id=Paper001), ambientCG, CC0; tinted, edge cut from it |
| `cloth.webp` | The navy cloth | [Rough Linen](https://polyhaven.com/a/rough_linen), Poly Haven, CC0; tinted |
| `ribbon-bow.webp`, `ribbon-band.webp` | The bow (cut into loops, tails and knot in code) and a strip of its own satin for the ribbon | Generated in Canva (MAHedNAzyH0, upscaled MAHedDuZmfI), under Canva's terms for AI content |
| `gold-ring.webp` | The door pulls' ring | Generated in Canva (MAHedF3xgs0, upscaled MAHedGOWkIA) |
| `kbach-rosette.webp` | Rosette on the door pulls and the closing seal | Generated in Canva (MAHebJKY-ho, upscaled MAHebDgKs8k) |

What to know about it:

- **One flower photograph.** It was the only freely licensed rumdul photo found that was good enough, so every bloom is the same flower turned or mirrored, and the buds are its own closed inner petals. A photo shoot of real branches would be the next improvement.
- **Its name.** The photo is labelled *Mitrella mesnyi* and filed under *Sphaerocoryne lefevrei*; the flower was long called *S. affinis*. Sources disagree, so the page only ever says "rumdul".
- The ring, bow and rosette are generated renders, not photographs.
- The silk band, rules and diamonds are drawn in code. Kbach is always real artwork, never SVG.
