# Emerald Dynasty (រាជវង្សមរកត)

Premium, for weddings and engagements (templates `emerald` and `emerald-engagement`). A carved jade heirloom in a quiet stone courtyard: two jade panels part at a round gold seal, and the couple's portrait stands behind them in a jade rim, beside an ivory Yulan magnolia. One light leaves the portrait's gold bevel, crosses the silk letter, lights the programme's markers and goes round the jade dial that carries the photographs. At dusk the same seal rests on the ledge beside one petal.

The page is **one film the guest plays by scrolling**. Three scenes hold still while they play (the first screen, the gallery and the dusk), the sheets between them slide over and off them, and everything runs backwards on the way up. Nothing has to be tapped to see all of it. Emerald is the stone, celadon and silk are the resting places, and gold is only metal, an edge of light or a chosen thing. The design claims no royal line, family crest or ceremony: the magnolia is the only motif.

## How it is built

| File | What it holds |
| --- | --- |
| `scene.css` | The page's measures, the courtyard scenes, the panels and the opening (The Jade Seal) with its time line |
| `Doors.tsx`, `Panels.tsx`, `Overlay.tsx`, `Cue.tsx`, `cover.tsx` | The two jade panels, the seal and the words over them, the tap that skips the opening, the still covers |
| `film.ts` | The scroll film: `held` (a scene that stays while it plays), `going` (something passing by), `rest` (where a picture settles when the page stops), one shared frame loop |
| `Hero.tsx`, `heroFilm.ts`, `Courtyard.tsx`, `drift.ts` | The first scene and its camera, the light's way from the bevel to the letter, the courtyard by day and at dusk, the petals on the air |
| `Settle.tsx`, `rising.ts`, `settle.css`, `watch.ts` | The parts of a section coming to their places with the scroll, both ways |
| `Letter.tsx`, `DateDial.tsx`, `Countdown.tsx`, `Programme.tsx`, `Venue.tsx`, `Reply.tsx` | The silk letter, the date in its jade dial, the countdown, the lit programme, the venue, reply and gift |
| `Gallery.tsx`, `galleryFilm.ts`, `gallery.css`, `Dial.tsx`, `ring.ts`, `detents.ts` | The Rotating Jade Medallion: the photographs on their wheel, the film that turns it, the dial and its arithmetic |
| `AlbumIndex.tsx`, `Photographs.tsx` | All photos, the photograph this guest chose, and the full-screen viewer |
| `Closing.tsx`, `duskFilm.ts` | The Magnolia at Dusk |
| `Bar.tsx`, `Bar.css`, `Controls.css` | The emerald tab bar, the language buttons and the jade music medallion |
| `sheet.tsx`, `Sheet.css`, `Backdrop.tsx`, `Thumb.tsx` | The reply and gift sheets, the ground beside the column on wide screens, the template card |
| `text.tsx`, `icons.tsx`, `palette.ts`, `fonts.ts`, `theme.css` | Headings and names, the icon family, colours and image paths, the English serif, the grounds and buttons |

### The opening and the first scene

- `total` in `Doors.tsx` and the keyframes in `scene.css` are one time line (2.7 s): change them together.
- The panels belong to the shared doors and slide as rigid slabs. The seal and the bough over them move to exactly where the page has its own, so nothing is swapped at the end.
- `data-state` on the first scene is `closed`, `open` or `still` (previews). The settled look is the base CSS, so nothing depends on an animation having run. Once the guest has scrolled past, `data-seen` is set and the opening's animations can never start again.
- `--u` is a hundredth of a unit of the modelled ledge, and the scene is 1920 of them high. Everything stands on `--edge`, the ledge's front edge. The courtyard, ledge and rim were rendered with one camera, so move them together.
- `--step` is the tab bar's height and must match `Bar.css`, or the names go under the bar.
- Names that take two lines set `data-long`, which gives them more room and makes the portrait smaller. The doors and the page must both have it.
- A cover photo wider than `WIDE` in `Hero.tsx` sets `data-wide` and lies whole in a wide rim (`rim-wide.webp`), so nobody is cut off at the sides. The bough's place (`--bough-to`, `--bough-size`) is set for each, so that it never lies over a face.
- A phone on its side has the names on the left panel and the greeting on the right one. After it, the first and the last scene fit its height (end of `theme.css`); only names that need two lines ask for a short scroll.

### The scroll film

- The first and the last scene have one camera. Things grow by how near they are (`WAY`, `COURT`, `BOUGH`), around the middle of the photograph or the seal. What stands on the ledge is in `.ed-near` and moves as one.
- The sheet after the gallery comes up over it (`margin-bottom` of `.ed-gallery[data-film]`), and the dusk lies ready under the reply (`margin-top` of `.ed-closing[data-film]`). Both need the sheet to be at least one screen high: `--screen` in `theme.css`.
- `ed-rise`, `ed-set`, `ed-line` and `ed-drawn` in a `Settle` follow the scroll; `data-from="left"` or `"right"` brings a part in from that side.
- Lengths that live in two places: `RUN` in `heroFilm.ts` with `--len` of `.ed-first` in `scene.css`, and `DUSK` in `duskFilm.ts` with `--len` of `.ed-closing` in `theme.css`.
- The film reads positions first and draws afterwards, touches only `transform` and `opacity`, never renders React, and stops when nothing moves. What it shows depends only on where the page is, so the same place looks the same from above and from below. It only listens: the smooth wheel is the app's own Lenis (`scroll` in `index.ts`). Never add a second one.
- For less motion there is no film: the panels fade, the sections stand still, and it is evening in the closing from the start.
- The Returning Light goes once round the portrait's rim when the guest comes back to the top. It is made ready only when the portrait has gone completely out of sight, so small turns, sheets and the photo viewer never set it off.

### The gallery

- The gallery is held on screen and plays by itself as the guest scrolls, down and up. Each photograph has its own stretch of the page (`paceOf` in `galleryFilm.ts`): the wheel turns in the middle of the way to the next one, and stands for the rest of it. When the page stops, the picture goes on to the nearest photograph, so none is left half turned.
- What is shown comes only from where the page is. A number, Previous, Next, All photos, a drag on the ring and Back to the photographs all take the page to the photograph's place (`#ed-photo-N`), and the film follows. On the guest page Lenis makes that move smooth.
- A vertical swipe that starts on the ring still scrolls the page.
- Clockwise is the next photograph. That is why the numbers run **anticlockwise** round the ring: the next one has to come to the pointer when the ring turns clockwise. The ring has eight places, and a longer album goes on round it.
- The ring's picture is two copies an eighth of a turn apart, cross-faded, so the carving turns and the light stays where it is (`ring.ts`).
- On a phone the dial stands under the frame with its lower part behind the tab bar. From 900 px, and on a phone on its side, the two stand beside each other (`--beside`).
- The dial is a slider for a keyboard and a screen reader (arrows, Home, End).
- For less motion the gallery is one still scene, and the buttons and numbers change the photograph.
- A photograph of a very different shape than the frame lies whole on a silk mount (`data-whole`). It is never cropped to fit.

### Other rules

- Previews are narrower than the window: size with `cqw`, never `vw`. A scene's height is the preview's own height divided by the editor's zoom (`--sn-zoom`).
- The app's base CSS sets a font on every element with a `lang`, inner spans too. A decorative face must be repeated on them (`font-moul`, `serif.className`; see `Couple` in `text.tsx`).
- The gift KHQR stays on plain white, unscaled and still, inside its jade border. After any change in `Sheet.css`, scan a screenshot of the sheet.
- The invitation has no field for a photo of the venue. The venue section has only the words, the directions and the map, so the courtyard is never taken for the address.
- Windows does not tell `dial.ts` from `Dial.tsx` by case. Keep file names different by more than capitals.

## The Khmer needs a native reader's check

These lines were written for this design and are not from an approved source:

| Line | Where | Question |
| --- | --- | --- |
| រាជវង្សមរកត | Template name | Does it read as a name for a design, and not as a claim about the family? |
| ចុចលើត្រា ដើម្បីបើក | Cover | Is ត្រា right for a seal that is touched to open? |
| រូបភាពអនុស្សាវរីយ៍ | Gallery title | Natural for photographs taken before the wedding? |
| សូមប្រាប់យើងខ្ញុំថា លោកអ្នកអាចអញ្ជើញមកបានឬទេ… | Reply | Tone towards elders |
| សម្រាប់វត្តមាន និងពរជ័យរបស់លោកអ្នក។ | Closing | Tone towards elders |

The event titles, the invitation sentence and the guest greetings come from the app's shared texts (`lib/event-types.ts`, `modules/guest/lib/greeting.ts`).

## Artwork (`public/templates/emerald-dynasty/`)

| Files | Source | Rights |
| --- | --- | --- |
| `slab-*`, `stone-*`, `celadon-*`, `rim*`, `seal-*`, `ledge-*`, `dial-*`, `date-dial`, `marker*`, `music`, `gift` | Jade and gold, modelled and rendered for this design. Not photographs, and not copies of any real object or emblem | Chongdai |
| `court-*` | The courtyard by day and at dusk, modelled and rendered the same way. It is no real place. The trees in it are from the tree photograph below | Chongdai and the photographer |
| `silk` | Silk paper, made the same way | Chongdai |
| `bough-*` (bloom) | [Yulan Magnolia Magnolia denudata Flower](https://commons.wikimedia.org/wiki/File:Yulan_Magnolia_Magnolia_denudata_Flower.jpg), Derek Ramsey (Ram-Man) | CC BY-SA 4.0 |
| `bough-*` (buds) | [Flower, Yulan magnolia (1)](https://commons.wikimedia.org/wiki/File:Flower,_Yulan_magnolia_-_Flickr_-_nekonomania_(1).jpg), Yoko Nekonomania | CC BY 2.0 |
| `petal-*`, `pressed`, `sewn`, and the magnolia carved in the stone, the seal and the dials | [Magnolia denudata in Higashiyoka 2019 04](https://commons.wikimedia.org/wiki/File:Magnolia_denudata_in_Higashiyoka_2019_04.jpg), Peka | CC BY-SA 4.0 |
| Trees in `court-*` | [CIMG0857](https://commons.wikimedia.org/wiki/File:CIMG0857.JPG), ARAHEU1623 | CC BY-SA 3.0 |
| `thumb-*` | The panels, the seal and the bough above | Chongdai and the photographers |
| Icons, gold lines, light | Original, drawn as SVG and CSS in the code | Chongdai |

Changes made to the photos: background removed, cropped, turned and slightly recoloured. The petals were cut from a bloom, and the carved, pressed and embroidered magnolias are that bloom turned into relief. The four credits are also on `/terms` (`emeraldPhotoCredits` in `modules/legal/content.ts`): change both together.

The stone, plaster and paving use CC0 textures: Onyx015 from [ambientCG](https://ambientcg.com/), and `patio_tiles`, `plastered_wall_04` and `white_sandstone_blocks_02` from [Poly Haven](https://polyhaven.com/). Everything was modelled in code and rendered with [Blender](https://www.blender.org/) (Cycles). No other design's artwork is used.

The English serif is [Libre Caslon Display](https://fonts.google.com/specimen/Libre+Caslon+Display) (SIL Open Font License), served by `next/font`. It has no Khmer: Khmer names use Moul.
