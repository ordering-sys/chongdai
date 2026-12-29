# Royal Frame (Royal Maroon)

"The Royal Portrait Collection" (Premium, wedding): lacquer doors open on the couple in a gilded arch, one ivory letter lies inside a double kbach border, and the photographs turn on brass pins. Colours come from the template's saved theme: maroon `#7A1F2B`, ivory `#FBF6EE`, antique gold `#C9A24B`, charcoal text. The brief is `docs/royal-maroon-prompt.md`.

## Scenes

| Scene | What happens | Files |
| --- | --- | --- |
| The Lacquer Doors (opening, 2.25 s) | 0–.35 a light crosses the brass · .35–.75 the bolt is drawn, the plate parts, an ivory seam shows · .75–1.85 each leaf turns on its outside hinge · 1.85–2.25 the shadow leaves and the arch comes to rest. The page already stands behind the doors, so nothing jumps. Another tap or key skips it; with reduced motion the page is there at once | `Doors.tsx`, `DoorsFront.tsx`, `Doors.css` |
| The Gilded Alcove | The couple in the arch, their initials on a medallion, one orchid. A photograph wider than tall lies whole on a wide mat under a kbach crest; without one (or if it cannot be loaded) the names stand there. The arch's lower line comes away and becomes the letter's top edge. On a computer the two names stand left and right of the arch | `Hero.tsx`, `heroFilm.ts` |
| The letter | Greeting, invitation, families, date, programme. The border's lines go on as reading margins that fill as far as the guest has read; a light crosses each diamond rule | `Letter.tsx`, `TheDay.tsx`, `Programme.tsx`, `Margins.tsx`, `Divider.tsx` |
| The Turning Portraits | Gallery. A two-sided mount per turn from A to B: 0–25% A is held and a light comes to the top pin, 25–50% it turns to 90°, 50–75% to 180°, 75–100% B is held. The same print B waits behind it. Two neighbours turn beside it from 900 px | `Cabinet.tsx`, `turnFilm.ts`, `Photographs.tsx` (viewer) |
| Venue | The host's address, map and directions | `Venue.tsx` |
| Good to Know | How to reply and how to send a gift, each with the button that opens its sheet. No KHQR: nothing about a gift. Replies closed: the text says so | `Know.tsx` |
| The Joined Corners | The letter's margins turn the corner and meet at a diamond under the names, with one orchid | `Closing.tsx` |
| The gold thread | Back at the top after a whole trip, two lights meet over the arch once (650 ms). Another whole trip gives another; never with reduced motion | `trip.ts`, `heroFilm.ts` |

Replies and gifts open in ivory sheets with a lacquer edge (`sheet.tsx`, `Sheet.css`). The large flower appears only once a reply has really been taken. The KHQR stands on flat white with its whole margin; the brass frame is outside it.

## Motion rules

- **The scroll is the clock.** `film.ts` reads the page once a frame and gives each scene one number; the scene draws itself from it. The same place looks the same going down and up. The mount has no lag.
- **Nothing is measured in `draw`.** Sizes belong in `measure`. `heroFilm` measures without transforms, because the arch may still be settling after the doors.
- **Without the film everything is finished and readable**: server HTML, reduced motion. The gallery is then framed prints; also in a preview inside another page, without 3D, and on a screen under 480 px high.
- In `Doors.css`, animations of the opening are called `rf-open-…` (a skip finishes them) and endless ones `rf-idle-…`.
- The opening's length stands in `Doors.tsx` and `Doors.css`: change both together.
- One Lenis: the app's own, tuned in `index.ts`.

## Art

All in `public/templates/royal-frame/`. Originals, cut-outs, Blender files and scripts are kept outside the repository, in `template-source/royal-maroon-source/`. The flower is a burgundy cymbidium orchid; no other template uses it.

| File | What | Source, licence and edits |
| --- | --- | --- |
| `spray.webp`, `bloom.webp`, `bloom-small.webp`, `half.webp` | The orchid spray, an open flower and a half open one | [Cymbidium Kiwi Midnight 'Geyserland'](https://commons.wikimedia.org/wiki/File:210409_055_SD_Botanic_Gdn_-_Dickinson_Family_Conservatory,_World_of_Orchids,_Cymbidium_Kiwi_Midnight_%27Geyserland%27.jpg), cultivar413, **CC BY 2.0**: credited in the app's terms (`royalMaroonPhotoCredits` in `modules/legal/content.ts`). Cut out and retouched |
| `kbach.webp` | The carved corner, and the crest over a wide portrait | AI artwork made with Canva (media MAHfBxasGL0). Ground removed, colour warmed |
| `arch`, `bar`, `frame`, `cap`, `bolt`, `pull`, `plate`, `diamond`, `envelope`, `giftbox` | Everything brass, and the lacquer envelope and box | Our own Blender renders (`art/brass.py`), lit with a Poly Haven studio HDRI (CC0) |
| `grain.webp` | Wood grain under the varnish, clear enough to lie on any theme colour | Rosewood veneer, Poly Haven, CC0 |
| `paper.webp` | The letter's paper | Paper001, ambientCG, CC0; tinted |

Known gaps: no photograph of a real cymbidium bud with a free licence was found, so the closing uses a half open flower from the same photo. The kbach corner exists only at 200 px; shown larger than about 100 px (the wide portrait's crest, the doors on a big screen) it is a little soft.

Icons and fine lines are SVG and CSS (`icons.tsx`).
