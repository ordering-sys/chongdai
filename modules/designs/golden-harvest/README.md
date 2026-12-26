# Golden Harvest (រដូវច្រូតកាត់មាស)

Premium, for weddings and engagements (templates `harvest` and `harvest-engagement`). One day in a Cambodian rice field. Before dawn the couple's portrait hangs in a woven palm-leaf frame, in the shade of a small shelter. A tap brings the sun up. The guest walks out through the rice, reads the letter in the morning, the date near noon and the programme after it, sees the photographs in the afternoon, and looks back at the shelter as the sun goes down behind it.

The page is **one film the guest plays by scrolling**. Three scenes hold still while they play (the first morning, the gallery and the sunset), and everything runs backwards on the way up. Nothing has to be tapped after the opening. The flower is a sunflower, always with ripe rice.

## How it is built

| File | What it holds |
| --- | --- |
| `scene.css` | The page's measures, the first scene, the opening (The Sun Comes Up) with its time line, and the wind |
| `Scene.tsx`, `Field.tsx`, `Words.tsx` | The field from the sky to the nearest rice, its hours, and the words on it |
| `Doors.tsx`, `Cue.tsx`, `cover.tsx` | The clear doors, the greeting and the button, the tap that skips the opening, the still covers |
| `film.ts` | The scroll film: `held` (a scene that stays while it plays), `going` (something passing by), one shared frame loop |
| `Hero.tsx`, `heroFilm.ts`, `drift.ts` | The walk through the rice, and the petals on the air |
| `Settle.tsx`, `rising.ts`, `watch.ts` | The parts of a section coming to their places with the scroll, both ways |
| `Letter.tsx`, `Shadow.tsx`, `DateTray.tsx`, `Countdown.tsx`, `Noon.tsx`, `Programme.tsx`, `Venue.tsx`, `Reply.tsx` | The letter, the palm leaf's shadow that tells the hour, the date in its winnowing tray, the field at noon, the bamboo programme, the venue, reply and gift |
| `Gallery.tsx`, `galleryFilm.ts`, `mat.ts`, `gallery.css` | The Unweaving Mat: when each mat opens (`plan`), and how the strips are woven and drawn |
| `Photographs.tsx` | The photograph this guest is at, and the full-screen viewer |
| `Closing.tsx`, `duskFilm.ts` | The Last Sheaf |
| `Bar.tsx`, `Bar.css`, `Controls.css` | The tab bar with its woven edge, the language buttons, the woven music tray |
| `sheet.tsx`, `Sheet.css`, `Backdrop.tsx`, `Thumb.tsx` | The reply and gift sheets, the ground beside the column, the template card |
| `text.tsx`, `icons.tsx`, `palette.ts`, `fonts.ts`, `theme.css` | Names and paired lines, icons, image paths, the English serif, the papers and buttons |

### The opening and the first scene

- The time in `Doors.tsx` and the keyframes in `scene.css` are one time line (2.7 s): change them together.
- The scene behind the clear doors is the page's own. While `.gh-cue` is in the page it is dark (`.gh-dawn` layers), so nothing is swapped at the end. The settled look is the base CSS: without any animation it is simply morning. The Basic plan's cover works the same way, with no opening.
- `--gu` is one unit of the field's pictures and `--hz` the horizon. Sky, trees, ground and sun all stand on them, so move them together. `--sun` is where the sun stands.
- `--step` is the tab bar's height and must match `Bar.css`, or the names go under the bar.
- Long names set `data-long`, a greeting sets `data-greeted`; both only make room.
- A cover photo wider than `WIDE` in `Hero.tsx` gets a low frame in its own shape. Before the tap the frame appears together with the photo, so it never changes shape in view.
- A phone on its side has the frame on the left and the names on the right (end of `scene.css`).

### The scroll film

- Lengths that live in two places: `BY` in `heroFilm.ts` with `--len` of `.gh-first` in `scene.css`, and `DUSK` in `duskFilm.ts` with `--len` of `.gh-closing` in `theme.css`. The gallery's length comes from `plan` in `galleryFilm.ts`.
- What is shown depends only on where the page is. The film reads positions first and draws afterwards, touches only `transform` and `opacity` (the mats are drawn on a canvas), never renders React, and stops when nothing moves. The smooth wheel is the app's own Lenis (`scroll` in `index.ts`): never add a second one.
- React runs effects twice in development, and a film's cleanup removes the inline `style` of what it moved. Keep fixed values for those elements in CSS, never in an inline `style`.
- For less motion there is no film: the sky brightens, nothing is held, and all the photographs stand clear in woven borders.
- The Wind Across the Field runs once when the guest comes back to the top. It is made ready only when the portrait has gone out of sight.

### The gallery

- On a phone each photograph has its own mat and one screen of scrolling, and is clear for more than half of it. After the last one a mat opens over all of them. From 760 px up to three open side by side. One photograph has no last mat.
- A photograph that comes late or not at all stays a plain mat; one that comes late opens by itself, up to where the page is.
- The strips end exactly at the photograph's edge (`lay` in `mat.ts`). When a last row has fewer photographs, a second mat lies still underneath, so nothing bare is seen beside them.
- A vertical swipe that starts on a photograph scrolls the page. A tap opens the viewer, and the Tab key takes the page to the moment the photograph is clear.

### Other rules

- Size with `cqw`, never `vw`: previews are narrower than the window. Parents of a held scene use `overflow: clip`.
- The app's base CSS sets a font on every element with a `lang`. A decorative face must be repeated on inner spans (`KmWords`, `Couple` in `text.tsx`).
- The gift KHQR stays on plain white, unscaled and still. After any change in `Sheet.css`, scan a screenshot of the sheet.
- The field is not the venue: the venue section has only the words, the directions and the map.
- The two stalks that cross on the frame are tied together at the end. The page never explains it in words.

## The Khmer needs a native reader's check

These lines were written for this design and are not from an approved source:

| Line | Where | Question |
| --- | --- | --- |
| រដូវច្រូតកាត់មាស | Template name ("golden harvest season") | Does it sound natural as the name of a wedding design? |
| ចុចដើម្បីបើក | Cover button | Natural for "Tap to open"? |
| សូមគោរពអញ្ជើញ · ជូនចំពោះ | Greeting on the cover, and in the letter | Right before a guest's title and name? |
| ពេលវេលានៅសល់ | Over the countdown ("Until we meet") | Warm enough, or too much like a timer? |
| ថ្ងៃដែលយើងរង់ចាំបានមកដល់ហើយ | Countdown, on the day | Natural? |
| សូមអរគុណដែលបានអបអរជាមួយយើងខ្ញុំ · យើងខ្ញុំរីករាយណាស់ ដែលបានអបអរជាមួយលោកអ្នក | Countdown, after the day | Tone towards elders |
| រូបភាពអនុស្សាវរីយ៍ | Gallery title | Natural for photographs taken before the wedding? |
| សូមឆ្លើយតបការអញ្ជើញ · សូមប្រាប់យើងខ្ញុំថា លោកអ្នកអាចអញ្ជើញមកបានឬទេ ដើម្បីយើងខ្ញុំរៀបចំទទួលស្វាគមន៍។ | Reply | Tone towards elders |
| វត្តមានរបស់លោកអ្នក គឺជាអំណោយដ៏ថ្លៃថ្លាបំផុតសម្រាប់យើងខ្ញុំ។ ប្រសិនបើលោកអ្នកចង់ផ្ញើចំណងដៃ សូមស្កេន KHQR របស់យើងខ្ញុំ។ | Gift | Polite enough when speaking of money? |
| សម្រាប់វត្តមាន និងពរជ័យរបស់លោកអ្នក។ | Closing | Tone towards elders |

The event titles, the invitation sentence and the guest titles come from the app's shared texts (`lib/event-types.ts`, `modules/guest/lib/greeting.ts`).

## Artwork (`public/templates/golden-harvest/`)

| Files | Source | Rights |
| --- | --- | --- |
| `ground-*`, `back-*`, `near`, `eave` | The field at its hours, the shelter and its roof, modelled and rendered for this design. It is no real place | Chongdai |
| `frame`, `weave`, `strips`, `tray`, `bind`, `cord`, `stem-*` | Palm-leaf weave, winnowing tray, fibre and bamboo, made the same way | Chongdai |
| `frond` | The shadow of one sugar palm leaf, drawn for this design | Chongdai |
| `trees*`, and the trees in `back-*` | [Cambodia's rice fields](https://commons.wikimedia.org/wiki/File:Cambodia's_rice_fields.jpg), Dmitry A. Mottl | CC BY-SA 4.0 |
| `sunflower`, `petal-*` | [VallejoSunflower](https://commons.wikimedia.org/wiki/File:VallejoSunflower.jpg), Jeffreyrea | CC BY 3.0 |
| `sunpair` | [Sunflower 10-24 (22429146402)](https://commons.wikimedia.org/wiki/File:Sunflower_10-24_(22429146402).jpg), Don Graham | CC BY-SA 2.0 |
| `stalk-*`, `cross`, `heads` (ears of rice) | Oryza sativa Ear rice Stugaru roman rice [IMG 3971](https://commons.wikimedia.org/wiki/File:Oryza_sativa_Ear_rice_Stugaru_roman_rice_IMG_3971.jpg) and [IMG 3946 01](https://commons.wikimedia.org/wiki/File:Oryza_sativa_Ear_rice_Stugaru_roman_rice_IMG_3946_01.jpg), あおもりくま (Aomorikuma) | CC BY-SA 4.0 |
| `stalk-*`, `cross`, `heads` (ears of rice) | [Asian rice (Oryza sativa)](https://commons.wikimedia.org/wiki/File:Asian_rice_(Oryza_sativa)_%E0%B4%A8%E0%B5%86%E0%B4%B2%E0%B5%8D%E0%B4%B2%E0%B5%8D._(32398084044).jpg), Rison Thumboor | CC BY 2.0 |
| `thumb` | The field, the frame and the sunflower above | Chongdai and the photographers |
| Icons, light, mist, stems of the rice | Original, drawn as SVG and CSS | Chongdai |

Changes made to the photos: background removed, cropped, turned and slightly recoloured. The credits are also on `/terms` (`goldenHarvestPhotoCredits` in `modules/legal/content.ts`): change both together.

Everything rendered was modelled in code with [Blender](https://www.blender.org/) (Cycles). The scripts, the original photos, the tests and the films are in `D:\chongdai\template-source\golden-harvest-source` (start with its `README.txt`). No other design's artwork is used.

The English serif is [Rosarivo](https://fonts.google.com/specimen/Rosarivo) (SIL Open Font License), served by `next/font`. It has no Khmer: Khmer names use Moul.
