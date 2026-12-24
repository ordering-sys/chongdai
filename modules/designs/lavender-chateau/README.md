# Lavender Château (ប្រាសាទផ្កាឡាវេនឌ័រ)

Premium, for weddings and engagements (templates `lavender` and `lavender-engagement`). A small French country house in summer, told as one film that the guest scrolls. They turn a brass latch and open tall windows over lavender fields, where the couple's portrait stands on the limestone sill. Scrolling takes them out through the window and over the fields, where the letter lies. Later they walk up to the same house from its garden, and its shutters open one after another, each on a photograph. At the end the day goes, and one lamp comes on upstairs in the window it all began in. Every step runs backwards when they scroll up.

Three details repeat inside and outside: the shallow curve of the **stone lintel**, the grey-green **shutters**, and the **brass latch** with its oval plate. The flower supplies the purple. Brass is only ever hardware, and amber appears only in the last scene.

## How it is built

| File | What it holds |
| --- | --- |
| `film.ts` | The scroll film: one frame loop for every scene. `pinned` (a stage that stays on screen while its scene goes by), `passing` (something that scrolls past a line), `seek` |
| `scene.css`, `Window.tsx` | The page's measures (`--full`, `--bar`, `--tall`), the pinned stages, the window in layers, its opening (The French Windows) with its time line, and the words on the closed window |
| `Hero.tsx`, `flight.ts` | The first scene: the portrait on the sill, and the way out through the window |
| `Linen.tsx`, `summer.ts` | The curtain on its canvas, and the breeze when the guest comes back into the room (The Scent of Summer) |
| `Cue.tsx`, `Doors.tsx` | The words over the closed window, and the tap that skips the opening |
| `Estate.tsx`, `estate.css`, `camera.ts` | The house in its garden, in layers from the sky to the lavender, and the camera that moves in it |
| `Gallery.tsx`, `facade.css`, `walk.ts` | The walk up to the house, the wall with its shutters (The Shuttered Château), and the list of all photos |
| `Closing.tsx`, `evening.ts` | Day into evening, and the lamp (A Light in the Window) |
| `Photographs.tsx` | The chosen photo and the full-screen viewer |
| `Reveal.tsx`, `reveal.css`, `watch.ts` | Parts of the ordinary sections that come in from below on the way down and from above on the way up |
| `Letter.tsx`, `DatePlaque.tsx`, `Countdown.tsx`, `Itinerary.tsx`, `PathWay.tsx`, `Venue.tsx`, `Reply.tsx` | The letter with its pressed stem, the porcelain date plaque, the countdown, the garden path that grows as it is read, the venue, reply and gift |
| `cover.tsx`, `Thumb.tsx` | The still cover (Basic plan, cover cards) and the template card |
| `Bar.tsx`, `Bar.css`, `Controls.css` | The cypress tab bar with its brass catch, the language and music buttons |
| `sheet.tsx`, `Sheet.css`, `Backdrop.tsx` | The reply and gift sheets, and the wall behind the column on wide screens |
| `text.tsx`, `icons.tsx`, `palette.ts`, `fonts.ts`, `theme.css` | Headings and lines of text, the icon family, colours, image paths and name sizing, the English serif, materials, grounds and buttons |

The film:

- A scene is a `.lc-scene` holding a `.lc-stage` (`position: sticky`, one screen high) and a `.lc-run`, an empty stretch `--len` screens long. How far the guest has scrolled is the moment shown, a little behind so steps become one movement. The page's scroll is never held or redirected; the app's Lenis (`scroll` in `index.ts`) smooths the wheel and the film only listens. Never add a second Lenis.
- **Without the film everything is still there.** The base CSS is a still page (lit lamp, every shutter open, nothing pinned). A script sets `data-film` only when it takes over, and never for a guest who asked for less motion. Keep that order when adding a scene.
- `--len` and the time lines in the scripts must agree: `FLIGHT` in `flight.ts` with `.lc-first` in `scene.css`, and `RISE + DUSK` in `evening.ts` with `.lc-closing` in `theme.css`. The gallery works its own out from the number of photos (`PACE` in `walk.ts`) as soon as it mounts, so links to later sections land right.
- A scene with `.lc-behind` already stands behind the section before it, which rises off it like a curtain (`.lc-lifts`). What stands in front of it is wrapped in `.lc-ahead`, which is always at least one screen tall; otherwise the scene would show too early when a host leaves out the venue or the programme, or on a tall tablet. With nothing in front, the scene simply follows on.
- The camera moves in equal *ratios*, not equal pixels, so a walk looks steady. Nearer layers grow faster than further ones.
- The fields outside the window are a picture inside the opening. As the window grows, `flight.ts` takes that growth out of the picture again, so the fields stay sharp and far off while the frame goes past.
- The camera walks to the upstairs window on the left. At the end of the walk that window and window 1 of the wall are the same size in the same place, which is where one takes over from the other. `WINDOW` in `camera.ts` and `OPENING` in `walk.ts` are measured from the pictures: if one is drawn again, measure again.
- On a tall screen the windows are two across, or three where that shows them larger (tablets, short phones), so a whole Premium album (6) is seen together at the end; a longer album goes on along the wall, four at a time. On a wide screen they stand in one row. The windows are sized to stay clear of the tab bar and the "All photos" button.

Notes:

- The window belongs to the page's first section, not to the doors. The shared doors are clear and carry only the words, so the casements that swing are the ones that stay open, and nothing is swapped at the end.
- `--q` is one pixel of the stone's own picture (1458 x 1843). The stone and the casements are nine-sliced with `border-image`, so a short screen shortens only the straight parts. If one of those pictures is drawn again, keep its opening in the same place or change the slices in `scene.css`.
- The opening is timed in two places that must change together: `total` in `Doors.tsx` and the `lc-open-*` keyframes in `scene.css`. A second tap or any key finishes exactly those keyframes, then calls `skipOpening()`. Taps right after a skip are ignored, so a quick series never opens a photo.
- `data-state` on the first section is `closed`, `open` or `still` (previews). The settled look is the base CSS, so nothing depends on an animation having run.
- The portrait's mount takes the photo's own shape, so nobody is cut off. Wider than 1.2 to 1 it becomes a broad low mount, and the horizon is brought up to show over it. With no photo, or one that fails to load, the names stand in the sky over the fields.
- A window's opening trims its photo, so a tap (or Enter) always shows it whole. A finger that turns into a scroll opens nothing. Reached with the Tab key, a window is brought to the guest.
- A bay is as wide as its own open shutters. The leaves stop at 114 degrees for that reason: check neighbours before changing `SWING`.
- The breeze plays once each time the guest is back in the room after having been outside, not after a small turn.
- `lamp` holds only the light the lamp adds, laid over the evening house with `mix-blend-mode: screen`. Its place in `estate.css` belongs to that picture.
- `--step` in `scene.css` is the height of the tab bar (`Bar.css`), and so is `--bar` on the guest page. Change them together.
- The gift KHQR stays on plain white, unscaled and still. After any change in `Sheet.css`, scan a screenshot of the sheet.
- The invitation has no field for a photo of the venue, so the venue section shows the words, the directions and the map only. Nothing of the château is drawn there, so the house is never taken for the address.
- Sections size themselves with `cqw`, never `vw`, because previews are narrower than the window. The exceptions are the doors, which are a fixed box (`.lc-geo-doors`), and the scenes, which are as wide as the window on the guest page of a tablet or a computer (`--full`).
- The English serif (Gilda Display) has no Khmer. Khmer names use Moul.
- **The Khmer name needs a native reader's check.** ប្រាសាទ usually means an ancient temple or a castle, while the house is a country home; the earlier starting name used វិមាន. The spelling of ឡាវេនឌ័រ is a transliteration.

## Artwork (`public/templates/lavender-chateau/`)

| Files | Source | Rights |
| --- | --- | --- |
| `inside-1458`, `bay-540`, `cornice-720`, `leaf-l`, `leaf-r`, `shutter-l`, `shutter-r`, `plate`, `handle`, `linen-300`, `tie-220`, `paper-512`, `wall-in-800`, `wall-out-800`, `house-shut`, `house-day`, `house-dusk`, `lamp`, `roof` | Original architecture, hardware and cloth, modelled and path-traced in code, with stone, wood, brass and linen surfaces from [Poly Haven](https://polyhaven.com) (`sandstone_blocks_08`, `blue_painted_planks`, `white_planks_clean`, `yellow_plaster`, `rough_linen`, `clay_roof_tiles_02`). Not photographs, and not a real place | Chongdai; textures CC0 |
| `view-1080`, `view-wide` | "[Plateau de Valensole](https://commons.wikimedia.org/wiki/File:Plateau_de_Valensole.jpg)" by Ylliab Photo, recoloured, with a new sky, horizon and trees | CC BY-SA 2.0, credited on `/terms` |
| `field-*`, `far`, `far-dusk`, `clouds` | The rows, the trees behind them and the sky are from "[Lavender field near Valensole](https://commons.wikimedia.org/wiki/File:Lavender_field_near_Valensole.jpg)" by Einaz80, cut into layers and recoloured by day and for the evening | CC BY-SA 4.0, credited on `/terms` |
| `bundle-520`, `sprig-300`, `stem-240`, `pressed-260`, `floret-a`, `floret-b` | English lavender cut out of "[Lavendel.Staengel](https://commons.wikimedia.org/wiki/File:Lavendel.Staengel.jpg)" by Membeth and "[Lavender Flower Closeup 2](https://commons.wikimedia.org/wiki/File:Lavender_Flower_Closeup_2.jpg)" by Tyler C. The leaves are shaped in code from the second stem's own surface | CC0 |
| `thumb-*` | Built from the files above | Chongdai |

The English serif is [Gilda Display](https://fonts.google.com/specimen/Gilda+Display) (SIL Open Font License), served by `next/font`.
