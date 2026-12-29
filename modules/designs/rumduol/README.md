# Rumduol: "An Afternoon on the Veranda"

One long letter on honey-coloured palm paper, bound with woven palm leaf and lying on a wooden veranda. The photographs wait behind bamboo blinds. Engagement, Basic, template id `rumduol`. A contemporary design inspired by craft; it makes no claim about ceremonies or historical manuscripts. The older `palm-scroll` design stays registered for saved themes that still name it.

**The flower is yellow ylang-ylang, not rumduol.** The template keeps its name, but the real rumdul, the national flower, belongs to `gilded-card`. Never caption this one "rumduol".

## Scenes

- **The First Sunbeam** (`Hero.tsx`): starts only when the guest taps the cover, 0.85 s: light between the slats, a shadow clears the woven band, light rests by the names. Any scrolling ends it. Previews and reduced motion see the settled page.
- **The Woven Border** (`Frame.tsx`): the portrait in its own colours and shape, in a woven surround with a rail on top. No photo: no frame, and the names and date move up.
- **The Bamboo Blinds** (`Blinds.tsx`): each photo has its own window in ordinary page flow. The slats slide up behind the roller, never squeezed; rail, gathered cloth and shadow follow the same number. It stays open on the way out above, and closes again only as it leaves at the bottom. Landscapes get their own row; from 560 px of paper, up to three upright photos share a beam.
- **The programme's knots** (`Programme.tsx`): a warm light rests on the entry nearest the reader's eye, both ways.
- **Good to Know** (`Know.tsx`): reply, then gift. It opens the shared sheets (`openGuestSheet`). No KHQR: no trace of a gift. Replies closed: a notice and no button.
- **The Last Strip of Sunlight** (`Closing.tsx`) and **A Little Shade** (`trip.ts`, `Hero.tsx`): reaching the end arms one 0.55 s strip of light across the woven band for the next return to the top.

## Working on it

- Movement is paused Web Animations wound by the scroll position (`film.ts`). Never write `style` while scrolling: some shared rules use `:has([style])` and make every such write slow. Without scripts or with reduced motion every blind is up.
- When each blind lifts is `LIFT` in `Blinds.tsx`, as a share of the window's way through the screen. Near the end of a short page it is brought forward, so the last one always opens fully.
- The letter is a size container: use `cqw` and `@container`, not the window's width, so previews fit.
- `--wide` in `scene.css` (980px) is the letter's width on tablets and computers. `480px` brings back the guest column's width.
- Colours come from the template's saved theme (`themeVars`). `Controls.css` and `Sheet.css` dress the shell's controls and sheets; the KHQR stays on white and never moves.
- A photo's shape is known only once it has loaded (the database keeps no sizes). Until then its place is an upright 4:5; for the portrait this happens under the closed cover.

## Artwork (`public/templates/rumduol/`)

| File | Source |
| --- | --- |
| `sprig.webp`, `sprig-small.webp`, `bloom.webp`, `bloom-small.webp` | [Cananga odorata var. fruticosa SF26087-02](https://commons.wikimedia.org/wiki/File:Cananga_odorata_var._fruticosa_SF26087-02.jpg), Steve Fitzgerald, CC BY-SA 4.0. Cut out, petals warmed, leaf quieted, shapes untouched, and shared in the same way |
| `weave.webp`, `blind.webp`, `knot.webp`, `strip.webp`, `roller-*.webp`, `rail-*.webp` | Our own Blender renders, with procedural fibre. Shafts and tiles repeat, ends never stretch |
| `timber.webp` | Poly Haven "Wood Table Worn" (CC0), laid as planks |
| `paper.webp` | Relief from Poly Haven "Bamboo Veneer" (CC0) and ambientCG "Paper 002" (CC0), with drawn fibres |

The icons, envelope and parcel are drawn in code. The photo credit is also on `/terms` (`modules/legal/content.ts`).

## Release

Deploy the app first, then run `supabase/migrations/20261229130000_template_layout_rumduol.sql`. The file says how to note the value it replaces and how to put it back. The pages choose the design from `lib/mock-data.ts`, so the look changes with the deployment and going back also needs the app's row back on `palm-scroll`.
