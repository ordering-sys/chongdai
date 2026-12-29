# Ocean Vows

សច្ចាស្នេហ៍មាត់សមុទ្រ: a luxury wedding or engagement beside a tropical sea, from first light to sunset. White silk parts on a mother-of-pearl seal ("The Silk Tide"), the couple stand in a pearl arch on the shore, a wave runs up to pearl stationery, the photographs glide past one at a time over the shore, and the last wave comes in at sunset. Its flower is the white hibiscus. Premium, templates `ocean` (wedding) and `ocean-engagement`.

## Scenes

- **The Silk Tide** (`SilkTide.tsx`, `Doors.tsx`): the opening, 3.1 s from the tap. "Reduce motion" opens at once. The seal moves down when a very long name needs the room.
- **Our Moment** (`Hero.tsx`): the sea lags behind the page, the silk at the edges runs ahead, the arch steps back. The horizon is the cover's own, so there is no seam.
- **From sea to stationery** (`Tide.tsx`): a wave comes down the sand to the torn edge of the paper.
- **The date** (`DateRing.tsx`): the ring of pearls rolls in; the light that turns with the scroll is cut to the ring's shape and never crosses the numerals.
- **Counting the Moments** (`Countdown.tsx`): four discs of nacre. It ticks only while on screen, and every digit has a fixed width.
- **The programme** (`Programme.tsx`): one pearl rolls along the shoreline both ways, the line fills behind it, and the nearest entry is marked. One entry has no line.
- **The Tide Reel** (`Gallery.tsx`, `reel.ts`): the screen holds still and one large photograph at a time glides past, never cropped, while a thin wave rises between two of them. It plays by itself, up or down, whichever way the guest was going, by moving the page's own scroll in the same frame loop as Lenis: `EACH` is the time per photograph, `REST` how long it waits after the guest lets go. A wheel, key or finger always takes over; the bar has previous, pause, next and a count. A guest who comes back up to the first photograph, or taps the Photos tab from below, sees it play on down. It stops at the last photograph and never carries the guest out of the gallery. One photograph stands still with no bar. With reduced motion the photographs are a plain list.
- **Good to Know** (`Celebrate.tsx`): reply, then gift. The buttons open the shared sheets (`openGuestSheet`). No KHQR: no trace of a gift. Replies closed: a notice and no button.
- **The Last Wave** (`Closing.tsx`): the scene hangs from the page's foot and the words end above its horizon, so the sun is never behind a name. Arriving arms the **Pearl Glint**, one 600 ms light over the arch at the next return to the top.
- **The tab bar** (`Bar.tsx`, `Controls.css`): Home, Schedule, Photos, Venue, RSVP, Gift. A part that isn't on the page has no tab.

## Working on it

- Everything the scroll moves is a paused Web Animation wound by the scroll position (`film.ts`): stopping gives a still, scrolling up runs it backwards. Never write `style` while scrolling: some shared rules use `:has([style])` and make every such write slow. `Rise` brings things in and `Drift` lets a picture lag; both move and never fade, so text can always be read.
- The page stays in the guest column (480 px). `Backdrop.tsx` fills wider windows with the same shore and turns it to sunset along the page.
- Lenis glides a little longer than the app's default (`scroll` in `index.ts`). Touch scrolling is the phone's own.
- A photo's shape is known only once it has loaded (the database keeps no sizes). Until then its place is an upright 4 : 5.
- `palette.ts` has the colours, the image paths and `fitWords`, which shrinks very long names. `art.tsx`, `icons.tsx` and `sections.tsx` render on the server: no hooks there.
- The water, silk and petals (`Ocean.tsx`, `Petals.tsx`, `ocean.css`) also move on their own, slowly, and rest while off screen.
- When the cover changes, retake `public/templates/openings/ocean*.webp`.

## Artwork (`public/templates/ocean-vows/`)

| File | Source |
| --- | --- |
| `foam.webp`, `wet-sand.webp`, `sand.webp` | [Air Laut di Gili Trawangan](https://commons.wikimedia.org/wiki/File:Air_Laut_di_Gili_Trawangan.jpg), Eryantii, CC BY-SA 4.0. The foam cut out of the photo with its edge evened, the sand made into a seamless tile, colours lightened; shared in the same way |
| `hibiscus*.webp`, `petal-3.webp` | [White hibiscus](https://wordpress.org/photos/photo/651685685b/), Netra Bikram Thapa (Bibash), CC0, cut out |
| `hibiscus-side.webp`, `petal-1.webp`, `petal-2.webp`, the leaf | [White hibiscus](https://wordpress.org/photos/photo/386688cc3c/), Md Limon Miah, CC0, cut out |
| `arch.webp`, `strand.webp`, `ring.webp`, `seal.webp`, `shell.webp`, `pearl.webp` | Our own Blender renders. The initials on the seal are live text |
| `ocean-*.webp`, `sunset-*.webp`, `silk.webp` | **Generated** with Canva's AI image generator (images MAHegajBrbo, MAHegRMRIsI, MAHegbolygw, used under Canva's terms), then recoloured and cropped so that both shores share one horizon. They show no real place |

Icons, tide lines, the torn paper edge and the paper grain are drawn in code. The photo credit is also on `/terms` (`modules/legal/content.ts`).
