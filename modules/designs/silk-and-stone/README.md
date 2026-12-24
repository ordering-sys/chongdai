# Silk & Stone (សូត្រ និង សិលា)

Premium, for weddings and engagements (templates `silk-stone` and `silk-stone-engagement`). A small courtyard of honed marble and pale plaster in morning sun. Two marble walls slide apart on the couple's portrait in a stone arch, with one length of silk and one white anthurium beside it. The photographs hang on marble panels that the guest slides along a bronze rail.

One detail runs through the page: the **seam** between the two walls. It opens the cover, is pressed into the letter, cuts through the date, becomes the edge the photographs slide on, and ends as a fine line between the two names. Keep decoration this sparse: bronze is only ever hardware, and terracotta marks only the selected photo in the index.

## How it is built

| File | What it holds |
| --- | --- |
| `scene.css` | The courtyard, the walls and the opening (The Sliding Walls), with its time line |
| `Hero.tsx`, `Silk.tsx` | The first section: the portrait in its arch, the silk and its breeze |
| `Walls.tsx`, `Cue.tsx`, `Doors.tsx` | The two marble walls, the words on them, and the tap that skips the opening |
| `useFold.ts` | The band of light when the guest comes back to the top (A Fold of Light) |
| `watch.ts`, `Reveal.tsx`, `reveal.css` | Section reveals that replay in both directions, and the seam |
| `Letter.tsx`, `DateWall.tsx`, `Countdown.tsx`, `Schedule.tsx`, `Venue.tsx`, `Reply.tsx`, `Closing.tsx` | The letter, the date across the seam, the countdown, the engraved programme, the venue, reply and gift, and the courtyard at dusk (The Empty Courtyard) |
| `Gallery.tsx`, `screen.css` | The photographs on their rail (The Sliding Screen), the index, and the single mounted photo |
| `Photographs.tsx` | The photo the guest chose, and the full-screen viewer |
| `cover.tsx`, `Thumb.tsx` | The still cover (Basic plan, cover cards) and the template card |
| `Bar.tsx`, `Bar.css`, `Controls.css` | The olive tab bar with its bronze slide, the language and music buttons |
| `sheet.tsx`, `Sheet.css`, `Backdrop.tsx` | The reply and gift sheets, and the courtyard carried on beside the column on wide screens |
| `text.tsx`, `icons.tsx`, `palette.ts`, `fonts.ts`, `theme.css` | Headings and lines of text, the icon family, colours, image paths and name sizing, the English serif, stone, paper and buttons |

Notes:

- The courtyard is one scene of 1080 x 1920 units in the page's first section, not on the doors. `--u` is one unit, and each layer has its place (`--x`, `--y`, `--w`) in `scene.css`. The walls only cover it, so the portrait that appears is the real one and never moves or changes its crop.
- The scene grows with the window's height, but never wider than 1.218 times the column (`--sw`), where the silk and the flower are still whole. In a taller window its floor runs on below in one flat colour, sampled from the shaded floor. The wide picture beside the column (`.ss-beyond`) takes its size from the same measures, so the line between wall and floor is one line across the window. If `yard-wide-1920` is ever drawn again, keep that line at 0.5817 of its height.
- The opening is timed in two places that must change together: `opening` in `Doors.tsx` (the shared doors move the panels) and the `ss-open-*` keyframes in `scene.css`. A second tap or any key finishes exactly those keyframes, then calls `skipOpening()`.
- `data-state` on the first section is `closed`, `open` or `still` (previews). The settled look is the base CSS, so nothing depends on an animation having run.
- The two walls show one picture at twice their width, which is why the vein is unbroken at the seam. Never scale a wall or give each side its own picture.
- A cover photo wider than 1.2 to 1 is shown whole in a broad recess instead of the arch. With no photo, or one that fails to load, the names stand inside the arch with the anthurium under them.
- The gallery places every panel from two numbers on `.ss-opening`: `--at` (how far the front panel has slid) and `--seat` (which panel sits in the middle). A finger changes only `--at`, which keeps the photo behind perfectly still. Panels are never scaled.
- Only a clearly sideways drag moves a panel. Vertical swipes, also ones that start on the grip, scroll the page (`touch-action: pan-y pinch-zoom`). Nothing in the gallery listens to the wheel or to scrolling. A click is ignored only when it comes from the drag that just ended (`letGo` in `Gallery.tsx`), so a key press or a tap right after a drag still works.
- The chosen photo is state in `PhotographsProvider`, above the whole page, so language, sheets, resizing and scrolling can't reset it. Never remount the gallery to replay a reveal.
- A photo that would lose more than a fifth of itself to the mount's opening is shown whole on the marble.
- The return light is made ready only when the whole first section has left the screen, and plays once on the way back. It is drawn under the portrait, so it never crosses a face.
- The silk moves with a small WebGL warp of its own picture, only while on screen and only with motion allowed. Without WebGL the picture is simply still.
- The page uses the app's Lenis (`scroll: { lerp: 0.085, wheelMultiplier: 0.9 }` in `index.ts`). Never add a second one.
- `--step` in `scene.css` is the height of the tab bar: the walls' bronze track stands exactly on it. Change both together.
- The gift KHQR stays on plain white, unscaled and still. After any change in `Sheet.css`, scan a screenshot of the sheet.
- The invitation has no field for a photo of the venue, so the venue section shows the words, the directions and the map only.
- Buttons and grounds sit in `@layer components`, so Tailwind utilities win. Sections size themselves with `cqw`, never `vw`, because previews are narrower than the window. The doors are the one exception: they are a fixed box (`.ss-geo-doors`). The screen's height is `100cqh` divided back by the zoom of the editor's and the pay screen's phone frame (`--sn-zoom`), or the first screen would end two thirds of the way down that frame.
- The English serif (Marcellus) has no Khmer. Khmer names use Moul.
- **The Khmer name needs a native reader's check.** សូត្រ is silk, but the same word also means to recite; សិលា is a formal word for stone.

## Artwork (`public/templates/silk-and-stone/`)

| Files | Source | Rights |
| --- | --- | --- |
| `yard-*`, `yard-wide-1920`, `arch-*`, `recess-1260`, `niche-568`, `shade-780`, `dusk-*`, `thumb-*` | Original scenes, rendered in code. Not photographs, and not a real place | Chongdai |
| `silk-375`, `pull-260`, `pull-shadow-260`, `rail-768`, `track-768`, `paper-640` | Original, rendered in code | Chongdai |
| `slab-*`, `marble-800`, `limestone-800`, `plaster-800` | [ambientCG](https://ambientcg.com/) Marble004, Marble015, Plaster001 and Plaster002, relit and recoloured. The vein on `slab-*` is drawn | CC0 |
| `anthurium-580`, `bloom-240`, `impression-300` | [White Anthurium (21205461920)](https://commons.wikimedia.org/wiki/File:White_Anthurium_(21205461920).jpg), Mustang Joe | CC0 |
| `leaf` | [Anthuriom andraeanum hybr IP0905001](https://commons.wikimedia.org/wiki/File:Anthuriom_andraeanum_hybr_IP0905001.jpg), Leo Michels | CC0 |
| `side-440` | [Anthurium andraeanum album, Yercaud](https://commons.wikimedia.org/wiki/File:Anthurium_andraeanum_album-yercaud-salem-India.JPG), Yercaud-elango | CC BY-SA 4.0 |
| Icons, embossed lines | Original, drawn as SVG and CSS in the code | Chongdai |

Changes made to the photos: background removed, cropped, the spadix of the first one recoloured from red to cream, and its short stem drawn on into the vase with the photographed stem's own surface. `impression-300` is that bloom turned into relief. The scenes `dusk-*` and `thumb-*` also contain the first bloom. The CC BY-SA credit is also on `/terms` (`silkStonePhotoCredits` in `modules/legal/content.ts`), and `side-440` itself stays under that licence.

The English serif is [Marcellus](https://fonts.google.com/specimen/Marcellus) (SIL Open Font License), served by `next/font`.
