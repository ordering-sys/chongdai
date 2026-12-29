# Photo Story (Jade Garden, "A Walk Through the Jade Garden")

A jade garden gate with the couple's names opens on the garden, and the guest walks through with two butterflies and a bee: past the day and the place, along a stone path where each photograph opens from an oval, to a bench. Used by the `jade` template (engagement, Premium).

## The page

- **One column.** At most 480 px (the shared guest column), centred on tablets and computers with plain jade on both sides. There is no full-width layout, on purpose: don't add one. Only the photo viewer covers the whole screen.
- **Chapters follow the photographs**, in the host's order (`galleryPhotos`):

  | Chapter | Photograph | Without it |
  | --- | --- | --- |
  | 01 The couple (`Hero.tsx`) | 1 | painted boards and an open hellebore in the oval |
  | 02 The day (`Chapter.tsx`) | 2 | painted boards and a bud |
  | 03 The place (`Chapter.tsx`) | 3 | painted boards and a spray |
  | 04 Moments (`Path.tsx`) | 4 and later, any number | the whole chapter and its tab are left out |

  A photo beside a place is not said to show that place. Good to Know never depends on the photographs.
- **The garden gate** (`Doors.ts`, `Gate.tsx`, `Gate.css`), 2.4 s: a glint on the latch, the bar slides back and the two stems part, the leaves swing away on their outside hinges. The misty oval holds the names; **no photograph of the couple goes on the gate**, on purpose. One butterfly sits on the flowers, another flies round the oval, and both leave as it opens. Another tap or key skips it. With reduced motion it is simply gone. On a low screen (a phone on its side) the oval is taller than the screen.
- **The path** (`Path.tsx`): each photograph is held in the middle of the screen. It opens from a gold oval to its whole width and shape, lies still in an ivory mat, and steps back as the next one comes. It ends whole and is never tinted.
- **Schedule** (`Programme.tsx`): the host's order and words. One item has no stem; an empty schedule has no section.
- **Good to Know** (`Know.tsx`): gift, then reply (the order of the tabs), through `openGuestSheet`. The gift part is left out when the host has no KHQR image. When replies are closed the text says so and its button goes.
- **Closing** (`Closing.tsx`): "The Garden Bench", with one hellebore on the seat.
- **Tab bar** (`Bar.tsx`): Home, Schedule, Venue, Photos (the order of the page), then Gift and RSVP. The plate goes on to Gift and RSVP while those parts are read. A part the page does not have gets no tab.
- **Names** (`Names` in `text.tsx`): one above the other with a gold "&" between; gold leaf on dark wood.
- **Butterflies and bee** (`Flier.tsx`): each butterfly is one photographed wing, mirrored and folded. A `Flight` follows a path in the scroll (points in `cqw`), faces the way it flies and turns when the guest scrolls back. Keep the paths clear of faces and words.
- **Viewer** (`Photographs.tsx`): every photograph opens it, at that photograph. Swipe, arrow keys, enlarge, Escape.
- **Previews and thumbnail**: `Cover.tsx`, `Thumb.tsx`. Both are still.

## Movement

`film.ts` gives each scene its progress from the scroll position, so everything runs back the same way. The shared Lenis smooths the wheel, a little softer here (`scroll` in `index.ts`: `lerp` 0.07, `wheelMultiplier` 0.85), and nothing here listens to the wheel.

- **01** is held for 42% of a screen: the trellis grows past the edges, the photograph settles, and the letter comes up over it. A scene taller than the screen is held by its lower edge (`--hold`).
- **02, 03**: ivy parts as the chapter arrives.
- **04**: the garden stays behind the page and slowly comes nearer. Each photograph is open and quite still for about half a screen of scrolling; the last one does not step back.
- **Words** slide but never fade, so they can be read wherever the guest stops: keep it that way.
- After a whole trip (the bench, then the top again) a light goes once round the oval, 620 ms (`trip.ts`).

Movements are paused animations wound to a moment (`wind`), **not** changes to `style`: the app has page-wide rules that look at `style` attributes, so each change would make the browser restyle the whole page. With reduced motion everything stands in its settled place, which is also what the server sends.

## Images

In `public/templates/photo-story/`:

| File | Where |
| --- | --- |
| `gate-left`, `gate-right`, `latch`, `latch-bar` | The gate |
| `trellis` | The oval round the couple, the previews and the thumbnail |
| `garden` | Behind the gate and along the path |
| `bench` | Closing (the garden, the bench and a hellebore in one picture) |
| `boards` | Painted wood behind chapters; repeats |
| `lime-wing`, `lime-body`, `emerald-wing`, `emerald-body`, `bee` | The butterflies and the bee |
| `strand`, `shade` | Hanging ivy, and its shadow on paper |
| `leaf-a`, `leaf-b`, `leaf-c` | Schedule |
| `bloom`, `bloom-small`, `spray`, `stem`, `bud` | Hellebore |

`strand` is cut on its upper left and `bud` on its top and right: always lay those sides against the edge of the column.

**The flower** is a pale green hellebore (*Helleborus odorus*), from photographs by Motohiro Sunou on Wikimedia Commons, all [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), taken on 20 February 2022:

- `bloom`: [20220220 211322](https://commons.wikimedia.org/wiki/File:Helleborus_odorus_%27Zlavast%27_Waldst._%26_Kit._ex_Willd.-_Enum._Pl._-Willdenow-_1-_592_(1809)._20220220_211322.jpg)
- `spray`: [20220220 211418](https://commons.wikimedia.org/wiki/File:Helleborus_odorus_%27Zlavast%27_Waldst._%26_Kit._ex_Willd.-_Enum._Pl._-Willdenow-_1-_592_(1809)._20220220_211418.jpg)
- `bud`: [20220220 211706](https://commons.wikimedia.org/wiki/File:Helleborus_odorus_%27Zlavast%27_Waldst._%26_Kit._ex_Willd.-_Enum._Pl._-Willdenow-_1-_592_(1809)._20220220_211706.jpg)
- `stem`, and the flower on the bench: [20220220 212055](https://commons.wikimedia.org/wiki/File:Helleborus_odorus_%27Zlavast%27_Waldst._%26_Kit._ex_Willd.-_Enum._Pl._-Willdenow-_1-_592_(1809)._20220220_212055.jpg)

Edits: cut from their black background, shadows opened, green made a little cooler, some leaves removed. Credited on `/terms` (`jadeGardenPhotoCredits` in `modules/legal/content.ts`).

**The butterflies and the bee**, also from Wikimedia Commons:

- `lime-*` (*Catopsilia pomona*): [Common emigrant new](https://commons.wikimedia.org/wiki/File:Common_emigrant_new.png) by Samraj J M, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- `emerald-*` (*Papilio palinurus*): [Green Banded Peacock](https://commons.wikimedia.org/wiki/File:Green_Banded_Peacock_(Papilio_palinurus)_(8367029867).jpg) by Bernard Dupont, [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/)
- `bee` (*Apis mellifera*): [Apis mellifera (in flight)](https://commons.wikimedia.org/wiki/File:Apis_mellifera_(in_flight)_(cropped).jpg) by Hans Hillewaert, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)

Edits: cut out, one wing mirrored, colours brightened, the bee's wings redrawn as a blur. These files are shared under the same licences. Credited in the same place (`jadeGardenInsectCredits`).

**The rest is illustration, not photographs of a real place.** The gate, trellis, latch, bench and boards are our own 3D renders. Their wood, plaster and light come from [Poly Haven](https://polyhaven.com) (`weathered_planks`, `green_rough_planks`, `plastered_wall_04`, `symmetrical_garden_02`, `garden_nook`) and the ivy leaves from [ambientCG](https://ambientcg.com) (`LeafSet029`), all CC0. The garden path was made with Canva's AI; the flowers growing in it are generated too, so never describe them as botanical photography.

All of it is decoration: if an image fails to load, the words, photographs and buttons are unaffected. A host photo that fails shows a quiet placeholder.
