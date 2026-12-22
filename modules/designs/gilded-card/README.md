# Gilded Card

A Premium invitation: navy night, ivory card, burnished gold. Its navy doors carry a rumdul wreath round a gold arch, half on each leaf; they swing open on the same wreath with the couple standing in it, like a film poster (their names and the date under it), then the ivory card with a fine gold double rule and rumdul in two corners, rumdul sprigs over its titles, the date set large, a countdown, and a gallery that locks to the screen and plays like a film.

## Art

All images are in `public/templates/gilded-card/`. They were generated in Canva (Canva AI image generation) for this design, enlarged with Canva's upscaler, and their backgrounds made transparent by colour keying (white for the gold art; the rumdul by flood-filling its plain blue-grey backdrop, and its shadow, from the edges; the ring and the bow the same way from a plain blue backdrop, then the blue inside the ring). They may be used under Canva's terms for AI-generated content.

| File | What | Canva media |
| --- | --- | --- |
| `rumdul-frame.webp` | The design's own flower, rumdul (Sphaerocoryne affinis, Cambodia's national flower), as sprays framing the opening photo and, split down the seam, the doors (3 : 4, empty in the middle; shared geometry in `wreath.ts`) | MAHeb8BvX1U, upscaled MAHebw4fK74 |
| `rumdul-corner.webp` | Rumdul corner spray: the card frame (top-left, and turned for bottom-right), the gilded card on the doors, the photo viewer's mat, the gift QR frame and the thumbnail | MAHebxbHAT8, upscaled MAHecMlk5sA |
| `rumdul-sprig.webp` | Rumdul sprig over the card's title, its section headings, the chapter cards and the sheets | MAHeb6W1e8U, upscaled MAHecIGgcT8 |
| `kbach-rosette.webp` | Lotus rosette on the door pulls and the closing seal | MAHebJKY-ho, upscaled MAHebDgKs8k |
| `gold-ring.webp` | Carved gold ring hanging from each door pull's rosette (`tie.tsx`) | MAHedF3xgs0, upscaled MAHedGOWkIA |
| `ribbon-bow.webp` | Blush satin bow tying the two ring pulls together at the seam; the gilded card on the doors hangs from it (`tie.tsx`, `cover.tsx`) | MAHedNAzyH0, upscaled MAHedDuZmfI |

Simple geometric pieces (bead-and-reel bands, the Khmer silk band in `silk.tsx`, the ribbon's two straight lengths between the rings and the bow, rules and diamonds) are drawn in code. Kbach itself is always real artwork, never drawn as SVG, and kept to the lotus rosette (door pulls, closing seal); everywhere else the ornament is rumdul and fine gold lines, matching the opening.
