# Scarlet Promise (ពាក្យសន្យាពណ៌ក្រហម)

Premium, for weddings and engagements (templates `scarlet` and `scarlet-engagement`). A tied scroll of scarlet silk hangs on a limewashed wall. Its cord lets go, the lower roller comes down, and the couple stand in the round gate of a quiet garden, beside scarlet carnations.

**One red thread is what holds it together.** It begins at the brass clasp of the opening, runs beside the letter, goes once round the wedding day, passes through every step of the programme, ties itself to the painted handscroll, follows the painted river across it, and ends above the closing's lantern. It is drawn by the guest's own scrolling and undraws the same way going up. It never says anything that isn't also said in words.

The design claims nothing about the couple's traditions: there is no calligraphy, family seal or religious sign. The carnation is the only motif, and the date's ring is only a frame for the day.

## How it is built

| File | What it holds |
| --- | --- |
| `scene.css` | The page's measures, the hanging scroll with its opening (The Red Silk Scroll) and its time line, the thread's colours, the dusk scene |
| `Doors.tsx`, `Cue.tsx`, `Scroll.tsx`, `cover.tsx` | The tap that opens or skips, the scroll's parts and the greeting tag, the still covers |
| `film.ts` | The scroll film: `held` (a scene that stays while it plays), `going` (something passing by), `reading` (where the guest is reading), one shared frame loop |
| `Hero.tsx`, `heroFilm.ts`, `Gate.tsx` | The first scene, the walk through the gate, and what plays on coming back up (The Returning Thread) |
| `cord.ts`, `routes.ts`, `Thread.tsx` | How the thread is drawn, its way through each section, and its paint |
| `Settle.tsx`, `rising.ts`, `watch.ts` | The parts of a section coming to their places with the scroll, both ways |
| `Letter.tsx`, `DateSeal.tsx`, `Countdown.tsx`, `Programme.tsx`, `Venue.tsx`, `Reply.tsx` | The sections |
| `galleryFilm.ts`, `Photographs.tsx`, `Handscroll.tsx`, `strip.ts`, `AlbumIndex.tsx`, `gallery.css` | The Painted Handscroll: the film that unrolls it, the choice of photograph, the pull, the painted strip's measures, All photos, the viewer |
| `Closing.tsx`, `duskFilm.ts` | The Last Lantern |
| `Bar.tsx`, `Bar.css`, `Controls.css`, `sheet.tsx`, `Sheet.css`, `Backdrop.tsx` | Tab bar, language and music, the reply and gift sheets (with The Knotted Reply), the wall round the page |
| `palette.ts`, `fonts.ts`, `text.tsx`, `icons.tsx`, `theme.css`, `Thumb.tsx`, `Layout.tsx`, `index.ts` | Colours and artwork, type, bilingual text, icons, the card, the page, the manifest |

## Rules to keep

### The opening

- The closed cover and the live first scene are the same elements. `--open` (0 to 1) places the roller, the silk's edge, the roll's thickness and its shadow. When it ends, the cover is removed and nothing is swapped.
- The upper rod is fixed to the wall and the silk. The eye follows the roller down, so rod, wall and silk move up the screen together. The rod never slides on the wall.
- 2.65 s. Any tap or key ends it at once. For less motion the finished scene is simply there.
- The scroll is never rolled up again. Coming back to the top plays a short accent (about 0.9 s) once per trip.

### The thread

- Each section draws its own part, and the parts meet at the sections' edges. `routes.ts` works out both sides of an edge the same way, so change `crossing` for both or not at all.
- A section may be as wide as the window or as the 480 px column. Always measure the margin from the column.
- On red silk (gallery and reply) the cord has a gold strand (`sp-cord-lit`), or it can't be seen.
- `cord.ts` is not called `thread.ts`: Windows does not tell that from `Thread.tsx`.

### The gallery

- **It unrolls by itself as the guest scrolls, both ways** (`galleryFilm.ts`). The scene is held on the screen, each photograph stands in the middle for a while, and when the page stops between two the paper goes on to the nearer. (The first brief wanted it moved only by hand; the owner chose this on 25 December 2026.)
- What is shown depends only on where the page is. A button, All photos or a pull moves the paper first and sends the page after it (`go`), so the two always agree. Don't set the photograph without the page.
- The film must not start again when a photograph loads or the host types: `put` and `arrive` keep the same identity for that reason.
- Guests can still pull the silk tab or the painting. A short pull settles back; a longer or quicker one goes on by one, and left is the next photograph. A vertical swipe scrolls the page, even when it starts on the tab.
- Turning the phone, changing the language and opening a sheet leave the photograph where it is.
- For less motion nothing is held, and the buttons, the index and a pull turn it.
- The whole scene has to fit over the tab bar: `--gh` in `gallery.css` is what the title and the buttons leave.
- A photograph is shown whole at its own shape. It is never cropped to fit.

### Other rules

- Previews are narrower than the window: size with `cqw`, never `vw`. A scene's height is the preview's own height divided by the editor's zoom (`--sn-zoom`).
- The host's preview cards show both languages at once (`.sp-geo-card`). Check them after any change to the cover.
- The app's base CSS sets a font on every element with a `lang`. A decorative face must be repeated on inner spans (`font-moul`, `serif.className`).
- The gift KHQR stays on plain white, unscaled and still. After any change in `Sheet.css`, scan a screenshot of the sheet.

## The Khmer needs a native reader's check

These lines were written for this design and are not from an approved source:

| Line | Where | Question |
| --- | --- | --- |
| ពាក្យសន្យាពណ៌ក្រហម | Template name (the database first had សន្យាស្នេហ៍ក្រហម) | Which of the two is the better name? |
| ចុចលើចំណង ដើម្បីបើក | Cover | Is ចំណង right for a tied cord? |
| រូបភាពអនុស្សាវរីយ៍ | Gallery title | Natural for photographs taken before the wedding? |
| សូមប្រាប់យើងខ្ញុំថា លោកអ្នកអាចអញ្ជើញមកបានឬទេ ដើម្បីយើងខ្ញុំរៀបចំទទួលស្វាគមន៍។ | Reply | Tone towards elders |
| វត្តមានរបស់លោកអ្នក គឺជាអំណោយដ៏ថ្លៃថ្លាបំផុតសម្រាប់យើងខ្ញុំ។ ប្រសិនបើលោកអ្នកចង់ផ្ញើចំណងដៃ សូមស្កេន KHQR របស់យើងខ្ញុំ។ | Gift | Tone towards elders |
| សម្រាប់វត្តមាន និងពរជ័យរបស់លោកអ្នក។ | Closing | Tone towards elders |
| ផ្កាខារណេសិន | Photo credits on `/terms` | The usual Khmer spelling for carnation? |

The event titles, the invitation sentence and the guest greetings come from the app's shared texts (`lib/event-types.ts`, `modules/guest/lib/greeting.ts`).

## Artwork (`public/templates/scarlet-promise/`)

| Files | Source | Rights |
| --- | --- | --- |
| `wall-*`, `garden-*`, `limewash*` | The round gate, the garden behind it by day and at dusk, and bamboo's shadow on the wall. Modelled and rendered for this design; no real place | Chongdai |
| `roller-*`, `post-*`, `clasp`, `marker`, `bead`, `medallion`, `tie`, `tassel`, `knot`, `lantern-*` | Lacquer, brass, cord and lantern, made the same way | Chongdai |
| `silk`, `cinnabar`, `paper`, `ink-1` to `ink-4`, `seal` | Woven silk, paper, the handscroll's landscape and the date's ring, drawn by code for this design. Not copied from any painting | Chongdai |
| `spray-*`, `near-bloom` (open blooms) | [BBC Gardeners World - 2017-06-15 - Andy Mabbett - 25](https://commons.wikimedia.org/wiki/File:BBC_Gardeners_World_-_2017-06-15_-_Andy_Mabbett_-_25.jpg), Andy Mabbett | CC BY-SA 4.0 |
| `spray-*` (buds) | [Bouquet of pink carnations](https://commons.wikimedia.org/wiki/File:Bouquet_of_pink_carnations.jpg), Kain Kalju | CC BY 2.0 |
| `spray-*` (blooms from the side) | "Pink carnation on white (Unsplash)", Darren Coleshill, Wikimedia Commons | CC0 |
| `petal*` | "Prepared boutonniere", Nbarth, Wikimedia Commons | CC0 |
| Icons, thread, light | Original, drawn as SVG and CSS in the code | Chongdai |

The flower is a scarlet carnation (*Dianthus caryophyllus*). Changes made to the photos: background removed, cropped, turned, recoloured to scarlet and joined into sprays. The two credits that need naming are also on `/terms` (`scarletPhotoCredits` in `modules/legal/content.ts`): change both together.

The stone, plaster and paving use CC0 textures from [Poly Haven](https://polyhaven.com/) (`patio_tiles`, `plastered_wall_04`, `white_plaster_02`). Everything was modelled in code and rendered with [Blender](https://www.blender.org/) (Cycles). No AI-generated picture and no other design's artwork is used.

The English serif is [Sorts Mill Goudy](https://fonts.google.com/specimen/Sorts+Mill+Goudy) (SIL Open Font License), served by `next/font`. It has no Khmer: Khmer names use Moul.
