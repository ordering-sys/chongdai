# Autumn Serenade (បទភ្លេងរដូវស្លឹកឈើជ្រុះ)

Premium, for weddings and engagements (templates `autumn` and `autumn-engagement`). An autumn concert at a country house. The couple's walnut frame stands on a piano with maple leaves lying on its glass; at a tap the first breeze lifts them off by their stems and leaves one copper leaf beside a dahlia. The photographs are in a music book the guest turns.

## How it is built

| File | What it holds |
| --- | --- |
| `Hero.tsx`, `Scene.tsx`, `opening.css` | The music room, the frame and its leaves, the opening (The First Breeze) and the portrait: one scene |
| `Doors.tsx`, `Cue.tsx` | Clear doors that hold only the second tap, which skips to the last frame |
| `useSecondBreeze.ts` | The short return of the copper leaf when the guest comes back to the top (The Second Breeze) |
| `Reveal.tsx`, `reveal.css` | Section reveals that replay in both directions |
| `sections.tsx` | Headings, the letter bound in oxblood, the families, the date on a score, the venue |
| `Countdown.tsx`, `Schedule.tsx`, `Reply.tsx`, `Closing.tsx` | The countdown, the programme with brass studs, reply and gift, the room at blue hour (The Last Leaf) |
| `MusicBook.tsx`, `MusicBook.css`, `Viewer.tsx` | The music book, its page turn, bookmark and index, and the full-screen viewer |
| `cover.tsx`, `Thumb.tsx` | The still cover (Basic plan, cover cards) and the template card |
| `Bar.tsx`, `Bar.css` | The walnut tab bar, with a golden leaf over the part in view, and the piano-key music icon |
| `Controls.css`, `sheet.tsx`, `Sheet.css`, `Backdrop.tsx` | The guest page's own controls, sheets and wide-screen room |
| `art.tsx`, `icons.tsx`, `palette.ts`, `fonts.ts`, `theme.css` | Leaves, dahlia, staff and monogram; the icon family; colours, image paths and name sizing; the English serif; paper, walnut, cloth and buttons |

Notes:

- The scene lies in the page's first section, not on the doors, so the portrait that appears is the real one and never moves. `opening.css` follows the hero's `data-state`: `closed`, `open`, `still` (previews) or `sealed` (the still cover). Without the doors the hero shows its settled state, which is the base CSS.
- Keyframes for the opening are named `as-open-*`: the second tap (or any key) finishes exactly those, then calls `skipOpening()`. The keyframes last 2.5 s and the doors 2.56 s (`Doors.tsx`). Change both together.
- Positions come from the variables on `.as-geo`: `--ph` screen height, `--sw` the frame's width, `--ft` its top, `--fw`/`--fh`/`--fm` this frame's own size and moulding, `--lw` how large the leaves lie, `--rx`/`--ry`/`--rr`/`--rs` where the copper leaf rests. Short screens give up the wall above the frame first; a phone on its side has its own small frame.
- A cover photo wider than 1.2 to 1 stands in a wide frame of its own shape, so nobody at the edge of a group is cut off. With no photo, or one that fails to load, the names stand over an engraving of the avenue.
- On the strip under the frame long names first get smaller, then take two lines (`fitLine`), so the date always clears the tab bar.
- The Second Breeze is made ready only when the whole first section has left the screen, and plays once on the way back. It never touches the cover, the music, the book or focus.
- A reveal is prepared again only when its block has left the screen completely, on the side it left by. The block itself never moves; only what is inside it does. Words and photos stay readable without it.
- The page uses the app's Lenis (`scroll: { lerp: 0.085, wheelMultiplier: 0.9 }` in `index.ts`). Never add a second one, and never tie the book to the scroll.
- The book turns only when the guest turns it: buttons, a sideways swipe, the arrow keys while it has focus, or the index behind the bookmark. `touch-action: pan-y pinch-zoom` leaves every upward and slanted swipe to the page. A turn takes 450 ms; a quick second tap lands the first one at once.
- In the turning sheet the faces fade, not the sheet: opacity on a 3D parent flattens it, and the photo would show through mirrored.
- A photo tells the book its shape once, in an effect. Doing it from a `ref` callback on every render sends two loaded photos on one spread into an endless loop.
- A spread of two pages needs 960 px and the page itself; previews and phones show one page. Changing between them keeps the open photo.
- The gift KHQR stays on plain white, unscaled and still. After any change in `Sheet.css`, scan a screenshot of the sheet.
- Buttons and grounds sit in `@layer components`, so Tailwind utilities win.
- The dark ground behind `.as-portrait` hides the hairlines a browser may leave between the pieces of the moulding (a border image).
- Previews show the invitation in a box narrower than the window, with its own scroll (`scroll-root.ts`). Sections size themselves with `cqw`, never `vw`.
- The English serif (EB Garamond) has no Khmer. Khmer names use Moul.

## Artwork (`public/templates/autumn-serenade/`)

| Files | Source | Rights |
| --- | --- | --- |
| `room-*`, `evening-*`, `room-wide-1600` | One empty music room generated with Canva AI for this design; the blue hour and the wide room are regrades of it made in code. Not a photograph of a real place | Chongdai, under Canva's AI terms |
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
