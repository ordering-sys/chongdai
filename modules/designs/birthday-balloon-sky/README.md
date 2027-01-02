# Balloon Sky (ប៉ោងប៉ោងលើមេឃ)

Premium, for birthdays only (template `birthday-balloon-sky`). One short flight in a wicker balloon basket, with a cloth rabbit for company. A satin loop lets go and two bunches of party balloons lift a cloth off the rail: behind it is the name and the photograph. The sky opens over the fields for the date, the photographs float by on balloons of their own, and the basket comes down beside a picnic quilt with a stitched cake.

The guest's own scrolling winds the flight, down and back up. Only the photographs scroll the page by themselves, while the guest rests there.

Tablets and computers keep the shared 480 px column, with the sky round it (`Backdrop.tsx`).

## How it is built

| File | What it holds |
| --- | --- |
| `pose.ts`, `Party.tsx` | The party balloons, cords and beads at any moment of the opening (the numbers, then the drawing) |
| `Basket.tsx`, `Gate.tsx`, `Doors.tsx`, `Cover.tsx` | The basket's pieces; the closed cover; the opening; the closed cover held still for previews |
| `Hero.tsx`, `World.tsx`, `Landing.tsx` | The name and portrait; the sky, clouds and fields behind the whole page; the quilt, shadow and mooring line |
| `mobile.ts`, `Gallery.tsx`, `Photographs.tsx` | The two photographs going round each other, drawn from one angle; the pinned gallery, its buttons and balloons; the colours and icons of the full-screen viewer |
| `Day.tsx`, `Countdown.tsx`, `Programme.tsx`, `Know.tsx` | The date's card; the time left on four balloons tied to it; the programme; Good to Know |
| `trip.ts`, `quality.ts` | The twitch of the loop after a whole trip; weak devices |
| `../shared/film.ts`, `reel.ts`, `quiet.ts`, `watch.ts`, `Photographs.tsx` | Shared with other designs: winding stills by the scroll; the gallery that scrolls the page by itself; what runs only on screen; finding the scroller; the full-screen viewer (its colours and icons are in this folder's `Photographs.tsx`) |
| `scene.css`, `opening.css` | Every section; the opening's time line |
| `Bar.tsx`, `Controls.css`, `sheet.tsx`, `Sheet.css`, `Thumb.tsx`, `Backdrop.tsx` | Tab bar and round buttons, the reply and gift sheets, the card, the wide background |
| `text.tsx`, `icons.tsx`, `palette.ts` | Name and headings, icons, picture paths and colours |

### Rules to keep

- **The cords are real.** What goes up above an eye comes from the tail below it. The eyes and the basket never move and nothing stretches. A bead stops just under its eye.
- The opening's times are in `TIMES` (`pose.ts`) and `opening.css`. Change them together. Its last picture is the page's first one, so keep `Gate.tsx` and `Hero.tsx` on the same sizes (`--R`, the basket's width).
- The closed cover is still: no bobbing and no confetti.
- The opening takes 2.5 s: the cloth drops right into the basket (never stops over the rabbit), the rabbit ducks, loose balloons fly past (`Flock` in `Party.tsx`) and the name springs in behind them (`bs-name-in` in `scene.css`). A second tap ends it at once.
- The countdown's balloons turn and grow round the bow together with their strings, so they never come untied. Use light balloons only: the numbers are dark.
- Never write inline styles while scrolling: the app has page-wide `:has([style])` rules. Move things with `wind()`; the element it moves has no `transform` or opacity of its own.
- The gallery stays on screen while the page is scrolled through it, about 5.6 s a photograph, down or up, whichever way the guest was going. It stops at the last (or first) one and never leaves the gallery. The guest's hand always comes first. After a choice it waits 4.5 s and goes on; Pause and Compare hold it.
- The scroll's place alone says where the two prints are. Each print is carried by its own three balloons, inside the same element, so nothing can come untied (the first version's wooden arm looked like a coat hanger and is gone).
- One party balloon goes up with each new photograph, behind the prints.
- A photograph is shown whole (never cropped in the mobile or the viewer) and nothing covers it at rest.
- The quilt's corner turns back only after the basket's base is on the grass; the mooring line goes slack at the same moment (`DOWN` in `Landing.tsx`).
- The gift QR stays still, on white.
- With less motion there is no flight: each section has its settled picture, and photographs change at once.
- It is for children and grown-ups, so the age is optional and the words never assume a child.

## Pictures (`public/templates/birthday-balloon-sky/`)

| File | Source |
| --- | --- |
| `body`, `rail`, `back`, `land`, `head`, `paws`, `ear*`, `landear*`, `eye*`, `loop`, `knot`, `b-*`, `canopy`, `lining`, `clamp`, `bead`, `rope`, `pole`, `sock`, `quilt`, `flap*` | Our own 3D models rendered in Blender |
| `daisy`, `ray` | ["Daisy Gänseblümchen Bellis perennis 01"](https://commons.wikimedia.org/wiki/File:Daisy_G%C3%A4nsebl%C3%BCmchen_Bellis_perennis_01.jpg), Norbert Nagel, CC BY-SA 3.0, cut out |
| `sky`, `wide`, `cloud*`, `bank` | Poly Haven, ["Kloofendal 48d Partly Cloudy (Pure Sky)"](https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky), CC0 |
| `meadow` | Poly Haven, ["Spaichingen Hill"](https://polyhaven.com/a/spaichingen_hill), CC0 |
| `below` | ["Aerial view of a farmland with a farmhouse"](https://wordpress.org/photos/photo/63765446bb/), Sharankrishna VP, CC0 |
| `card` | A screenshot of the open basket, without words |

The daisy is credited on `/terms` (`photoCredits` in `modules/legal/content.ts`). The two opening pictures are screenshots of the closed cover at 390 × 720. The sample photographs (`public/sample/birthday-1` to `-4`) are our own renders and show no people. Scenes, the export script (`post/export.mjs`) and the browser checks are kept outside the repository, in `template-source/balloon-sky-source`.
