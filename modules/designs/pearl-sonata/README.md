# Pearl Sonata (បទភ្លេងគុជខ្យង)

Premium, for weddings and engagements (templates `pearl` and `pearl-engagement`). An ivory jewellery case stands closed on a satin dressing table, with a blush camellia against its corner. It opens on the couple's portrait inside a pearl necklace. The guest goes down into the necklace's pendant to find the letter, puts two photographs of their own choice in a rose-gold locket, and at dusk the same two are in it on the table.

The page is **one film the guest plays by scrolling**. Two scenes hold still on the screen while they play (the way down into the pendant, and the evening), and everything runs backwards on the way up. Mulberry is only for actions, rose gold is only ever metal.

## How it is built

| File | What it holds |
| --- | --- |
| `case.css` | The page's measures, the held scenes, the case and the opening (The Jewellery Box) with its time line |
| `film.ts` | The scroll film: `held` (a scene that stays while it plays), `going` (something passing by), one shared frame loop |
| `Hero.tsx`, `dive.ts` | The first scene: the open case, and the camera's way down through the pendant |
| `light.ts` | The light on the strand: 14 rendered frames on a small canvas, played by time or by scroll |
| `Case.tsx`, `Cue.tsx`, `Doors.tsx`, `cover.tsx` | The lid and the tray, the words over them, the tap that skips the opening, the still cover |
| `watch.ts`, `Settle.tsx`, `settle.css` | Section reveals that replay in both directions |
| `Letter.tsx`, `DateSetting.tsx`, `Countdown.tsx`, `Ceremony.tsx`, `Cord.tsx`, `Venue.tsx`, `Reply.tsx`, `Petals.tsx` | The letter, the date in its setting, the countdown strand, the programme on its silk cord, the venue, reply and gift, and the few petals between sections |
| `Gallery.tsx`, `Locket.tsx`, `Contact.tsx`, `pair.ts` | The Memory Locket, the contact sheet, and the rules for pairs |
| `Photographs.tsx` | The pair this guest chose, and the full-screen viewer |
| `Closing.tsx`, `dusk.ts` | The Final Pearl: day, sunset and lamplight, with the guest's own pair |
| `Bar.tsx`, `Bar.css`, `Controls.css` | The mulberry tab bar with its pearl, the language and the pearl-edged music button |
| `sheet.tsx`, `Sheet.css`, `Backdrop.tsx`, `Thumb.tsx` | The reply and gift sheets, the table beside the column on wide screens, the template card |
| `text.tsx`, `icons.tsx`, `palette.ts`, `fonts.ts`, `theme.css` | Headings and lines of text, the icon family, colours, image paths and name sizing, the English serif, paper, satin, the locket and buttons |

Notes:

- `--u` is one unit of the modelled case (3.3 by 4.7 units) and every layer is placed from the middle of the case. All layers were rendered with one camera 14 units above it, so the lid's `perspective` is `14u`. Change neither alone.
- The lid is a real box in 3D: front, lining and front wall. The names lie on its front and are never mirrored, because each side hides its own back. The tray and the photograph never move during the opening.
- The case belongs to the page, not to the shared doors. The doors are clear and only carry the words, so nothing is swapped when the opening ends. `opening` in `Doors.tsx` and the `ps-open-*` keyframes in `case.css` are one time line: change them together.
- `data-state` on the first section is `closed`, `open` or `still` (previews). The settled look is the base CSS, so nothing depends on an animation having run.
- Lengths that live in two places: `END` in `dive.ts` with `--len` of `.ps-first` in `case.css`, and `DUSK` in `dusk.ts` with `--len` of `.ps-closing` in `theme.css`. The letter sets off shortly before the first scene ends, so no screen is ever just empty paper.
- `dive.ts` moves every layer as its own height above the table asks. When you add a layer, give it a height instead of tuning a scale. The heights and the pendant's place come from the model.
- The film reads positions first and draws afterwards, touches only `transform` and `opacity`, never renders React, and stops when nothing moves. It only listens to where the page is: the smooth wheel is the app's own Lenis (`scroll: { lerp: 0.085, wheelMultiplier: 0.9 }` in `index.ts`). Never add a second one.
- For less motion there is no film at all: the case is open, the sections stand still, and it is evening in the closing from the start.
- A Ripple of Light (the light on the way back to the top) is made ready only when the case has gone completely out of sight, and plays once for each return.
- The chosen pair is state in `PhotographsProvider`, above the whole page, kept by photo ids. It is never saved, sent, or allowed to touch the host's order. Never remount the gallery to replay a reveal.
- The locket is never pinned, takes no wheel and changes nothing by itself. A vertical swipe that starts on it scrolls the page.
- A cover photo wider than 0.92 to 1 is shown whole on the same tall card, so nobody is cut off at the sides. With no photo, or one that fails to load, the names lie on the lining and the name line under the case is left to screen readers.
- Names that take two lines set `data-long`, which gives them more room and makes the case a little smaller. The doors and the page must both have it, or the words no longer meet the case.
- A phone on its side has the case on the left and the words beside it (`--out` in `case.css`). The camera then also moves sideways.
- Previews are narrower than the window: size with `cqw`, never `vw`. A scene's height is the preview's own height divided by the editor's zoom (`--sn-zoom`).
- The gift KHQR stays on plain white, unscaled and still. After any change in `Sheet.css`, scan a screenshot of the sheet.
- The invitation has no field for a photo of the venue. The venue section is plain pearl white with the words, the directions and the map only, so the dressing room is never taken for the address.
- **The Khmer needs a native reader's check**, the name first: គុជខ្យង is the everyday word for a pearl, literally "shell pearl". Also check បន្តោង for the locket and ប្រអប់ for the case.

## Artwork (`public/templates/pearl-sonata/`)

| Files | Source | Rights |
| --- | --- | --- |
| `tray`, `necklace`, `ripple`, `lid`, `lining`, `wall`, `clasp-*`, `pend-cover`, `macro`, `macro-wide` | The case, its strand and its pendant, modelled and rendered for this design. Not photographs, and not a product of any maker | Chongdai |
| `locket-*`, `plate-*`, `setting`, `cup`, `pearl`, `beads`, `final-pearl`, `gift` | The locket, the round setting, the loose pearls and the gift's tray, made the same way | Chongdai |
| `table-*`, `drape-*`, `dusk-*`, `paper-512` | Satin by day, blush satin, the table in lamplight, and cotton paper, made the same way | Chongdai |
| `sprig` (bloom), `petal-*`, `impression` | [Camellia japonica, double rose form, Kunming Botanic Gardens (38473790660)](https://commons.wikimedia.org/wiki/File:%E8%8F%AF%E6%9D%B1%E5%B1%B1%E8%8C%B6-%E9%87%8D%E7%93%A3%E7%8E%AB%E7%91%B0%E5%9E%8B_Camellia_japnonica_Double_Rose_Form_-%E6%98%86%E6%98%8E%E6%A4%8D%E7%89%A9%E5%9C%92_Kunming_Botanic_Gardens,_China-_(38473790660).jpg), 阿橋 HQ | CC BY-SA 2.0 |
| `sprig` (bud) | [Camellia bud (8489558855)](https://commons.wikimedia.org/wiki/File:Camellia_bud_(8489558855).jpg), Ruth Hartnup | CC BY 2.0 |
| `sprig` (leaves) | [Camellia 'Bernadette Karsten' leaf top](https://commons.wikimedia.org/wiki/File:Camellia_%27Bernadette_Karsten%27_leaf_top.png), Eric Polk | CC BY-SA 4.0 |
| `thumb-*` | The open case above with the sprig, so all of the credits above | Chongdai and the three photographers |
| Icons, map pin, stitched lines | Original, drawn as SVG and CSS in the code | Chongdai |

Changes made to the photos: background removed, cropped, turned and slightly recoloured; single petals cut from the bloom, two of them blurred; and `impression` is that bloom turned into relief. The three credits are also on `/terms` (`pearlPhotoCredits` in `modules/legal/content.ts`): change both together.

The objects were modelled in code and rendered with [Blender](https://www.blender.org/) (Cycles), all under the same window light from the upper left. The film's pearls, satin and metal are those renders; no other design's artwork is used.

The English serif is [Bellefair](https://fonts.google.com/specimen/Bellefair) (SIL Open Font License), served by `next/font`. It has no Khmer: Khmer names use Moul.
