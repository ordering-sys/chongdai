# First Snow (ព្រិលដំបូង)

Premium, for weddings and engagements (templates `first-snow` and `first-snow-engagement`). "A Light in the Pines": two frosted cabin doors open at a breath, the couple stand in a pine-green window beside a red amaryllis, a line of red wool runs past a snow globe that counts the days, the photographs hang behind panes that thaw as the guest comes near and freeze again on the way back, and at blue hour one window is still lit among the trees.

What is shown depends only on where the page is: every scene runs forwards going down and backwards going up. Only the things a guest meets once (the bird, the doe, the bead of meltwater, the mailbox) run by their own clock.

## How it is built

| File | What it holds |
| --- | --- |
| `scene.css` | The page's measures and every section, the still card, the tab bar |
| `opening.css` | The closed doors and the opening's time line |
| `film.ts`, `watch.ts` | The scroll film: `going` (something passing by), `wind` (a paused animation wound to a place), one shared frame loop |
| `frost.ts` | The ice on a pane: draws one moment of it on a canvas, melts under a fingertip |
| `quiet.ts`, `trip.ts` | When movement rests (off screen, under a sheet, hidden tab); the bead that is armed at the end and spent at the top |
| `Doors.tsx`, `Bird.tsx`, `Cover.tsx` | "The First Breath", the bird, the closed doors held still for previews |
| `Hero.tsx`, `Snow.tsx` | "The Cabin Window"; snow, outdoors only |
| `Globe.tsx`, `Programme.tsx` | The countdown in the snow globe's base; the wool line and its light |
| `Gallery.tsx`, `Photographs.tsx` | "The Thawing Panes" with "The Fireside Reel" in the first one, and the full-screen viewer |
| `Know.tsx` | Good to Know: the mailbox (reply) and the wrapped present (gift) |
| `Closing.tsx` | "The Last Warm Window" |
| `Bar.tsx`, `Controls.css`, `sheet.tsx`, `Sheet.css`, `Thumb.tsx` | Tab bar, music and language buttons, the reply and gift sheets, the card |
| `text.tsx`, `icons.tsx`, `palette.ts` | Names and headings, icons, image paths |

### Rules to keep

- `OPENING` in `Doors.tsx` and the time line in `opening.css` say the same times. Change both.
- The photograph in the doorway is the page's own cover photo. It is measured from the doorway to `.fs-pane-main`, so keep both boxes free of transforms until the opening is over.
- The doors are unequal on purpose: the seam stays clear of the two faces.
- Nothing may cross the photograph in the hero: no bars, no writing. The amaryllis stays at its lower right corner.
- A specimen of frost is one grey picture: its upper half is how bright the ice is, its lower half when each spot melts. The same moment gives the same picture, which is why the frost grows back along the branches it left.
- The ice of the first pane has one owner at a time, the scroll or the reel. `own()` in `Gallery.tsx` hands it over within a thumb's width.
- The reel never scrolls the page, plays by itself once, and any touch, key, wheel, hover or sheet stops it. It stays off in previews and for less motion.
- The doe's way (`WAY` in `Closing.tsx`) was measured on the film so that her hooves keep still on the snow. A new film needs a new list.
- Size with `cqw` and `--ph`, never `vw` or `vh`, in anything a preview shows. The doors are the exception (the still card replaces the measures).
- `.guest-page > .guest-one-lang:has(.fs-page)` lets the scenes be as wide as the window, on the guest page and in the tablet and computer previews.
- The gift KHQR stays on plain white, unscaled and still.

### Less motion

The doors fade, the panes are clear, the photographs of the reel change only by hand, the closing stands in its last place with the doe already there, and the snow hangs still.

## Art and licences

Work files are kept outside the repository (`template-source/first-snow-source`, with a `README.txt`).

| Picture | Source | Licence |
| --- | --- | --- |
| `amaryllis`, `bud` | "Roter Ritterstern (Hippeastrum) aus der Familie der Amaryllisgewächse" by Reneman, Wikimedia Commons | CC BY-SA 3.0 |
| `bloom` | "Red lion amaryllis 1" by Anders Lagerås, Wikimedia Commons | CC BY-SA 3.0 |
| `bough` | "Snowy spruce branch" by Rosendahl, Wikimedia Commons | Public domain |
| `bird` | Frames of "Bird feeder in the mountains of Slovakia" by Lubo Ondrasko, Wikimedia Commons | CC BY 3.0 |
| `doe`, `doe-small` | Frames of "Odocoileus-virginianus-borealis" by Captain-tucker, Wikimedia Commons | CC BY-SA 3.0 |
| `frost-a`, `still-a` | "Eisblumenfenster 3" by Christoph Waghubinger (Lewenstein), Wikimedia Commons | CC BY-SA 4.0 |
| `frost-b`, `still-b` | "Eisblumen an Doppelglasscheibe 3" by Kritzolina, Wikimedia Commons | CC BY-SA 3.0 |
| `frost-c`, `still-c` | "Frost on the window 05" by Alexandr frolov, Wikimedia Commons | CC BY-SA 4.0 |
| `frost-d`, `still-d` | "Ice crystals at window07" by Helen Filatova, Wikimedia Commons | CC BY-SA 3.0 |
| `frost-e`, `still-e` | "Ice crystals on a window, Newport, Isle of Wight, England" by ITookSomePhotos, Wikimedia Commons | CC BY-SA 4.0 |
| `frost-w`, `still-w` | "Baden-Baden-Eisblumen-02-2009-gje" by Gerd Eichmann, Wikimedia Commons | CC BY-SA 4.0 |
| `day-*`, `dusk-*` | The cabin among the trees: made with AI (Canva), then widened and recoloured | Own |
| `leaf-*`, `beam-*`, `sill`, `cap`, `latch`, `plate`, `hinge`, `globe`, `yarn`, `mailbox*`, `present-*` | Modelled and rendered for this design in Blender | Own |
| `planks`, `wool`, and the surfaces of the rendered pieces | Poly Haven | CC0 |

The photos and films were cut out, retouched and recoloured. The ones that ask for credit are listed on `/terms` (`firstSnowPhotoCredits` in `modules/legal/content.ts`).

## What needs a Khmer reader's check

These lines were written for this design and are not from an approved source.

| Line | Where | Question |
| --- | --- | --- |
| ព្រិលដំបូង | Template name ("First Snow") | Fitting as a design's name? |
| ចុចដើម្បីបើក · ចុចម្តងទៀតដើម្បីរំលង | Door button, and while they open ("Tap to open", "Tap again to skip") | Natural? |
| ថ្ងៃមង្គល · អនុស្សាវរីយ៍ · ទីកន្លែង · ព័ត៌មានគួរជ្រាប | Headings ("The day", "Moments", "The venue", "Good to Know") | Right tone towards elders? |
| លេងរូបភាព · ផ្អាក · លេងម្តងទៀត | The reel's buttons, for screen readers | Clear? |
| ផ្កាអាម៉ារីលីស · ក្តាន់ញី | Photo credits on `/terms` | Common names of the amaryllis and the doe? |
