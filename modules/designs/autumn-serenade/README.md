# Autumn Serenade (បទភ្លេងរដូវស្លឹកឈើជ្រុះ)

Premium, for weddings and engagements (templates `autumn` and `autumn-engagement`). An autumn concert at a country house, told as one film that the guest plays by scrolling, forwards and backwards.

## The film

1. **The First Breeze.** The couple's walnut frame stands on a piano with maple leaves on its glass. At a tap a breeze lifts them off and leaves one copper leaf beside a dahlia.
2. **The camera** goes in to the couple; the piano's keys and the letter come up over them.
3. **The avenue.** The guest walks down it into the light, and the light becomes the paper the date is written on.
4. **The programme** stands up, one brass stud after another.
5. **The music book** comes in closed, opens, and turns its own pages, each photo held still for a while.
6. **The venue, the guest book and the gift's box** open as they come.
7. **The Last Leaf.** Back in the room it turns to blue hour, and the copper leaf that has flown the whole way lands on the last page.

Nothing in it has to be tapped, and scrolling up plays it backwards.

## How it is built

| File | What it holds |
| --- | --- |
| `film.ts` | The film's clock: `held` (a scene that stays on screen while it plays), `going` (something that goes by), `cue` (go to a moment), and the easings |
| `scene.css`, `wide.css` | The page's measures (`--ph`, `--full`, `--bar`, `--tall`), what a scene is made of, and what changes on tablets and computers |
| `Hero.tsx`, `Scene.tsx`, `opening.css`, `push.ts` | The music room, the frame and its leaves, the opening, and the camera going in |
| `Doors.tsx`, `Cue.tsx` | Clear doors that hold only the second tap, which skips to the last frame |
| `Walk.tsx`, `walk-gl.ts`, `walk.css` | The walk down the avenue (WebGL, from one photograph) and the date |
| `MusicBook.tsx`, `MusicBook.css`, `Viewer.tsx` | The music book, its curling pages and index, and the full-screen viewer |
| `Dusk.tsx`, `Closing.tsx` | Blue hour, the thanks and the last leaf |
| `Traveller.tsx` | The copper leaf that flies from one `data-leaf-stop` to the next |
| `Gust.tsx`, `Sway.tsx`, `Keys.tsx` | Leaves blown between two sections, a branch in front of the page, the piano's keys |
| `Reveal.tsx`, `reveal.css` | Words and paper written as they come (`AutumnReveal`), and large things that open or stand up (`AutumnRise`) |
| `sections.tsx` | Headings, the letter bound in oxblood, the families, the date on a score, the venue |
| `Countdown.tsx`, `Schedule.tsx`, `Reply.tsx` | The countdown, the programme, the guest book and the gift's box |
| `cover.tsx`, `Thumb.tsx` | The still cover (Basic plan, cover cards) and the template card |
| `Bar.tsx`, `Bar.css` | The walnut tab bar, with a golden leaf over the part in view, and the piano-key music icon |
| `Controls.css`, `sheet.tsx`, `Sheet.css`, `Backdrop.tsx` | The guest page's own controls and sheets, and the walnut behind the page |
| `art.tsx`, `icons.tsx`, `palette.ts`, `fonts.ts`, `theme.css` | Leaves, dahlia, staff and monogram; the icon family; colours, image paths and name sizing; the English serif; paper, walnut, cloth and buttons |

Scrolling:

- The app's Lenis smooths the wheel (`scroll: { lerp: 0.085, wheelMultiplier: 0.9 }` in `index.ts`); fingers keep the phone's own scroll. Never add a second one. The film only reads where the page is and follows a breath behind (`lag`); it never holds or moves the page.
- All scenes share one callback in `film.ts`, which sleeps when nothing near the screen is moving. Don't render React from a `draw`; the book does it once per page, to make the next leaf ready, and never in the middle of a turn.
- A held scene is `.as-scene[data-film] > .as-stage` with an `.as-run` after it. `--len` (in screens) is its length and must agree with the times in its script.
- Every section is complete without the film: `data-film` is only set for guests who haven't asked for less motion. For the others nothing is pinned and the book lies open as a grid of all its pages.
- `overflow: hidden` on a parent stops `position: sticky`. Use `clip`.
- The three kinds of movement stay apart: `AutumnReveal` never holds another one, `AutumnRise` may hold reveals, and neither moves its own box, because that box is what is measured.
- Give every picture in the page a `width` and `height`. A picture without its place makes the tab bar land beside the section it goes to.

The opening:

- It lies in the page's first section, not on the doors, so the portrait that appears is the real one and never moves. `opening.css` follows the hero's `data-state`: `closed`, `open`, `still` (previews) or `sealed` (the still cover). Without the doors the hero shows its settled state, which is the base CSS.
- Its keyframes are named `as-open-*`: the second tap (or any key) finishes exactly those, then calls `skipOpening()`. They last 2.5 s and the doors 2.56 s (`Doors.tsx`). Change both together.
- Positions come from the variables on `.as-geo`: `--ph` screen height, `--sw` the frame's width, `--ft` its top, `--fw`/`--fh`/`--fm` this frame's own size and moulding, `--lw` how large the leaves lie, `--rx`/`--ry`/`--rr`/`--rs` where the copper leaf rests. Short screens give up the wall above the frame first; a phone on its side has its own small frame.
- A cover photo wider than 1.2 to 1 stands in a wide frame of its own shape, so nobody at the edge of a group is cut off. With no photo, or one that fails to load, the names stand over an engraving of the avenue.
- On the strip under the frame long names first get smaller, then take two lines (`fitLine`), so the date always clears the tab bar.
- The dark ground behind `.as-portrait` hides the hairlines a browser may leave between the pieces of the moulding (a border image).

The avenue:

- One photograph is laid on the floor, the walls and the ceiling of a long box, so near trees pass faster than far ones. `AVENUE` in `Walk.tsx` says where the photo's vanishing point is and how far away the trees stand; a new photo needs new numbers.
- Where WebGL is missing or fails, the photograph itself comes closer. The canvas is made when the photograph has loaded (it is fetched only when the avenue comes near) and its context is given back when the page closes.

The book:

- It turns by itself: each page is held for `HOLD` screens and turned in `TURN` (`MusicBook.tsx`). A sideways swipe, the arrow keys and the index only move the page to the right moment (`cue`), so the scroll and the book never disagree. `touch-action: pan-y pinch-zoom` leaves every upward and slanted swipe to the page.
- A leaf in the air is made of strips, each hung on the one before. At most two leaves are made ready at a time.
- A spread of two pages needs 700 px, or a phone on its side; previews and phones show one page. The book is sized from the free height (`--pg`), so all of it stays above the tab bar.
- A photo tells the book its shape once, in an effect. Doing it from a `ref` callback on every render sends two loaded photos on one spread into an endless loop.

Other notes:

- The gift KHQR stays on plain white, unscaled and still. After any change in `Sheet.css`, scan a screenshot of the sheet.
- The sheets' cloth spine is a border, not a tall pseudo-element: that would give a short sheet something to scroll to.
- Buttons and grounds sit in `@layer components`, so Tailwind utilities win.
- Previews show the invitation in a box narrower than the window, with its own scroll (`scroll-root.ts`) and sometimes a zoom. Sections size themselves with `cqw`, never `vw`. The rules in `wide.css` are for the guest page only.
- The English serif (EB Garamond) has no Khmer. Khmer names use Moul.

## Artwork (`public/templates/autumn-serenade/`)

| Files | Source | Rights |
| --- | --- | --- |
| `room-*`, `evening-*` | One empty music room generated with Canva AI for this design; `room-wide-2000` is the same room for wide screens, also made with Canva AI. The blue hour is a regrade of both, made in code. Not a photograph of a real place | Chongdai, under Canva's AI terms |
| `leaf-copper-*` | [Orange maple leaf held in a hand](https://commons.wikimedia.org/wiki/File:Orange_maple_leaf_held_in_a_hand.jpg), Wilfredor (its stem is drawn in code) | CC0 |
| `leaf-gold-*`, the shape of `clasp-200` | [Maple leaf in autumn](https://commons.wikimedia.org/wiki/File:Maple_leaf_in_autumn.jpg), Ron Clausen | CC BY-SA 4.0 |
| `leaf-amber-*`, `branch-760` | [Autumn Norway Maple Leaf](https://commons.wikimedia.org/wiki/File:Autumn_Norway_Maple_Leaf.jpg), Ninjatacoshell | CC BY-SA 3.0 |
| `leaf-oxblood-*` | [Autumn Silver Maple Leaf](https://commons.wikimedia.org/wiki/File:Autumn_Silver_Maple_Leaf.jpg), Ninjatacoshell | CC BY-SA 3.0 |
| `leaf-wine-*` | [Red maple leaf on a white background](https://commons.wikimedia.org/wiki/File:Red_maple_leaf_on_a_white_background.jpg), Wilfredor | CC0 |
| `dahlia-240/640`, `dahlia-pressed-420` | [DAVID HOWARDweb](https://commons.wikimedia.org/wiki/File:DAVID_HOWARDweb.jpg), Marktee1 | CC BY 4.0 |
| `dahlia-spray-520` | [Orange Ruby. Dahlia (24663832702)](https://commons.wikimedia.org/wiki/File:Orange_Ruby._Dahlia_%2824663832702%29.jpg), Bernard Spragg | CC0 |
| `avenue-*`, `engraving-600` | [Linden der Max-Reger-Allee im Herbst](https://commons.wikimedia.org/wiki/File:Linden_der_Max-Reger-Allee_im_Herbst.jpg), Glitzerli (an avenue of limes) | CC BY 4.0 |
| `walnut-720`, `walnut-frame-873` | Rendered in code from [Poly Haven](https://polyhaven.com/) walnut veneers | CC0 |
| `paper-512`, `cloth-360`, `keys-672`, `corner-120`, `roundel-240` | Original, rendered in code | Chongdai |
| Icons, staff lines, the pencilled ring | Original, drawn as SVG and CSS in the code | Chongdai |

Changes made to the photos: background removed, cropped and recoloured; passers-by taken out of the avenue; one leaf redrawn as brass and one as a pen drawing of a branch. The Creative Commons credits are also on `/terms` (`autumnPhotoCredits` in `modules/legal/content.ts`).

The English serif is [EB Garamond](https://fonts.google.com/specimen/EB+Garamond) (SIL Open Font License), served by `next/font`.
