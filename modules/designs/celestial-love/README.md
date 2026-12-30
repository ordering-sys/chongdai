# Celestial Love (ស្នេហ៍ក្រោមពន្លឺតារា)

Premium, for weddings and engagements (templates `celestial` and `celestial-engagement`). A private observatory at dusk and the star atlas kept in it. Two stars wait on crossing orbits with the couple's names between them; at a tap they pass each other and the orbits settle round the portrait. The photographs are a chart: the page holds still while a bright star travels from photo to photo, by itself or with the scroll.

The star shapes are drawn for this design. They are not a real sky, and nothing on the page may say they are.

## How it is built

| File | What it holds |
| --- | --- |
| `Hero.tsx`, `Scene.tsx`, `opening.css` | The dome, the orbits, the two stars, the opening (Two Stars Meet) and the portrait: one scene |
| `orbit.ts` | The orbits' geometry, and the opening's and the comet's paths worked out from it |
| `Doors.tsx`, `Cue.tsx` | Clear doors that hold only the second tap, which skips to the last frame |
| `useComet.ts` | The comet when the guest comes back to the top (The Passing Comet) |
| `Reveal.tsx`, `reveal.css` | Section reveals that replay in both directions |
| `sections.tsx` | Headings, the letter, the families, the day on its dial, the venue |
| `Countdown.tsx`, `Schedule.tsx`, `Reply.tsx`, `Closing.tsx` | The countdown, the ceremonies as a path of stars, reply and gift, the terrace (The Last Two Stars) |
| `constellation.ts`, `Gallery.tsx`, `Gallery.css`, `Viewer.tsx` | The star maps for one to six photos, the held stage with the chart and its photo window, the index, and the full-screen viewer |
| `reel.ts` | The gallery's one loop: which photo the scroll is at, and the auto-scroll |
| `cover.tsx`, `Thumb.tsx` | The still cover (Basic plan, cover cards) and the template card |
| `Bar.tsx`, `Bar.css` | The midnight tab bar, with a star over the part in view, and the enamel music medallion |
| `Controls.css`, `sheet.tsx`, `Sheet.css`, `Backdrop.tsx` | The guest page's own controls, sheets and wide-screen dome |
| `art.tsx`, `icons.tsx`, `palette.ts`, `fonts.ts`, `theme.css` | Stars, cosmos and embossed orbits; the icon family; colours, image paths and name sizing; the English serif; paper, night and buttons |

Notes:

- The scene lies in the page's first section, not on the doors, so the portrait that appears is the real one and never moves. `opening.css` follows the hero's `data-state`: `closed`, `open`, `still` (previews) or `sealed` (the still cover). Without the doors the hero shows its settled state, which is the base CSS.
- Keyframes for the opening are named `cl-open-*`: the second tap (or any key) finishes exactly those, then calls `skipOpening()`. The keyframes last 2.5 s and the doors 2.56 s (`OPENING` in `orbit.ts`). Change both together.
- The stage is 400 units wide with its middle at 0, 0; `--u` is one unit. If `WAY`, `TILT` or `RING` changes in `orbit.ts`, the star positions `--s1` and `--s2` in `opening.css` must be worked out again.
- Ring A passes in front of an oval print at its lower left corner only. A cover photo wider than 1.2 to 1 is shown whole in a wide print, with both rings behind it. With no photo, or one that fails to load, the names and one cosmos take its place.
- The gallery is as tall as its album and its stage is `sticky`, so the scroll position alone says which photo is shown; it runs both ways and nothing about it is stored. `passing` in `Gallery.tsx` is how a print comes and goes. Don't put `overflow: hidden` on anything round it: that ends the hold.
- The auto-scroll moves the page itself, in the frame loop Lenis runs in. Its pace is `EACH`, `REST` and `CHOSEN` in `reel.ts`. A wheel, touch or key stops it at once; it goes on the way the guest was going, never past the gallery, and never on to a photo that hasn't loaded. It doesn't play in previews, behind an open dialog, or after the guest pressed pause.
- Moving parts are paused animations set to a moment (`wind` in `reel.ts`), not `style` changes, which would restyle the whole page.
- With "reduce motion" nothing is pinned or plays: `data-film` is off, and stars and buttons change the photo at once.
- Numbers drawn on the server must be rounded (`shares` in `Gallery.tsx`), or Node and the browser disagree and React draws the page again.
- Every star button is 48 px; the closest two stay apart on a 320 px phone. Keep that when changing a path in `constellation.ts`.
- The chart stands beside the photo only on a phone held sideways, on the page itself. Computers, previews and upright phones all have the same stacked layout, inside the invitation column.
- The viewer calls `landedRef` when the guest leaves it on another photo, and the chart goes there.
- The comet is made ready only when the whole first section has left the screen, and plays once on the way back. It never touches the cover, the music, the chart or focus.
- The page uses the app's Lenis (`scroll: { lerp: 0.085, wheelMultiplier: 0.9 }` in `index.ts`). Never add a second one.
- The gift KHQR stays on plain white, unscaled and still. After any change in `Sheet.css`, scan a screenshot of the sheet.
- Buttons and grounds sit in `@layer components`, so Tailwind utilities win. Sections size themselves with `cqw`, never `vw`, because previews are narrower than the window (`scroll-root.ts`).
- The English serif (Spectral) has no Khmer. Khmer names use Moul.

## Artwork (`public/templates/celestial-love/`)

| Files | Source | Rights |
| --- | --- | --- |
| `dome-*`, `dome-wide-1600`, `terrace-*` | Original scenes, rendered in code. Not photographs, and not a real place | Chongdai |
| `ring-a-*`, `ring-b-*`, `clasp-*`, `dial-560`, `paper-512` | Original, rendered in code | Chongdai |
| `cosmos-240/560` | [Cosmos bipinnatus (flowers) 02](https://commons.wikimedia.org/wiki/File:Cosmos_bipinnatus_(flowers)_02.jpg), Kryesmin | CC0 |
| `cosmos-stem-360`, `cosmos-spray-*`, `cosmos-pressed-340` | [Cosmos bipinnatus 1DS-II 4-6569](https://commons.wikimedia.org/wiki/File:Cosmos_bipinnatus_1DS-II_4-6569.jpg), SAplants | CC BY-SA 4.0 |
| Icons, stars, star maps, embossed lines | Original, drawn as SVG and CSS in the code | Chongdai |

Changes made to the photos: background removed, cropped and recoloured to blush. The CC BY-SA credit is also on `/terms` (`celestialPhotoCredits` in `modules/legal/content.ts`).

The English serif is [Spectral](https://fonts.google.com/specimen/Spectral) (SIL Open Font License), served by `next/font`.
