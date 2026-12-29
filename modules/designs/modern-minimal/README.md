# Modern Minimal (Jasmine, "A Morning in White")

White paper beside a sunlit window. The wedding day is the largest thing on the page, the names stand under it on the left (the Khmer ones in Moul), and the couple's photographs lie in their own shapes. Used by the `jasmine` template (wedding, Basic).

## The page

- **One column.** At most 480 px (the shared guest column), centred on tablets and computers with a plain tint on both sides. There is no full-width layout, on purpose: don't add one. Only the photo viewer covers the whole screen.
- **Cover** (`Cover.tsx`): Basic's still `plainCover`. No doors, no animation.
- **First view** (`Hero.tsx`, `text.tsx`, `Names.tsx`): the day in the reader's own numerals. The weekday, month and year beside it never repeat the day. With no date, the names lead.
- **Grounds**: the parts take turns so the page has a rhythm. The invitation is centred on pale green under a jasmine sprig (`.jm-letter`), the venue is white on deep green (`.jm-place`), and everything else lies on white. Shadows are warm and light, never grey.
- **Schedule** (`Programme.tsx`): a jasmine bud goes down the day beside the times.
- **Gallery** (`Windows.tsx`): "Three Windows of Light". Photographs keep the host's order, in a repeating right, left, wide placing. The first photograph is the portrait at the top, so the gallery starts from the second; with only one photograph the gallery shows it too. A tap on any of them, the portrait included, opens the viewer (`Photographs.tsx`): swipe, arrow keys, enlarge, Escape.
- **Good to Know** (`Know.tsx`): reply and gift, through `openGuestSheet`. The gift part is left out when the host has no KHQR image, and the reply button when replies are closed.
- **Closing** (`Closing.tsx`): "One Last Blossom": a cluster of three jasmines across the whole column, then the thank-you.
- **Tab bar** (`Bar.tsx`): Home, Schedule, Photos, Venue, then Gift and RSVP. A pale green plate with one small jasmine slides to the part being read. A part the host left empty gets no tab, and without a KHQR image there is no Gift. If photographs load while the page glides to a tab, the glide is aimed at the heading again.
- **When** (`Month.tsx`): the month of the wedding with a jasmine on the day. It only pictures the date written above it, so it is hidden from screen readers.
- **Top controls**: `Controls.css` turns the shared language and music buttons white and green.
- **Sheets and thumbnail**: `sheet.tsx` with `Sheet.css`, and `Thumb.tsx`.

## Movement

`film.ts` gives each scene its progress from the scroll position, so everything runs back the same way. Nothing is pinned, and scrolling keeps the shared Lenis settings.

- **Opening**: after the tap the day, the names, the jasmine and the portrait come to rest within about a second. Previews have no cover, so nothing plays there.
- **Photographs** are uncovered from the outer edge of the page as they come up (`Windows.tsx`). Part of each is always showing, and once in place it lies still, whole and in its own colours.
- **Words** slide into place (`enter` in `film.ts`, `ENTRANCES` in `Scene.tsx`) but never fade, so they can be read wherever the guest stops: keep it that way.
- **Petals**: eight loose petals fall once each time the guest reaches the closing. They stay inside that part and behind its words. This is the only movement there that runs on time instead of the scroll.

Movements are paused animations wound to a moment (`wind`), **not** changes to `style`. The app's shared glass styles include page-wide rules that look at `style` attributes, so each change would make the browser restyle the whole page: that cost about 22 ms a frame here on a slowed-down phone profile, against 1.3 ms now.

After a whole trip (the end, then the top again) one leaf's shadow passes the numeral for 550 ms (`trip.ts`, `Hero.tsx`). With reduced motion nothing moves and everything stands in its settled place, which is also what the server sends.

## Images

In `public/templates/modern-minimal/`:

| File | Where |
| --- | --- |
| `sprig.webp`, `sprig-small.webp` | Cover; thumbnail |
| `sprig.webp` | Also over the invitation's pale green ground |
| `bloom-right.webp`, `bloom-left.webp` | Leaning in from the right: the first view; the venue (mirrored) |
| `bouquet.webp` | Closing |
| `bud.webp` | Schedule marker |
| `petal-a.webp`, `petal-b.webp` | Falling at the end; cut from the open flower |
| `blossom.webp` | Tab bar, the day in the calendar, and the thank-you after a reply |
| `sunlight.webp` | Warm window light on the cover, the first view, the gallery, the sheets and the thumbnail |
| `shade-leaf.webp` | The leaf's shadow after a whole trip |

The photograph cuts the leaves of `bouquet` on both sides, `bloom-right` on its right and `bloom-left` on its left: always lay those sides against the edge of the column.

The flower is Arabian jasmine (*Jasminum sambac*, ផ្កាម្លិះ), from three photographs on Wikimedia Commons:

- Open flower and leaves (sprig, blossom, and the leaf's shadow): [Jasminum sambac Flower](https://commons.wikimedia.org/wiki/File:Jasminum_sambac_Flower.jpg), PapiPijuan, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- Buds and stem (sprig, bud): [Jasminum sambac 10zz](https://commons.wikimedia.org/wiki/File:Jasminum_sambac_10zz.jpg), photo by David J. Stang, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- Cluster of three flowers (bouquet, bloom-right, bloom-left): [Melati Putih (Jasminum sambac), Bandung, Jawa Barat](<https://commons.wikimedia.org/wiki/File:Melati_Putih_(Jasminum_sambac),_Bandung,_Jawa_Barat.jpg>), Jaka firman purnama, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

Edits: cut out, joined into one sprig, leaves made cooler and deeper, petals made neutral, an ant removed, and the tip of the right leaf rounded where the photograph cropped it. In the cluster the leaves were made lighter and greener and the stem recoloured. The leaf shadow is drawn from its outline; the window light is our own. Our edited versions are shared under the same licence. All three photographs are credited on `/terms` (`jasminePhotoCredits` in `modules/legal/content.ts`).

All of it is decoration: if an image fails to load, the words, photographs and buttons are unaffected. A host photo that fails shows a quiet placeholder.
