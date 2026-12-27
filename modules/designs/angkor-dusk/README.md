# Angkor Dusk (អង្គរពេលព្រលប់)

Premium, for weddings. "The Last Light at Angkor": the last minutes of daylight at Angkor Wat, played by the guest's own scrolling, down and up. One photograph of the temple stays behind the whole page, so dusk falls once and the horizon never moves between the doors, the cover and the end.

| Scene | Files | What it does |
| --- | --- | --- |
| The Lotus Latch (doors) | `Doors.tsx`, `Latch.tsx`, `doors.css` | A bronze lotus clasps the seam. While the doors wait, light breathes through the seam, the moat glints, the lotuses sway, fireflies wander. A tap opens them in 2.4 s with a burst of light, and the guest goes through a stone gateway. A second tap or any key skips. |
| The Sandstone Window (cover) | `AdHero` in `scenes.tsx` | The couple's window rises out of the moat, two lotuses open, the last sun goes along the stone. |
| Letter and programme | `AdPanel`, `AdLamp` in `scenes.tsx`, `Countdown.tsx` | Evening in the same carved stone, opening on Angkor Wat at sunset. The days to go stand in four bronze lotuses that turn one petal at each change. One light goes from time to time with the reading position. |
| The Sunlit Passage (gallery) | `Gateways.tsx`, `passage.ts` | A walk through a stone gallery at sunset, one photograph in each doorway. |
| Venue, reply, gift | `Layout.tsx`, `GuestSheets.css`, `GiftFrame.tsx` | The pop-ups carry the letter's sunset in their title. The QR code stays flat and whole, white margin included. Only the stone round it is decoration. |
| The First Star (closing) | `Layout.tsx` | The same temple again: its light goes, one star comes, then the others. |

## Motion

- Everything that moves with the page is CSS on the scroll (`animation-timeline`, `scene.css`): it holds wherever the guest stops and runs backwards on the way up. No script works out a frame.
- Fireflies (`DuskAir.tsx`) fly on the doors, over the whole page and at the end.
- `motion.tsx` does the two things CSS can't: ambient motion pauses while the guest scrolls, and one ray (650 ms, `RAY`) crosses the window after a whole trip down and back to the top, once per trip, never with reduced motion.
- Smooth scrolling belongs to the guest page (Lenis). This design adds none of its own.
- Timings: cover, letter and closing are the `animation-range` lines in `scene.css`; the lotuses are `rise` and `bloom` in `AdHero`; the gallery is `STAND` and `WALK` in `passage.ts`; the doors are `opening` in `Doors.tsx` and the delays in `doors.css`.
- With reduced motion, on a phone held sideways (520 px high or less), or in a browser without scroll-driven animation, every part stands finished in the normal flow and the photographs are a column.

## The gallery

Each photograph stands whole and still for more than half of its part. Then its doorway goes past the guest on one side, while the next photograph, already in sight beyond it, comes up: one is always in view. A photograph is never cropped or tinted, its window takes its shape (`Print` in `PortraitPreview.tsx`). One photograph stands without a walk; more than six go by faster. Only photographs near the guest are fetched. One that can't be loaded leaves a lotus in its window.

A tap or Enter shows the photograph on the full screen (arrows, swipe, Escape). Closing it leaves the page where it was, with focus back on the photograph. While the passage is on screen the Tab key reaches the photograph in view; the others are reached from the viewer.

## Previews

`--ph` is one screen and `--full` the page's width, both divided back by the editor's zoom (`--sn-zoom`). The wide temple and passage are used on the guest page only; previews are phones, however wide the window round them is.

## Artwork (`public/templates/angkor-dusk/`)

Masters, Blender scenes and scripts are kept outside the repo, in `template-source/angkor-dusk-source` (see its `README.txt`).

| Picture | Source | Author | Licence |
| --- | --- | --- | --- |
| `angkor-wat-*` | [DSC 1038 00001 - Flickr - Gabriele Spalla](https://commons.wikimedia.org/wiki/File:DSC_1038_00001_-_Flickr_-_Gabriele_Spalla.jpg) | Gabriele Spalla | public domain |
| `stars` | [Night sky over National Conservation Lands](https://commons.wikimedia.org/wiki/File:February_-conservationlands15_Social_Media_Takeover-_Top_15_Places_on_National_Conservation_Lands_for_Night_Sky_Viewing_(16358792937).jpg) | Bureau of Land Management | public domain |
| `lotus-1-bud` | [Nelumbo nucifera in bud stage (7 of 7)](https://commons.wikimedia.org/wiki/File:Nelumbo_nucifera,_also_known_as_Indian_lotus_in_bud_stage_(Image_7_of_7).jpg) | Subhrajyoti07 | CC BY-SA 4.0 |
| `lotus-2-half` | [Lotus bud at Aquatic Plant Garden; 2009](https://commons.wikimedia.org/wiki/File:Lotus_bud_at_Aquatic_Plant_Garden;_2009.jpg) | TANAKA Juuyoh (田中十洋) | CC BY 2.0 |
| `lotus-3-full` | [Nelumno nucifera open flower - botanic garden adelaide2](https://commons.wikimedia.org/wiki/File:Nelumno_nucifera_open_flower_-_botanic_garden_adelaide2.jpg) | Peripitus | CC BY-SA 4.0 |
| `lotus-leaf` | [Lotus 20190607 110841](https://commons.wikimedia.org/wiki/File:Lotus_20190607_110841.jpg) | Ka23 13 | CC BY-SA 4.0 |

- The lotus photographs are cut out and retouched, and the leaf darkened. They are credited on the terms page (`angkorPhotoCredits` in `modules/legal/content.ts`); the edited pictures are shared under the same licences.
- **AI-generated (Canva):** `stone-frame`, the carved doorway, cut out, evened and tiled. The carving on the passage's pillars is the same picture. It is decoration in a Khmer style, not a record of a real carving.
- **Rendered in Blender for this design:** `clasp`, `clasp-bar`, `passage-tall`, `passage-wide`, with CC0 textures from Poly Haven (`large_sandstone_blocks_01`, `old_sandstone_02`, `monastery_stone_floor`).
- **Icons:** drawn as SVG in `icons.tsx`.
