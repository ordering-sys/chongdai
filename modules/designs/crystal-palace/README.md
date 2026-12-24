# Crystal Palace (វិមានគ្រីស្តាល់)

Premium, for weddings and engagements (templates `crystal` and `crystal-engagement`). A private glass ballroom at dusk. One lit pendant waits under a dark chandelier; at a tap the light climbs its thread, wakes the candles from the middle outward, crosses the marble floor and shows the couple in a diamond-cut, eight-sided frame with a white gardenia at its corner.

## How it is built

| File | What it holds |
| --- | --- |
| `Hero.tsx`, `Scene.tsx`, `opening.css` | The hall, the chandelier, the opening (The First Light) and the portrait: one scene |
| `Doors.tsx`, `Cue.tsx` | Clear doors that hold only the waiting pendant and the call to tap, and the second tap that skips to the last frame |
| `sections.tsx` | Headings, the letter with cut corners, the families, the date stone, the venue |
| `Countdown.tsx`, `Schedule.tsx`, `Reply.tsx`, `Closing.tsx` | The countdown, the programme on a crystal strand, reply and gift, the last chandelier |
| `Gallery.tsx`, `gallery-rows.ts`, `Gallery.css`, `Viewer.tsx` | The mirror hall: a wall of bevelled glass panes, how its rows are chosen, its glass, and the full-screen viewer |
| `cover.tsx`, `Thumb.tsx` | The still cover (Basic plan, cover cards) and the template card |
| `Bar.tsx`, `Bar.css` | The tab bar: home, programme, photos, venue, gift and reply, with a cut stone over the part in view |
| `Controls.css`, `sheet.tsx`, `Sheet.css`, `Backdrop.tsx` | The guest page's own controls, sheets and wide-screen hall |
| `art.tsx`, `icons.tsx`, `palette.ts`, `fonts.ts`, `theme.css` | Chandelier, pendant, frame and flowers; the icon family; colours, image paths, lamp positions and name sizing; the English serif; cut corners, buttons and the sections' grounds |

Notes:

- The scene lies in the page's first chapter, not on the doors, so the portrait that appears is the real one and nothing is swapped at the end. `opening.css` follows the hero's `data-state`: `closed`, `open`, `still` (previews) or `sealed` (the still cover). Without the doors the hero shows its settled state, which is the base CSS.
- Keyframes for the opening are named `cp-open-*`: the second tap (or any key) finishes exactly those, then calls `skipOpening()` (`modules/guest/lib/skip-opening.ts`). The keyframes last 2.7 s and the doors 2.76 s (`Doors.tsx`). Change both together.
- Positions come from the variables on `.cp-geo`: `--ph` screen height, `--cw` chandelier width, `--cb` its lowest point, `--fw` and `--ft` the frame's width and top, `--pt` the waiting pendant. On small screens the pendant hangs higher so a long guest name never touches it.
- The dark and the lit chandelier are the same picture graded twice, in one box, so they always line up. Each flame stands on a wick listed in `LAMPS` (`palette.ts`), measured on the picture: a new chandelier needs those points checked.
- Cut corners are `.cp-plate` (panels) and `.cp-btn` (buttons) in `theme.css`: `--cut`, `--edge`, `--fill` and `--w`. A clipped box can't show an outline outside itself, so its focus ring goes inside. Both sit in `@layer components`, so Tailwind utilities win.
- The gift KHQR's white card is laid over the silver frame (`position: relative` in `Sheet.css`), because the shared sheet draws the frame first. Without it the frame's white covers the code. After any change there, scan a screenshot of the sheet.
- Champagne light (`#F5D7A1`) is kept for the lamps, their reflections and the "sent" crystal in the reply sheet.
- The shade under the names (`.cp-shade`) keeps the type at 4.5:1 or more on the lit floor. It opens again below the date, so the marble's reflections show.
- A cover photo wider than 1.45 to 1 is shown whole in a wide frame, so nobody at the edge of a group is cut off. With no photo, or one that fails to load, the names and a gardenia take its place.
- The mirror hall: every pane has its photo's own shape. `rowsOf` sets the photos in rows, in the host's order: two side by side at one height, a wide one across the wall, or an upright one between two mirrors that show the hall. Choosing a pane opens the photo whole under its row, and the panes become a narrow index of six in a row. They stay the same buttons, so focus and reading order hold. The page moves only as far as needed to show the photo, and "All photographs", Escape or the same pane puts the wall and the page back.
- In that change only the glass edges move (`.cp-edges`, 620 ms): the photo lies still at its final size and is uncovered by a `clip-path` that follows them. With reduced motion it is instant.
- A pane's edge is one picture (`pane-720.webp`) used as a border image and cut in exact quarters; `--m` is its corner size. Panes are rounded to whole pixels, or the joins show as hairlines. A pane must be at least `2 * --m` wide and high.
- The page scrolls natively (`scroll: { native: true }` in `index.ts`): no Lenis on the guest page. Tabs glide with CSS (`Bar.css`), so code that must jump passes `behavior: "instant"`. The host's previews keep their own Lenis box, like every design's.
- The tab bar goes to the sections with the ids in `PLACES` (`Bar.tsx`); a section an invitation doesn't have gets no tab.
- `usePausedOffscreen` stops the hero's and the closing's animations while they are off screen.
- Previews show the invitation in a box narrower than the window, with its own scroll. Chapters size themselves with `cqw`, never `vw`.
- The English serif (Bodoni Moda) has no Khmer. Khmer names use Moul. Its optical size is set by hand (`--opsz`): the hairlines vanish at small sizes otherwise.
- The tick, cross, download and copy marks inside the shared sheets are the app's own icons.

## Artwork (`public/templates/crystal-palace/`)

| Files | Source | Rights |
| --- | --- | --- |
| `ballroom-*` | One empty glass hall generated with Canva AI for this design, then regraded in code (dusk, lit, softened, wide). Not a photograph of a real place | Chongdai, under Canva's AI terms |
| `chandelier-*`, `chandelier-lit-*` | [Chandelier about 1700 - Getty collection 88.DH.17](https://commons.wikimedia.org/wiki/File:Chandelier_about_1700_-_Getty_collection_88.DH.17.jpg), J. Paul Getty Museum | Getty Open Content, no restrictions |
| The bloom in `gardenia-420/860`, `gardenia-stem-560`, `gardenia-bloom-220`, `gardenia-pressed-380` | [Gardenia Jasminoides](https://commons.wikimedia.org/wiki/File:Gardenia_Jasminoides.jpg), KimLNo | CC BY-SA 4.0 |
| The leaves in the same files, `petal-1-72`, `petal-2-72` | [Gardenia jasminoides Double-flowered side](https://commons.wikimedia.org/wiki/File:Gardenia_jasminoides_Double-flowered_side.JPG), Alpsdake | CC BY-SA 3.0 |
| The bud in `gardenia-stem-560` | [Gardenia jasminoides 1DS-II 2-6065](https://commons.wikimedia.org/wiki/File:Gardenia_jasminoides_1DS-II_2-6065.jpg), SAplants | CC BY-SA 4.0 |
| `gardenia-emboss-360` | Original gardenia relief, drawn and lit in code | Chongdai |
| `portrait-frame-*`, `date-frame-600`, `mount-480`, `pendant-*`, `prism-*`, `flame-48`, `pane-720`, `stone-108` | Original, rendered in code | Chongdai |
| `marble-720`, `ledge-1080`, `paper-400` | Original stone and paper, made in code | Chongdai |
| Icons, rules, the crystal strand | Original, drawn as SVG and CSS in the code | Chongdai |

Changes made to the photos: background removed, cropped, joined and recoloured; the chandelier's candles are relit in code. The Creative Commons credits are also on `/terms` (`crystalPhotoCredits` in `modules/legal/content.ts`).

The English serif is [Bodoni Moda](https://fonts.google.com/specimen/Bodoni+Moda) (SIL Open Font License), served by `next/font`.
