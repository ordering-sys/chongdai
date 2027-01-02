# Love Express (រថភ្លើងស្នេហា)

Premium, for weddings only (template `love-express`), "Two seats by the window". A pocket watch ticks beside the couple's ticket on the closed carriage doors. On the tap the conductor punches the ticket, the doors slide into the walls, and the land begins to go by. The page is one journey behind one mahogany window: rain that clears over the rice fields, **out through the glass to see the whole train cross a steel bridge**, in again to the photographs in their window seats, and at sunset the wedding pavilion, where night falls and the train goes away into the mountains.

The guest's own scrolling winds all of it, down and back up. Nothing says that guests must travel by train, buy a ticket or reserve a seat.

Tablets and computers keep the shared 480 px column, with the carriage wall round it (`Backdrop.tsx`). Only a phone on its side has the whole window.

## How it is built

| File | What it holds |
| --- | --- |
| `Journey.tsx` | The view outside: four real landscapes cut into layers, behind the whole page, and how each layer moves |
| `palette.ts` | Image paths, the theme's colours as variables |
| `film.ts`, `quiet.ts`, `watch.ts`, `reel.ts`, `trip.ts`, `quality.ts` | Winding stills by the scroll; what runs only on screen; finding the scroller; the self-scrolling gallery; the greeting after a whole trip; weak devices |
| `Doors.tsx`, `Ticket.tsx`, `Cover.tsx`, `effects.ts` | The opening; the door, watch and ticket; the closed doors held still for previews; the three sounds, made in the browser |
| `Hero.tsx`, `Day.tsx`, `Programme.tsx` | The portrait on the sill; the date and the drum counter; the split-flap timetable |
| `Gallery.tsx`, `Photographs.tsx` | The Window Seats and the full-screen viewer |
| `Know.tsx`, `Closing.tsx` | Good to Know; the farewell |
| `scene.css`, `opening.css`, `motion.css` | Every section; the doors and the opening's time line; what arrives with the scroll |
| `Bar.tsx`, `Controls.css`, `sheet.tsx`, `Sheet.css`, `Thumb.tsx`, `Backdrop.tsx` | Tab bar, music and language buttons, the reply and gift sheets, the card, the wide background |
| `text.tsx`, `icons.tsx` | Names and headings, icons |

### The views outside

| Scene | Layers, far to near | Where (`data-ride`) |
| --- | --- | --- |
| `morning` | `morning`, `field` | First scene. The first quarter goes by on its own as the doors open |
| `fields` | `fields`, rain or sun on the glass | Invitation, date and schedule |
| `bridge` | `valley`, `bridge`, `steam`, `train`, `trees` | The empty stretch after the schedule (`.lx-bridge`, 2.6 screens) |
| `evening` | `dusk`; over it `night`, `steam`, `train-night` | `dusk`: venue and Good to Know. `night`: the farewell |

Only the place on the page says where the layers stand, so a jump from a tab is right at once and everything runs backwards on the way up. It is photographs that slide, not a film: an earlier version played 210 rendered frames, which looked drawn and needed many more files.

### Rules to keep

- The bridge, train and steam are rendered without perspective and to one scale, so the train can slide along the deck. Their places in `scene.css` and the slope in `cross` (Journey.tsx) belong together: render them again with the same camera (`art/layers.py`) or measure them again.
- `dusk` and `night` are one photograph with the same crop: night only fades in over sunset. Change both together.
- A scene's pictures are fetched when it is near, or one scene after the other once the doors are open. `data-src` holds the address until then.
- Never write inline styles while scrolling: the app has page-wide `:has([style])` rules. Move things with `wind()`; the element it moves has no `transform` or opacity of its own.
- The opening's times are in `OPENING` and `PUNCH` (`Doors.tsx`) and in `opening.css`. Change them together. There is no cut between it and the page: behind the doors stands the page's own first scene.
- The hole is a real hole (a mask): the view shows through it. The same hole is on the stub, the tab bar's marker and the last ticket.
- No couple photo on the closed doors. The cover must not look like our other covers: no flowers in the corners, no round lock in the middle, no rectangular button.
- Words stand on ticket stock, enamel or leather, never on the view.
- The sound switch on the cover is off by default and only covers the three short sounds of the opening. Music keeps its own button.
- A photograph is shown whole, and nothing covers it at rest. Exactly half way the coming one takes over the number and the viewer.
- The gallery scrolls by itself by moving the page in Lenis's frame loop (`reel.ts`). Any wheel, touch, key, sheet, viewer or hidden tab stops it at once.
- `ScheduleItem` has no day, so the timetable never shows day headings.
- The gift QR stays still, on white.
- With less motion each scene is one settled picture, the bridge is one screen, and the gallery is a plain row of changes.

## Pictures (`public/templates/love-express/`)

| File | Source |
| --- | --- |
| `morning`, `field`, `glass` | ["Green paddy fields with fog, mountains and faint clouds at sunset in Vang Vieng"](https://commons.wikimedia.org/wiki/File:Green_paddy_fields_with_fog,_mountains_and_faint_clouds_at_sunset_in_Vang_Vieng.jpg), Basile Morin, CC BY-SA 4.0 |
| `fields` | ["Tortuous dirt road in wet paddy fields and green hills in Vang Vieng, Laos"](https://commons.wikimedia.org/wiki/File:Tortuous_dirt_road_in_wet_paddy_fields_and_green_hills_in_Vang_Vieng,_Laos.jpg), Basile Morin, CC BY-SA 4.0 |
| `valley`, `trees`, `card` | ["Karst mountains colorful clouds and mist at sunrise from the top of Mount Nam Xay Vang Vieng Laos"](https://commons.wikimedia.org/wiki/File:Karst_mountains_colorful_clouds_and_mist_at_sunrise_from_the_top_of_Mount_Nam_Xay_Vang_Vieng_Laos.jpg), Basile Morin, CC BY-SA 4.0, cut into layers; `card` also has our bridge and train |
| `strip`, the windows in `around` | ["Water reflection of karst mountains at golden hour in Vang Vieng Laos (panoramic)"](https://commons.wikimedia.org/wiki/File:Water_reflection_of_karst_mountains_at_golden_hour_in_Vang_Vieng_Laos_(panoramic).jpg), Basile Morin, CC BY-SA 4.0 |
| `dusk`, `night` | ["Wooden walkway leading to a hut with straw roof in front of karst mountains at sunset, Vang Vieng, Laos"](https://commons.wikimedia.org/wiki/File:Wooden_walkway_leading_to_a_hut_with_straw_roof_in_front_of_karst_mountains_at_sunset,_Vang_Vieng,_Laos.jpg), Basile Morin, CC BY-SA 4.0, with our pavilion in the place of the hut; `night` is the same photo darkened, with drawn stars |
| `bridge`, `train`, `train-night`, the pavilion, the wall of `around` | Our own 3D models rendered in Blender |
| `steam` | Made by program |
| `frame`, `door-*`, `clip`, `watch`, `hand-*`, `punch-*`, `rings`, `vase`, `lamp`, `seat` | Our own 3D models rendered in Blender |
| `wood`, `leather` | Poly Haven "Rosewood Veneer 1" and "Leather White" (CC0), recoloured |
| `paper`, `ticket` | ambientCG "Paper001" (CC0), recoloured |
| `drops` | Drawn by program |
| `lily` | ["Convallaria majalis inflorescence - Keila"](https://commons.wikimedia.org/wiki/File:Convallaria_majalis_inflorescence_-_Keila.jpg), Ivar Leidus, CC BY-SA 4.0, cut out |
| `pressed` | ["Convallaria majalis 0002"](https://commons.wikimedia.org/wiki/File:Convallaria_majalis_0002.JPG), H. Zell, CC BY-SA 3.0, cut out, flattened and recoloured |

The Blender scenes also use Poly Haven surfaces and skies (CC0). The photographs that ask for credit are listed on `/terms` (`photoCredits` in `modules/legal/content.ts`). The two opening pictures are screenshots of the closed doors at 390 × 720. Scenes, scripts the photo cutting (`post/scenes.mjs`) and the browser checks are kept outside the repository, in `template-source/love-express-source`.
