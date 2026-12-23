# Parisian Letters (សំបុត្រពីប៉ារីស)

Premium, for weddings and engagements (templates `parisian` and `parisian-engagement`). A love letter from Paris: a sealed envelope on a writing desk by a tall window opens, the couple's portrait slides out as a postcard, and the letter is read down to the couple's own signature.

## How it is built

| File | What it holds |
| --- | --- |
| `Hero.tsx`, `Envelope.tsx`, `opening.css` | The sealed envelope, the opening (The Letter Arrives) and the portrait postcard: one scene |
| `Doors.tsx`, `Cue.tsx` | Clear doors that hold only the call to tap, and the second tap that skips to the last frame |
| `sections.tsx` | Families, date and postmark, itinerary, venue (server-rendered) |
| `Letter.tsx`, `TurnOver.tsx` | The letter in three folded leaves |
| `Countdown.tsx`, `Gallery.tsx`, `Viewer.tsx`, `Reply.tsx`, `Closing.tsx` | The other chapters and the full-screen photo viewer |
| `cover.tsx`, `Thumb.tsx` | The still cover (Basic plan, cover cards) and the template card |
| `Bar.tsx`, `Controls.css`, `sheet.tsx`, `Sheet.css`, `Backdrop.tsx` | The guest page's own bar, controls, sheets and wide-screen desk |
| `art.tsx`, `icons.tsx`, `palette.ts`, `fonts.ts`, `theme.css` | Stamp, postmark, frames and paper; the icon family; colours, image paths and name sizing; the script font |

Notes:

- The envelope lies in the page's first chapter, not on the doors, so the postcard that slides out is the real portrait and nothing is swapped at the end. `opening.css` sees the doors through `body:has(.pl-cue)`. Without them (previews, Basic, after the opening) the hero simply shows its settled state, which is the base CSS.
- Keyframes for the opening are named `pl-open-*`: the second tap finishes exactly those. They last 3.2 s and the doors 3.3 s (`Doors.tsx`). Change both together.
- The five envelope images share one 1000 × 1060 canvas and must be replaced as a set. `env-flap-in` is drawn with its tip up.
- The stamp's initials and year, the postmark's lettering and every name are live text, never part of an image.
- One French-blue line runs through the page: the lining's edge, the first postcard's border, the rule beside the schedule, the underline below the signature (`InkRule`).
- Previews show the invitation in a box narrower than the window, with its own scroll. Chapters size themselves with `cqw`, never `vw`.
- `:lang(km)` sets the Khmer UI font on every element that has the attribute's language, nested ones too, so a `<span>` inside a Moul title needs `font-moul` itself.
- The script font (Pinyon Script) has no Khmer. Khmer names use Moul.
- The gallery's order of frames per number of photos is `sequence()` in `Gallery.tsx`.

## Artwork (`public/templates/parisian-letters/`)

| Files | Source | Rights |
| --- | --- | --- |
| `desk-*`, `evening-*` | Original, rendered in code: stone, window light and a balcony's shadow | Chongdai |
| `env-back`, `env-pocket`, `env-flap`, `env-shade`, `wax-seal` | Original, rendered in code. The seal's relief is traced from the floret photo below | Chongdai; seal CC BY-SA 4.0 |
| `letter-paper`, `sheet-edge`, `laid`, `print`, `ribbon`, `ink` | Original, rendered in code | Chongdai |
| `hydrangea-corner*`, `hydrangea-360` | [Funchal, Monte IMG 1958](https://commons.wikimedia.org/wiki/File:Funchal,_Monte_IMG_1958.JPG), Hedwig Storch | CC BY-SA 3.0 |
| `floret-1`, `pressed`, the leaves in `hydrangea-corner*` | [Hydrangea macrophylla 005](https://commons.wikimedia.org/wiki/File:Hydrangea_macrophylla_005.JPG), Dominicus Johannes Bergsma | CC BY-SA 4.0 |
| `hydrangea-side` | [Nikko Blue](https://commons.wikimedia.org/wiki/File:Nikko_Blue.jpg), Michele Dorsey Walfred | CC BY 2.0 |
| The deep-blue head in `hydrangea-corner*` | [Blue hydrangea 0705](https://commons.wikimedia.org/wiki/File:Blue_hydrangea_0705.jpg), Gsmith144 | CC BY-SA 4.0 |
| `env-flap-in` | The envelope's lining, engraved in code from the hydrangea photos above | CC BY-SA (from its parts) |
| `stamp`, `engraving` | Engraved in code from [Paris 06 - 72 rue de Rennes](https://commons.wikimedia.org/wiki/File:Paris_06_-_72_rue_de_Rennes.jpg), Selbymay | CC BY-SA 3.0 |
| `roofs-*` | [Roofs in Paris, 15 November 2015](https://commons.wikimedia.org/wiki/File:Roofs_in_Paris,_15_November_2015.jpg), fotologic | CC BY 2.0 |
| `pen` | [Inoxcrom Sevilla Negro 2](https://commons.wikimedia.org/wiki/File:Inoxcrom_Sevilla_Negro_2.jpg), Enrique Íñiguez Rodríguez (Qoan) | CC BY-SA 4.0 |

Changes made to the photos: background removed, cropped, recoloured, or redrawn as an engraving. The credits are also on `/terms` (`parisianPhotoCredits` in `modules/legal/content.ts`).

The script font is [Pinyon Script](https://fonts.google.com/specimen/Pinyon+Script) (SIL Open Font License), served by `next/font`.
