# Classic Ivory: "A Letter Bound in Maroon"

One long letter on ivory paper between two turned wooden rollers. A maroon thread binds its head, runs down the margin, holds a folded strip of photographs and makes one last stitch beside the couple's thanks. Wedding, Basic, template id `ivory`. A contemporary design inspired by palm-leaf letters; it makes no claim about historical manuscripts. Rumduol, which once shared `palm-scroll` with it, has its own design too.

## Scenes

- **The First Line** (`Hero.tsx`): starts only when the guest taps the cover, 0.95 s: the paper clears the roller, the first stitch and the heading appear, the portrait's mount settles. Any scrolling ends it. Previews and reduced motion see the settled page.
- **The Corner Mount** (`Mount.tsx`): the photograph in its own colours and shape, held by two diagonal paper corners. No photo: no mount, and the names and date move up.
- **The margin thread** (`Part.tsx`): one length per part, from hole to hole, so it stays whole when a part is missing. Drawn with the page and taken back with it.
- **The Concertina** (`Concertina.tsx`): one strip at its full length in ordinary page flow; folding only moves it. The creases are in the ivory hinges. One photo: a single corner mount.
- **Good to Know** (`Know.tsx`): reply, then gift. It opens the shared sheets (`openGuestSheet`). No KHQR: no trace of a gift. Replies closed: a notice and no button.
- **The Last Stitch** (`Closing.tsx`) and **The Thread Settles** (`trip.ts`, `Hero.tsx`): reaching the end arms one 0.5 s glint between the first two holes for the next return to the top.

## Working on it

- Movement is paused Web Animations wound by the scroll position (`film.ts`). Never write `style` while scrolling: some shared rules use `:has([style])` and make every such write slow. Without scripts or with reduced motion everything stands in its settled place.
- The letter is a size container: use `cqw` and `@container`, not the window's width, so previews fit.
- `--wide` in `scene.css` (780px) is the letter's width on tablets and computers. `480px` brings back the guest column's width.
- Colours come from the template's saved theme (`themeVars`). `Controls.css` and `Sheet.css` dress the shell's controls and sheets; the KHQR stays on white and never moves.
- A photo's shape is known only once it has loaded (the database keeps no sizes). Until then its place is an upright 4:5; for the portrait this happens under the closed cover.

## Artwork (`public/templates/classic-ivory/`)

| File | Source |
| --- | --- |
| `spray.webp`, `spray-small.webp` | [Freesia alba x liechtlinii](https://commons.wikimedia.org/wiki/File:Freesia_alba_x_liechtlinii_-_Flickr_-_Kevin_Thiele.jpg), Kevin Thiele, CC BY 2.0. Cut out, warmed, shade opened |
| `bloom.webp`, `bloom-small.webp`, `bud.webp` | [Freesia leichtlinii subsp. alba](https://commons.wikimedia.org/wiki/File:Freesia_leichtlinii_subsp._alba_1DS-II_3-5759.jpg), SAplants, CC BY-SA 4.0. Cut out, warmed, shade opened, and shared in the same way |
| `roller-left.webp`, `roller-right.webp`, `roller-shaft.webp` | Our own Blender render; wood from Poly Haven "Walnut Veneer 02" (CC0). The shaft repeats, the ends never stretch |
| `thread.webp`, `stitch.webp`, `loop.webp`, `hole.webp` | Our own Blender render of a twisted cord, and our own drawing of the hole |
| `paper.webp`, `corner-tl.webp`, `corner-br.webp` | ambientCG "Paper 002" (CC0) with fine drawn fibres; grey, multiplied over the theme's paper colour |

The icons, leaf strokes, envelope and parcel are drawn in code. The photo credits are also on `/terms` (`modules/legal/content.ts`).
