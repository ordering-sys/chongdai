# Butterfly Waltz (របាំមេអំបៅ)

Premium, for weddings and engagements (templates `butterfly-waltz` and `butterfly-waltz-engagement`). Two sheets of handmade paper, laced together with silk thread, carry a heart of 230 paper butterflies. A living butterfly in its middle is the lock. It leaves, the heart flies apart after it and shows the couple's names, the thread slips out, and the sheets open on the page's own meadow, where nine butterflies close a wreath round the portrait. A sealed letter opens as a butterfly leaves its seal, a bud marks each part of the programme, photographs change between two enormous translucent wings, and two butterflies fly off together into the low sun.

One meadow lies behind the whole page, in three lights: **morning** (aqua, dew), **midday** (from the date on) and a **golden afternoon** (from the venue on). Only the place on the page decides, so the light runs back the same way, and it is right after a jump from a tab.

The two butterflies are equals. Never call one of them the bride or the groom, and claim no belief or ceremony about them.

Tablets and computers keep the shared 480 px column, with the wide meadow round it in the same light (`Backdrop.tsx`). Only a phone on its side has the whole window.

## How it is built

| File | What it holds |
| --- | --- |
| `scene.css` | The page's measures and every section, the still card, the tab bar |
| `opening.css` | The closed doors and the time line of the opening |
| `motion.css` | The wreath's arrival, what sways by itself, what arrives with the scroll |
| `Butterfly.tsx`, `butterfly.css` | One butterfly: two wings that turn about the body, in two markings |
| `film.ts`, `quiet.ts`, `watch.ts`, `reel.ts`, `trip.ts`, `quality.ts`, `flight.ts` | Winding stills by the scroll; what runs only on screen; the self-scrolling album; the greeting after a whole trip; weak devices; how the butterflies fly |
| `Doors.tsx`, `Leaf.tsx`, `Heart.tsx`, `swarm.ts`, `Cover.tsx` | "Lift Off"; one sheet with its grass, the living lock, the thread and the label; the heart and its flight; the closed doors held still for previews |
| `Sky.tsx`, `Backdrop.tsx` | The three lights and the pair that leads the way |
| `Hero.tsx`, `Ring.tsx`, `Petals.tsx` | The wreath and the first scene |
| `Letter.tsx`, `Day.tsx`, `Programme.tsx` | The sealed letter; the tendril, date and countdown; the buds and the butterfly that marks the place |
| `Gallery.tsx`, `Photographs.tsx` | The Butterfly Wing Album and the full-screen viewer |
| `Know.tsx`, `Closing.tsx` | Good to Know; the farewell |
| `Bar.tsx`, `Controls.css`, `sheet.tsx`, `Sheet.css`, `Thumb.tsx` | Tab bar, music and language buttons, the reply and gift sheets, the card |
| `text.tsx`, `icons.tsx`, `palette.ts` | Names and headings, icons, image paths |

### Rules to keep

- There is no cut between the opening and the page: behind the doors stands the page's own first scene, which waits, arrives and rests (`data-phase`). Its times are in three places: `OPENING` in `Doors.tsx`, `opening.css` and `data-phase="arrive"` in `motion.css`. Change them together.
- The closed doors show a heart where the names will be; the names come when it flies apart. So a guest reads the names only after the tap (the link preview and the heading still say what it is).
- `heart.webp` is a picture of `swarm.ts` at rest. After changing the swarm, draw it again (`tools/heart.cjs` in the source folder), or the heart jumps on the tap.
- The cover must not look like our other covers (the user's wish, 1 January 2027): no cut-out bouquets in the lower corners, no round lock in the middle, no rectangular button. Flowers grow out of the grass; no stem may end in the air. The same goes for the album's controls: paper butterflies on a stem, not a pill and number circles.
- The torn edge belongs to the left sheet, which is a little wider than its door (`--lap` in `opening.css`, `LAP` in `post/leaves.mjs`). Its shadow is in the picture.
- A wing only turns about the body and never changes shape. Fore and hind wing of a side are one piece, as they are coupled in the photograph.
- `wind()` beats CSS: never give the element it moves a `transform` or opacity of its own. The CSS `rotate` property also turns the path of a wound `translate`, so put a tilt on the child.
- Never write inline styles while scrolling: the app has page-wide `:has([style])` rules.
- Butterflies fly head first, always. Don't write a turn by hand: take it from the path with `perch()` or `turns()` in `flight.ts`, and let `facing()` turn the butterfly round when the scroll takes it back.
- No wing may cross words. The guiding pair flies behind every sheet.
- In the album, the closed wings hide the change. Exactly half way the coming photograph takes over the number and the viewer. Keep wings, cut and number on the one `t`.
- The album scrolls by itself by moving the page in Lenis's frame loop (`reel.ts`). Any wheel, touch, key, sheet, viewer or hidden tab stops it at once.
- Each photograph is shown whole, in its own shape, on its own sheet of paper, and nothing covers it at rest.
- The gift QR stays still, on white.
- Arrivals are CSS scroll timelines and use `translate` and `scale`. A browser without them shows everything settled.

## Pictures (`public/templates/butterfly-waltz/`)

| File | Source |
| --- | --- |
| `morning`, `midday`, `golden` (and `-wide`) | Poly Haven "Evening Meadow" (CC0), relit, with the sweet peas below added |
| `door-l/r`, `letter` | Our own sheets and washes on ambientCG "Paper001" (CC0) |
| `bank` | Our own grass drawn by program (`post/bank.mjs`), with the sweet peas below |
| `spray`, `petal` | ["DP2M7801 Sweet Pea Flowers from the Dacha Garden"](https://www.flickr.com/photos/12535240@N05/15102667795), carlfbagge, CC BY 2.0, cut out and recoloured |
| `cream` | ["sweet pea flower"](https://www.flickr.com/photos/130942787@N03/48618026173), Guy&natural, CC BY 2.0, cut out |
| `bud` | ["Edelwicke (Lathyrus odoratus) Blüte focus stack"](https://commons.wikimedia.org/wiki/File:Edelwicke_(Lathyrus_odoratus)_Bl%C3%BCte_focus_stack-20200628-RM-175552.jpg), Ermell, CC BY-SA 4.0, cut out and recoloured |
| `wing-a/b`, `body-a/b`, `album`, `paper-wings`, `heart` | "Great Orange-tip (Hebomoia glaucippe) female", Haneesh K M., CC0 (Wikimedia Commons), cut out and recoloured |
| `folded` | ["Great Orange-tip"](https://commons.wikimedia.org/wiki/File:Great_Orange-tip_(39565904414).jpg), Charlie Jackson, CC BY 2.0, cut out |
| `seal` | Our own 3D model rendered in Blender, in the same butterfly's outline |

The ones that ask for credit are listed on `/terms` (`photoCredits` in `modules/legal/content.ts`). The four opening pictures are screenshots of the closed doors at 390 × 720. Photos, scripts and the browser checks are kept outside the repository, in `template-source/butterfly-waltz-source`.
