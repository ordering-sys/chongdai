# Golden Lotus

"The First Bloom" (Premium, wedding): a yellow lotus opens in the first light of a morning, at the foot of a gold arch, and the photographs stand in front of a folding fan. Colours: ivory `#FBF6EE`, charcoal `#2B2B2B`, antique gold `#8A6A1F`, white.

## Scenes

| Scene | What happens | Files |
| --- | --- | --- |
| The Folded Bud (opening, 2.2 s) | Before the tap a bud stands in a pond, and it, the lotus pads and the dew move a little. On the tap the dew catches the light, the pads drift apart, light, six loose petals and gold pollen leave the flower as it opens, and it settles exactly where the page has its own. Another tap or key skips it; with reduced motion the page is there at once | `Doors.tsx`, `DoorsFront.tsx`, `Doors.css` |
| The Petal Pavilion | The couple in the arch. The arch's lower rim comes away and becomes the letter's top line; a petal goes down with it | `Hero.tsx`, `heroFilm.ts` |
| Letter, day, programme | Ivory paper; the date between two stems that grow; a gold bud for each part of the day. Petals cross the page between them | `Letter.tsx`, `TheDay.tsx`, `Programme.tsx`, `Thread.tsx`, `Petal.tsx` |
| The Lotus Fan | Gallery. The line that led here is the folded fan. For each photograph: 0–20% it comes, 20–30% settles, 30–80% stands still, 80–100% goes. The fan is wide open at the last one, and its outer ribs become the rule above the venue | `Fan.tsx`, `fanFilm.ts`, `Photographs.tsx` (viewer) |
| Venue | The host's address, map and directions | `Venue.tsx` |
| Good to know | What a guest needs to know to reply and to send a gift, each with the button that opens its sheet. A lotus opens over the reply, two petals part round a gold bud over the gift. No KHQR: no gift card. Replies closed: the card says so | `Know.tsx` |
| A Drop of Morning Light | The opening's leaf: one bead of dew runs down a vein to the tip as the thanks come into view | `Closing.tsx`, `closeFilm.ts` |
| The dew glint | Back at the top after a whole trip, light crosses the flower once (600 ms). Another whole trip gives another; never with reduced motion | `trip.ts`, `heroFilm.ts` |

Replies and gifts open in ivory sheets with one leaf (`sheet.tsx`, `Sheet.css`). The flower appears only once a reply has really been taken. The KHQR stands on flat white with its whole margin.

## Motion rules

- **The scroll is the clock.** `film.ts` reads the page once a frame and gives each scene one number; the scene draws itself from it. The same place on the page looks the same going down and up.
- **Nothing is measured in `draw`.** Sizes belong in `measure`, and the scroll's own place comes as `goal`.
- **Without the film everything is finished and readable**: server HTML, reduced motion, no canvas. The gallery is then a plain collection; also in a preview box that scrolls by itself and on a phone turned sideways, where nothing is held.
- In `Doors.css`, animations of the opening are called `gl-open-…` (a skip finishes them) and endless ones `gl-idle-…` (a skip must leave them alone).
- The opening's length stands in `Doors.tsx` and `Doors.css`: change both together.
- One Lenis: the app's own, tuned in `index.ts`.

## Art

All in `public/templates/golden-lotus/`. Originals, cut-outs, Blender files and scripts are kept outside the repository, in `template-source/golden-lotus-source/`. The flower is *Nelumbo lutea*, the pale yellow American lotus; no other template uses it.

| File | What | Source, licence and edits |
| --- | --- | --- |
| `bud.webp` | The closed bud | [Nelumbo lutea (54311057859)](https://commons.wikimedia.org/wiki/File:Nelumbo_lutea_(American_Lotus)_(54311057859).jpg), USFWS Mountain-Prairie, public domain. Cut out, colour evened |
| `half.webp` | The half open flower | The same series, 54310827551, public domain. Cut out, insects removed |
| `full.webp`, `full-small.webp`, `petal.webp` | The open flower and one of its petals | The same series, 54310827556, public domain. Cut out, petal tips rounded |
| `leaf.webp`, `leaf-soft.webp` | The leaf, and the same out of focus | [Nelumbo lutea 262162089](https://commons.wikimedia.org/wiki/File:Nelumbo_lutea_262162089.jpg), Alex Abair, **CC BY 4.0**: credited in the app's terms (`goldenLotusPhotoCredits` in `modules/legal/content.ts`). Cut out, edges cleaned |
| `arch.webp`, `rim.webp`, `mask.webp`, `rib.webp`, `pivot.webp`, `gold-bud.webp` | Everything gold | Our own Blender renders (`art/gold.py`), lit with a Poly Haven studio HDRI (CC0) |
| `silk.webp` | The fan's silk | Crepe satin, Poly Haven, CC0; tinted |
| `paper.webp` | The letter's paper | Paper001, ambientCG, CC0; tinted |
| `shade.webp` | A leaf's soft shadow | Made from the same leaf |

The dew is drawn in CSS over the leaf's own photograph. Lines and icons are SVG; there is no kbach in this design.

## Release

Deploy the app first, then run `supabase/migrations/20261228100000_template_layout_golden_lotus.sql`, which moves the row `lotus` from `classic` to `golden-lotus`. Its comments have the way back. Silk Rose (`rose`) stays on `classic`.
