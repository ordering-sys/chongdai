# Sapphire Night (រាត្រីត្បូងនីល)

Premium, for engagements and weddings. One moon over a blue marble palace, told as a film the guest scrolls, down and up. Every picture on the page is worked out from where the page is, so stopping anywhere leaves a whole picture and scrolling back up runs it backwards.

| Scene | Files | What it does |
| --- | --- | --- |
| The Midnight Jewel (doors) | `Doors.tsx`, `DoorsFront.tsx`, `Doors.css` | One sapphire clasps the pulls. A tap opens the doors (3.2 s) and the sapphire rises into the crown over the portrait. A second tap or any key skips. |
| The Sapphire Crown (portrait) | `Hero.tsx`, `Portrait.tsx`, `heroFilm.ts` | The cover photo, whole, in a gold and pearl frame. Without a photo, the names on velvet. |
| Letter, date, programme | `Letter.tsx`, `DateDial.tsx`, `Countdown.tsx`, `Programme.tsx`, `Thread.tsx` | The frame's light goes on along one engraved line. |
| The Moonlight Staircase | `Hall.tsx`, `Palace.tsx`, `palaceFilm.ts` | The camera goes in between the arches. Left out when there are no photographs. |
| The Sapphire Prism (gallery) | `Prism.tsx`, `Photographs.tsx`, `prismFilm.ts`, `facets.ts` | See below. |
| Venue, reply, gift | `Venue.tsx`, `Reply.tsx`, `Gift.tsx` | The reply lies in an envelope that closes only after the reply has been saved. Only the lid of the gift box moves, never the QR code. |
| The Eternal Sapphire (closing) | `Closing.tsx`, `closeFilm.ts` | Two halves of a sapphire become one heart. |

`film.ts` holds what every scene shares: reading the scroll once a frame, and easing. After a whole trip down and back to the top the crown answers with one glint (`trip.ts`), once per trip.

## The gallery

Eight bevels of cut stone close round one window. For each photograph the upper and lower bevels part (0 to 18% of its turn), the side ones follow (to 32%), it stands whole and clear (to 82%), then the bevels come in over its edges and a line of light changes it for the next one. A photograph is never cropped, tinted or blurred, and one is always in the window. The last stays open.

- One photograph: already open. No photographs: no gallery and no staircase.
- A tap, or Enter, shows the photograph on the full screen: arrows, swipe, enlarge, Escape. Closing it leaves the page exactly where it was, with focus back on the photograph.
- The stone's size comes from the screen, never from the photographs loaded so far, or the way back would not match the way down.

## Motion controls

- Timings are constants at the top of each `*Film.ts`: `ROUND`, `COVERED`, `GLINT` (hero), `FAR`, `WAY` (palace), `FIRST`, `UPPER`, `SIDES`, `CLEAR`, `SHUT`, `TAIL` (prism), `ONE` (closing). The opening's are in `Doors.css` and `Doors.tsx`.
- Smooth scrolling belongs to the guest page (`scroll` in `index.ts`: lerp 0.085, wheel 0.9). No scene listens to the wheel or holds the page.
- A scene is only held while it has `data-film`. Without it (reduced motion, no canvas, before React, no JavaScript) everything stands settled and the photographs are a readable column.
- On a phone held sideways each scene is as low as the screen, and the words stand beside the picture.
- `scene.css` picks the wide palace only on the guest page. Previews are phones, however wide the window round them is.

## Artwork (`public/templates/sapphire-night/`)

Masters, Blender scripts and the export script are kept outside the repo, in `template-source/sapphire-night-source` (see its `README.txt`).

- **Rendered in Blender for this design:** the sapphires, both heart halves and their setting, the frame (`rim`), the dial, the cut crystal, the palace (`tall-*` for phones, `wide-*` for wide screens, each part its own layer), the gift box and the envelope.
- **Kept from before:** the carved doors (`kbach-doors`), and the gold crest, cut out of the old plaque.
- **Textures, CC0:** Poly Haven (`kloppenheim_07_puresky`, `photo_studio_01`, `velour_velvet`, `crepe_satin`, `marble_01`) and ambientCG (`Marble023`, `Paper001`).
- **Icons:** drawn as SVG in `icons.tsx`.

`rim.webp` is stretched to any length with `border-image`, so its sides are evened out on export (`evenRim`). A plain render would show joints.

### Its flower: blue water lily (ព្រលឹត)

Photographs from Wikimedia Commons, cut out, their violet petals turned to blue, the leaf darkened. They are credited on the terms page (`sapphirePhotoCredits` in `modules/legal/content.ts`); the edited pictures are shared under the same licences.

| Picture | Photo | Author | Licence |
| --- | --- | --- | --- |
| `lily-wide`, `thumb-lily` | [Nymphaea nouchali var. caerulea 1DS-II 1-C4131](https://commons.wikimedia.org/wiki/File:Nymphaea_nouchali_var._caerulea_1DS-II_1-C4131.jpg) | SAplants | CC BY-SA 4.0 |
| `lily-stem` | [Nymphaea caerulea-20091014-RM-115358](https://commons.wikimedia.org/wiki/File:Nymphaea_caerulea-20091014-RM-115358.jpg) | Ermell | CC BY-SA 4.0 |
| `lily-open` | [Nymphaea nouchali](https://commons.wikimedia.org/wiki/File:Nymphaea_nouchali.JPG) | Benutzer:Callipides | CC BY-SA 2.0 DE |
| `lily-pad` | [Egyptian Museum - Lotus petal](https://commons.wikimedia.org/wiki/File:Egyptian_Museum_-_Lotus_petal.JPG) | Daniel Mayer | CC BY-SA 4.0 |
