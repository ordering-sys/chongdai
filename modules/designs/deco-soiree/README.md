# Deco Soirée (រាត្រីអាតដេកូ)

Premium, for weddings and engagements (templates `deco-soiree`, `deco-soiree-engagement`), one evening at a 1920s ballroom. A lift of brushed gold opens on the couple's portrait in a stepped arch. After the ivory invitation the view rises **through the open middle of a crystal chandelier** and looks down on the floor, where the dancers part and the date stands between them. The photographs are changed over between two lanterns, and the evening ends on the roof over the city at night.

The guest's own scrolling winds all of it, down and back up. For an engagement two callas in black vases stand beside the arch.

Tablets and computers keep the shared 480 px column, with the ballroom's walls round it (`Backdrop.tsx`). Only a phone on its side has the whole window.

## How it is built

| File | What it holds |
| --- | --- |
| `Ascent.tsx` | The chandelier scene: three views (balcony, looking up, from above) and how each layer moves |
| `FloorDate.tsx` | The day in the floor |
| `palette.ts` | Image paths, the theme's colours as variables |
| `film.ts`, `quiet.ts`, `watch.ts`, `reel.ts`, `trip.ts`, `quality.ts` | Winding stills by the scroll; what runs only on screen; finding the scroller; the self-scrolling gallery; the greeting after a whole trip; weak devices |
| `Doors.tsx`, `Lift.tsx`, `Cover.tsx` | The opening; the leaves, lamps, plaque and button; the closed lift held still for previews |
| `Hero.tsx`, `Day.tsx`, `Programme.tsx`, `Evening.tsx` | The portrait; the counter; the programme; the dim hall behind a stretch of reading |
| `Gallery.tsx`, `Photographs.tsx` | The projection booth and the full-screen viewer |
| `Know.tsx`, `Closing.tsx` | Good to Know; the roof |
| `scene.css`, `opening.css`, `motion.css` | Every section; the lift and its time line; what arrives with the scroll |
| `Bar.tsx`, `Controls.css`, `sheet.tsx`, `Sheet.css`, `Thumb.tsx`, `Backdrop.tsx` | Tab bar, music and language buttons, the reply and gift sheets, the card, the wide background |
| `text.tsx`, `icons.tsx` | Names and headings, icons |

### The ballroom

All layers come from one 3D room, so their sizes belong together. Heights are metres over the floor.

- `hall`, `lamp`, `rail`: one camera on the balcony. `ceiling`: looking straight up from 2.9 m.
- `ring0`–`ring2`: the chandelier's rings at 4.25, 4.85 and 5.4 m under that camera, drawn at 1/2.2, 1/3.2 and 1/3.8 of the view's height.
- `floor`, `crown`: looking straight down from 10.35 m. One metre of the floor is 6.2% of the view's height.
- `dance`: 36 poses in a 6 × 6 sheet, each 7 m high. The feet stay where they were set down, so the sheet must not be moved over the floor.
- `RINGS`, `CEILING`, `CROWN`, `FLOOR` in `Ascent.tsx` are the distances that make each layer grow at its true pace. Change them only with the renders.

### Rules to keep

- Never write inline styles while scrolling: the app has page-wide `:has([style])` rules. Move things with `wind()`; the element it moves has no `transform` or opacity of its own.
- The opening's times are in `OPENING` (`Doors.tsx`), `opening.css` and the first view's arrival in `motion.css`. Change them together.
- The seven lamps carry no numbers, so no real floor of a building is named.
- No couple photo on the closed lift. The cover must not look like our other covers: no flowers in the corners, no lock in the middle, no rectangular button.
- The dancers are only ever seen from far away.
- Words stand on ivory paper or plain lacquer. The date in the floor repeats the date panel, so screen readers skip it.
- A photograph is shown whole, and nothing covers it at rest. A number puts a photograph in the gate; only "Show photo" puts it on the screen.
- The gallery scrolls by itself by moving the page in Lenis's frame loop (`reel.ts`). Any wheel, touch, key, sheet, viewer or hidden tab stops it at once.
- The gift QR stays still, on white.
- With less motion the chandelier scene is one settled picture of the floor with the date, and the photographs also lie in a grid.

## Pictures (`public/templates/deco-soiree/`)

| File | Source |
| --- | --- |
| `hall`, `lamp`, `rail`, `ceiling`, `ring*`, `floor`, `crown`, `around`, `card` | Our own 3D room rendered in Blender |
| `dance`, `pair*`, the dancers in `hall` | Rendered from Blender Studio's "Human Base Meshes" (CC0), with our own clothes and poses |
| `leaf-*`, `lintel`, `needle`, `call-*`, `arch`, `screen`, `projector`, `camera`, `ledge`, `arm`, the vases | Our own 3D models rendered in Blender |
| `calla` | ["Calla Lily or Arum Lily (Zantedeschia aethiopica)"](https://commons.wikimedia.org/wiki/File:Calla_Lily_or_Arum_Lily_(Zantedeschia_aethiopica).jpg), Godwin Borg, CC BY-SA 4.0, cut out |
| `calla-back` | ["Calla lily (Zantedeschia aethiopica), Parque do Monteiro-Mor, Lisbon, Portugal julesvernex2"](https://commons.wikimedia.org/wiki/File:Calla_lily_(Zantedeschia_aethiopica),_Parque_do_Monteiro-Mor,_Lisbon,_Portugal_julesvernex2.jpg), Jules Verne Times Two, CC BY-SA 4.0, cut out, on the stem of `calla` |
| `calla-lying` | ["Alismatales - Zantedeschia aethiopica - 3"](https://commons.wikimedia.org/wiki/File:Alismatales_-_Zantedeschia_aethiopica_-_3.jpg), Emőke Dénes, CC BY-SA 4.0, cut out |
| `city` | ["Phnom Penh (33497766118)"](https://commons.wikimedia.org/wiki/File:Phnom_Penh_(33497766118).jpg), Avec un sac sur le dos, CC BY 2.0, cropped and recoloured |

The photographs are credited on `/terms` (`photoCredits` in `modules/legal/content.ts`). The four opening pictures are screenshots of the closed lift at 390 × 720. Scenes, the export script (`post/export.mjs`) and the browser checks are kept outside the repository, in `template-source/deco-soiree-source`.
