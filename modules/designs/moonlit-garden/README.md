# Moonlit Garden (សួនក្រោមពន្លឺចន្ទ)

Premium, for weddings and engagements (templates `moonlit` and `moonlit-engagement`). A garden pond under wisteria at night. One firefly waits over the water; at a tap it flies up through the flowers, meets its reflection, and the couple's names and portrait appear in a silver crescent. At the end of the page it goes back to its branch.

## How it is built

| File | What it holds |
| --- | --- |
| `Hero.tsx`, `Scene.tsx`, `opening.css` | The pond, the wisteria, the lights, the opening (Fireflies Reveal the Names) and the crescent portrait: one scene |
| `Doors.tsx`, `Cue.tsx` | Clear doors that hold only the waiting light and the call to tap, and the second tap that skips to the last frame |
| `sections.tsx` | Headings, families, the letter, the date in its silver arc, the venue |
| `Countdown.tsx`, `Path.tsx`, `Gallery.tsx`, `Viewer.tsx`, `Reply.tsx`, `Closing.tsx` | The countdown, the lantern path (schedule), the photos and their full-screen viewer, reply and gift, the last firefly |
| `cover.tsx`, `Thumb.tsx` | The still cover (Basic plan, cover cards) and the template card |
| `Bar.tsx`, `Bar.css` | The tab bar: home, programme, photos, venue, gift and reply, with a firefly over the part in view |
| `Controls.css`, `sheet.tsx`, `Sheet.css`, `Backdrop.tsx` | The guest page's own controls, sheets and wide-screen garden |
| `art.tsx`, `icons.tsx`, `palette.ts`, `fonts.ts`, `theme.css` | Crescent, branch, petals and the light; the icon family; colours, image paths and name sizing; the English serif; the sections' grounds |

Notes:

- The scene lies in the page's first chapter, not on the doors, so the portrait that appears is the real one and nothing is swapped at the end. `opening.css` follows the hero's `data-state` (`closed`, `open`, or `still` in a preview). Without the doors (previews, Basic, after the opening) the hero simply shows its settled state, which is the base CSS.
- Keyframes for the opening are named `mg-open-*`: the second tap (or any key) finishes exactly those, then calls `skipOpening()` (`modules/guest/lib/skip-opening.ts`), which tells `GuestShell` to end the doors at once. The keyframes last 2.6 s and the doors 2.65 s (`Doors.tsx`). Change both together.
- Positions come from the variables on `.mg-geo` (`--ph` screen height, `--water` waterline, `--d` portrait). `--water` is 56% of the way down the photograph: a new pond image needs that number checked.
- `--ph` is `100cqh`, so a preview uses its own frame's height. On the guest page there is no such frame and the browser uses the small viewport height instead.
- The tab bar goes to the sections with the ids in `PLACES` (`Bar.tsx`); a section an invitation doesn't have gets no tab. The light is placed by arithmetic from `--tabs`, `--reply` and `--at` (`Bar.css`), so a new tab needs no measuring.
- While the guest page is open, the phone's own browser bar (`theme-color`) is midnight instead of the app's maroon.
- The gift sheet has "Copy image" as well as "Save image" (`chrome.sheet.copyQr`). It is hidden where the browser can't copy pictures.
- From 760 px the gift sheet puts the QR on the left and the words and buttons beside it, so it fits a short laptop window without scrolling. On phones the two buttons share a line.
- On computers the page and the sheets have a slim lilac scrollbar instead of the browser's grey one (`Controls.css` for the page, `--sheet-scroll` in `Sheet.css` for the sheets). Playwright hides scrollbars, so check them in a real browser window.
- Reflections are clipped to the pond by `.mg-pond`. They stop once the names are shown.
- Amber (`#F4CA76`) is kept for the fireflies, the lanterns and the "sent" lantern in the reply sheet.
- A cover photo wider than 1.45 to 1 is shown whole, with the crescent beside it, so nobody at the edge of a group is cut off. With no photo, the names take the crescent's place.
- `usePausedOffscreen` stops the hero's and the closing's animations while they are off screen.
- Previews show the invitation in a box narrower than the window, with its own scroll. Chapters size themselves with `cqw`, never `vw`.
- The English serif (Newsreader) has no Khmer. Khmer names use Moul.

## Artwork (`public/templates/moonlit-garden/`)

| Files | Source | Rights |
| --- | --- | --- |
| `pond-*`, `bank-760`, `last-light-*`, `garden-1600` | One garden scene generated with Canva AI for this design, then regraded in code. Not a photograph of a real place | Chongdai, under Canva's AI terms |
| `spray-left-*`, `spray-right-*`, `petal-1-64`, `petal-2-64` | [Funchal, Monte - Wisteria sinensis (Chinesischer Blauregen) IMG 1926](https://commons.wikimedia.org/wiki/File:Funchal,_Monte_-_Wisteria_sinensis_(Chinesischer_Blauregen)_IMG_1926.JPG), Hedwig Storch | CC BY-SA 3.0 |
| `branch-*`, `pressed-320`, some stems in `spray-*` | [20150426Wisteria floribunda1](https://commons.wikimedia.org/wiki/File:20150426Wisteria_floribunda1.jpg), AnRo0002. The tip is finished with buds from the photo above | CC0; tip CC BY-SA 3.0 |
| The distant stems in `spray-*` | [Wisteria sinensis (Chinese wisteria), hanging violet flower racemes (SaatPilot)](https://commons.wikimedia.org/wiki/File:Wisteria_sinensis_(Chinese_wisteria),_hanging_violet_flower_racemes_(SaatPilot).jpg), Steffen Bauer SaatPilot | CC BY 4.0 |
| The leaves in `spray-*`, `branch-*` and `pressed-320` | [Atlas roslin pl Glicynia japońska 11267 8230](https://commons.wikimedia.org/wiki/File:Atlas_roslin_pl_Glicynia_japo%C5%84ska_11267_8230.jpg), Joanna Boisse | CC BY-SA 4.0 |
| `crescent-*`, `paper-400` | Original, rendered in code | Chongdai |
| Icons, lanterns, the date's arc, water lines | Original, drawn as SVG in the code | Chongdai |

Changes made to the photos: background removed, cropped, recoloured and lit for evening. The credits are also on `/terms` (`moonlitPhotoCredits` in `modules/legal/content.ts`).

The English serif is [Newsreader](https://fonts.google.com/specimen/Newsreader) (SIL Open Font License), served by `next/font`.
