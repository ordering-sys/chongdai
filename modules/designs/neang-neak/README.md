# Neang Neak Legend (ព្រះថោង នាងនាគ)

Premium, for weddings and engagements (templates `neang-neak` and `neang-neak-engagement`). A lake before sunrise, seen from under its surface. A pearl waits between two Nagas. A tap lets it rise: the arch comes up out of the pool and holds the couple's portrait, and their two first letters are set into its foot. The guest goes through the arch into the water, passes the legend of the golden cloth, and that cloth lies down as the border of the letter. The photographs come up out of the pool over their own reflections. At the end two wakes close into one ring round the pearl.

The page is **one film the guest plays by scrolling**. Three scenes hold still while they play (the arch and the legend, the gallery, the closing), and everything runs backwards on the way up. Nothing has to be tapped after the opening. The flower is the white crinum lily.

## How it is built

| File | What it holds |
| --- | --- |
| `scene.css` | The page's measures, the first scene, the opening with its time line, the pearl's return, the legend |
| `Scene.tsx`, `Words.tsx`, `Pictures.tsx` | The pool with the Twin Naga Arch, the words on it, wide and tall pictures |
| `Doors.tsx`, `Cue.tsx`, `cover.tsx` | The clear doors, the greeting and the button, the tap that skips the opening, the still covers |
| `film.ts`, `watch.ts` | The scroll film: `held` (a scene that stays while it plays), `going` (something passing by), one shared frame loop |
| `Hero.tsx`, `heroFilm.ts`, `trip.ts` | The way through the arch and into the water, and "The Pearl Returns" |
| `Legend.tsx`, `cloth.ts` | The two figures, and the gold cloth drawn in WebGL |
| `Settle.tsx`, `rising.ts` | The parts of a section coming to their places with the scroll, both ways |
| `Letter.tsx`, `DatePearl.tsx`, `Countdown.tsx`, `Programme.tsx`, `Venue.tsx`, `Reply.tsx` | The letter, the date, the pearls of the programme, the venue, reply and gift |
| `Gallery.tsx`, `galleryFilm.ts`, `gallery.css` | The Rising Reflections: when each photograph comes up (`plan`), and how its reflection is drawn |
| `Photographs.tsx` | The photograph this guest is at, and the full-screen viewer |
| `Closing.tsx`, `closeFilm.ts` | The Eternal Pearl: the two wakes, the ring, the couple's mark |
| `Bar.tsx`, `Bar.css`, `Controls.css` | The tab bar with the rolling pearl, the language buttons, the music shell |
| `sheet.tsx`, `Sheet.css`, `Backdrop.tsx`, `Thumb.tsx` | The reply and gift sheets, the ground beside the column, the template card |
| `text.tsx`, `icons.tsx`, `palette.ts`, `fonts.ts`, `theme.css` | Names and paired lines, icons, image paths, the English serif, the papers and buttons |

### The opening and the first scene

- The times in `Doors.tsx` and the `nn-open-*` keyframes in `scene.css` are one time line (5 s): change them together.
- The scene behind the clear doors is the page's own. While `.nn-cue` is in the page it is under water, so nothing is swapped at the end. The settled look is the base CSS. The Basic plan's cover works the same way, with no opening.
- `--ah` is the arch's height, `--cy` where the pearl waits, `--foot` where the arch stands. They are worked out on the stage and the doors, not on their parent, because the wide arch changes them.
- A cover photo wider than `WIDE` in `Hero.tsx` gets the low, broad arch. The arch is not shown before the photo's shape is known, for 4 seconds at most; a photo later than that is shown in the tall arch already standing. So the arch never changes shape in view.
- `--step` is the tab bar's height and must match `Bar.css`, or the names go under the bar.
- Words over the bright water have a soft dark patch behind them (`:is(.nn-waiting-words, .nn-tale-words)::before`). Without it they are too faint to read.
- A phone on its side has the arch on the left and the names on the right.

### The scroll film

- Lengths that live in two places: `LAID` in `heroFilm.ts` with `--len` of `.nn-first` in `scene.css`, and `RING` in `closeFilm.ts` with `--len` of `.nn-closing` in `theme.css`. The gallery's length comes from `plan` in `galleryFilm.ts`.
- What is shown depends only on where the page is. The film reads positions first and draws afterwards, never renders React, and stops when nothing moves. The smooth wheel is the app's own Lenis: never add a second one.
- The cloth on the canvas ends exactly where the letter's own border (`.nn-band`) arrives. If you change the band's height or the letter's top margin, look at the page around 2.28 screens down: only one band may be seen.
- React runs effects twice in development, and a film's cleanup removes the inline `style` of what it moved. Keep fixed values for those elements in CSS.
- For less motion there is no film: the arch stands, the photographs are all on the page, and the ring is closed.
- "The Pearl Returns" is made ready when the ring closes and is used up at the top, so it plays once for each whole trip.

### The gallery

- On a phone each photograph has its own turn. From 760 px up two upright ones that follow each other share a turn, and a broad one has it to itself.
- How long the gallery is depends only on how many photographs there are, never on their shapes. Those are known late, and the parts below must not move under a guest who is on the way to them.
- The reflection is the photograph itself, drawn in rows from the edge where the water cuts it. The rows are whole screen dots high: rows that overlap show as stripes.
- A photograph that can't be loaded is left out. The last one leaves a pearl floating.
- A vertical swipe that starts on a photograph scrolls the page. A tap opens the viewer, and the Tab key takes the page to the moment the photograph is clear.

### Other rules

- Size with `cqw`, never `vw`, in anything a preview shows. Parents of a held scene use `overflow: clip`.
- The app's base CSS sets a font on every element with a `lang`. A decorative face must be repeated on inner spans (`KmWords`, `Couple` in `text.tsx`).
- The gift KHQR stays on plain white, unscaled and still. After any change in `Sheet.css`, scan a screenshot of the sheet.
- The lake is not the venue. The page names the two figures and nothing more: it tells no dialogue, belief or ritual.

## What needs a Khmer reader's check

### Words

These lines were written for this design and are not from an approved source.

| Line | Where | Question |
| --- | --- | --- |
| ព្រះថោង នាងនាគ | Template name | Right spelling and order for the legend, and fitting as a design's name? |
| តោងស្បៃ | Over the two figures ("The Golden Cloth") | Is this the right name for the scene where he holds the end of her cloth? |
| ព្រះថោង និងនាងនាគ | Under it ("Preah Thong and Neang Neak") | Right names? |
| គ្រីនុម | Photo credits on `/terms`, for the crinum lily | This only spells the Latin name. Is there a common Khmer name? |
| ចុចដើម្បីបើក · ចុចដើម្បីរំលង | Cover button, and while it opens ("Tap to open", "Tap to skip") | Natural? |
| សូមគោរពអញ្ជើញ · ជូនចំពោះ | Greeting on the cover, and in the letter | Right before a guest's title and name? |
| ពេលវេលានៅសល់ | Over the countdown ("Until we meet") | Warm enough? |
| ថ្ងៃដែលយើងរង់ចាំបានមកដល់ហើយ · សូមអរគុណដែលបានអបអរជាមួយយើងខ្ញុំ · យើងខ្ញុំរីករាយណាស់ ដែលបានអបអរជាមួយលោកអ្នក | Countdown, on the day and after it | Tone towards elders |
| រូបភាពអនុស្សាវរីយ៍ | Gallery title | Natural for photographs taken before the wedding? |
| សូមប្រាប់យើងខ្ញុំថា លោកអ្នកអាចអញ្ជើញមកបានឬទេ ដើម្បីយើងខ្ញុំរៀបចំទទួលស្វាគមន៍។ | Reply | Tone towards elders |
| វត្តមានរបស់លោកអ្នក គឺជាអំណោយដ៏ថ្លៃថ្លាបំផុតសម្រាប់យើងខ្ញុំ។ ប្រសិនបើលោកអ្នកចង់ផ្ញើចំណងដៃ សូមស្កេន KHQR របស់យើងខ្ញុំ។ | Gift | Polite enough when speaking of money? |
| សម្រាប់វត្តមាន និងពរជ័យរបស់លោកអ្នក។ | Closing | Tone towards elders |

### Pictures

The arch, the figures and the cloth were made with an AI image tool, so nobody has yet checked them against real Khmer art.

- The Nagas: one head each, facing inwards. Are the crest, the jaw and the scales Khmer in style?
- The figures: are the crowns, the dress and the way they walk (she goes before him, he holds the cloth) fitting for Neang Neak and Preah Thong?
- The cloth: does the pattern look like Khmer silk?
- The couple's mark: the first letter of each name (for example ដ&ស). Is one letter right for names that begin with a subscript or a vowel sign?

The event titles, the invitation sentence and the guest titles come from the app's shared texts (`lib/event-types.ts`, `modules/guest/lib/greeting.ts`).

## Artwork (`public/templates/neang-neak/`)

| Files | Source | Rights |
| --- | --- | --- |
| `lily`, `thumb-lily` | [Crinum asiaticum 003](https://commons.wikimedia.org/wiki/File:Crinum_asiaticum_003.jpg), Amada44 | CC BY 3.0 |
| `lily-edge` | [Crinum asiaticum-IMG 4494](https://commons.wikimedia.org/wiki/File:Crinum_asiaticum-IMG_4494.jpg), C T Johansson | CC BY-SA 3.0 |
| `arch-*`, `thumb-arch`, `neak`, `thong`, `silk`, `pearl`, `box`, `leaf-*`, `pool-*`, `bank-*`, `water-*`, `under-*`, `thumb-pool` | Generated for this design with Canva's AI image tool, then cut out and retouched | Canva's AI terms, from the account that made them |
| Icons, wakes, ring, light, ripples | Original, drawn as SVG, CSS and WebGL | Chongdai |

Changes made to the photos: background removed, cropped, turned and slightly recoloured. The credits are also on `/terms` (`neangNeakPhotoCredits` in `modules/legal/content.ts`): change both together.

The originals, the scripts, the tests and the films are in `D:\chongdai\template-source\neang-neak-source` (start with its `README.txt`). No other design's artwork is used.

The English serif is [Forum](https://fonts.google.com/specimen/Forum) (SIL Open Font License), served by `next/font`. It has no Khmer: Khmer names use Moul.
