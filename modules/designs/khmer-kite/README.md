# Khmer Kite (ខ្លែងខ្មែរ)

Premium, for weddings and engagements (templates `kite` and `kite-engagement`). Two Khleng Ek wait at the lower edge of a pale sky. A tap brings the wind: both climb, their lines cross once, lightly, and the couple's portrait comes up in a bamboo and paper frame above the crossing. The guest then follows the lines down: through a cloud whose white becomes the paper of the letter, past the date and the programme, past the photographs that ride up the lines, to one bamboo reel in a meadow, where a morning glory climbs the post. The kites never come down; the camera does. It is day from beginning to end.

The page is **one film the guest plays by scrolling**. Three scenes hold still while they play (the high sky, the photographs, the meadow), and everything runs backwards on the way up.

## How it is built

| File | What it holds |
| --- | --- |
| `scene.css` | The page's measures, the high sky, the frame, the closed cover |
| `Scene.tsx`, `Words.tsx`, `Pictures.tsx` | Frame, lashings and tag; the words on the sky; wide and tall pictures, kites, cloud edges |
| `Doors.tsx`, `Cue.tsx`, `cover.tsx`, `opening.ts` | The clear doors, greeting and button, the tap that skips, the still covers, how long the opening lasts |
| `film.ts`, `watch.ts` | The scroll film: `held` (a scene that stays while it plays), `going` (something passing by), one shared frame loop |
| `wind.ts`, `cotton.ts` | The one wind, and how lines and tails are drawn |
| `Hero.tsx`, `heroFilm.ts` | The opening ("First Flight"), the way through the clouds, "Fresh Wind" |
| `MarginLines.tsx`, `Settle.tsx`, `rising.ts` | The two lines beside the words; the parts of a section coming to their places, both ways |
| `Letter.tsx`, `DateKite.tsx`, `Countdown.tsx`, `Programme.tsx`, `Venue.tsx`, `Reply.tsx` | The letter, the date's kite with its ribbon, the programme's tags, the venue, reply and gift |
| `Gallery.tsx`, `galleryFilm.ts`, `gallery.css`, `Photographs.tsx` | "Paper Messengers", and the full-screen viewer |
| `Closing.tsx`, `closeFilm.ts` | "One Reel" |
| `Bar.tsx`, `Bar.css`, `Controls.css`, `sheet.tsx`, `Sheet.css`, `Backdrop.tsx`, `Thumb.tsx` | Tab bar, controls, the reply and gift sheets, the card |
| `text.tsx`, `icons.tsx`, `palette.ts`, `fonts.ts`, `theme.css` | Names and paired lines, icons, image paths, the English serif (Ovo), papers, buttons and every section after the first scene |

### Rules to keep

- What is shown depends only on where the page is, plus a small sway from the wind. The smooth wheel is the app's own Lenis: never add a second one.
- Lengths that live in two places: `WHITE` in `heroFilm.ts` with `--len` of `.kk-first` in `scene.css`, and `GROWN` in `closeFilm.ts` with `--len` of `.kk-closing` in `theme.css`. A longer `.kk-first` leaves the guest in front of an empty white screen.
- The scene behind the clear doors is the page's own. While `.kk-cue` is in the page the kites wait by CSS; `heroFilm.ts` reads that place and sets off from it, so nothing is swapped.
- `--step` is the tab bar's height and must match `Bar.css`. `--kx` and `--kn` in `scene.css` are the same number, once as a percentage and once plain.
- The gallery's length depends only on how many photographs there are, never on their shapes, so that nothing below it moves.
- The two lines stand at `--mx` at both edges of every section. A new section needs `<MarginLines />`, or the lines break.
- One wind, from the left. Everything that sways reads `wind.ts`. It stops while a dialog is open or the tab is hidden.
- White words on the sky and vermilion words on blue are too faint: words over the sky are ink on pale sky. The gallery's title is the one white line, on the deepest blue.
- For less motion there is no film: the photographs stand one under the other, and the vine is grown. The sky over the meadow then begins higher (`.kk-closing:not([data-film])`), or the cloud would cover the names.
- Size with `cqw`, never `vw`, in anything a preview shows. Parents of a held scene use `overflow: clip`.
- The gift KHQR stays on plain white, unscaled and still. After any change in `Sheet.css`, scan a screenshot of the sheet.
- The kites are never called bride and groom, and the page tells no belief or story about them.

## What needs a Khmer reader's check

These lines were written for this design and are not from an approved source.

| Line | Where | Question |
| --- | --- | --- |
| ខ្លែងខ្មែរ | Template name ("Khmer Kite") | Right spelling, and fitting as a design's name? Would ខ្លែងឯក be better? |
| ផ្កាម៉នីងគ្លរី | Photo credits on `/terms` | This only spells the English name. What is the common Khmer name of the blue morning glory? |
| ចុចដើម្បីបើក · ចុចដើម្បីរំលង | Cover button, and while it opens ("Tap to open", "Tap to skip") | Natural? |
| សូមគោរពអញ្ជើញ · ជូនចំពោះ | Greeting on the cover, and in the letter | Right before a guest's title and name? |
| ពេលវេលានៅសល់ | Over the countdown ("Until we meet") | Warm enough? |
| ថ្ងៃដែលយើងរង់ចាំបានមកដល់ហើយ · សូមអរគុណដែលបានអបអរជាមួយយើងខ្ញុំ · យើងខ្ញុំរីករាយណាស់ ដែលបានអបអរជាមួយលោកអ្នក | Countdown, on the day and after it | Tone towards elders |
| រូបភាពអនុស្សាវរីយ៍ | Gallery title | Natural for photographs taken before the wedding? |
| សូមប្រាប់យើងខ្ញុំថា លោកអ្នកអាចអញ្ជើញមកបានឬទេ ដើម្បីយើងខ្ញុំរៀបចំទទួលស្វាគមន៍។ | Reply | Tone towards elders |
| វត្តមានរបស់លោកអ្នក គឺជាអំណោយដ៏ថ្លៃថ្លាបំផុតសម្រាប់យើងខ្ញុំ។ ប្រសិនបើលោកអ្នកចង់ផ្ញើចំណងដៃ សូមស្កេន KHQR របស់យើងខ្ញុំ។ | Gift | Polite enough when speaking of money? |
| ទៅខាងលើ · មើលរូបភាព | Closing buttons ("To the top", "The photographs") | Natural? |
| សម្រាប់វត្តមាន និងពរជ័យរបស់លោកអ្នក។ | Closing | Tone towards elders |

The couple's mark is the first letter of each name (for example ដ&ស): is one letter right for names that begin with a subscript or a vowel sign? The kites and their kbach should also be looked at by somebody who makes or flies Khleng Ek.

## Artwork (`public/templates/khmer-kite/`)

| Files | Source | Rights |
| --- | --- | --- |
| `kite-white`, `kite-red`, `bow`, `thumb-white`, `thumb-red` | Modelled and rendered in Blender for this design, after photographs of real Khleng Ek; their kbach is the pattern below | Own work |
| `sky-wide`, `sky-tall`, `thumb-sky` | Canva AI, MAHe1YToOWs | Generated |
| `meadow-tall`, `meadow-wide` | Canva AI, MAHe1bmkzoc, MAHe1QLKarM | Generated |
| `cloud`, `bank`, `hem` | Canva AI, MAHe1ZG-IAw; the bank and the hem are laid out from that one cloud | Generated |
| `reel`, `grass`, `rod-h`, `rod-v`, `paper`, `kbach` | Canva AI, MAHe1ZR0DNg, MAHe1QV4wUg, MAHe1ea1eVI, MAHe1c1rM3U, MAHe1RBOz-4 | Generated |
| `box` (the woven frame round the gift QR) | Drawn by a script for this design | Own work |
| `bloom`, and the bloom in `spray` | [HeavenlyBlueMorningGlory](https://commons.wikimedia.org/wiki/File:HeavenlyBlueMorningGlory.JPG), Erin Metcalf | Public domain |
| `pressed` | [WTMTL t54 20110829 0343](https://commons.wikimedia.org/wiki/File:WTMTL_t54_20110829_0343.JPG), Lorraine Deslauriers, Nicolas Sauvé, Josiane Lévesque | CC BY 3.0, credited on `/terms` |
| `bloom-side` | [JGS Morning Glory](https://commons.wikimedia.org/wiki/File:JGS_Morning_Glory.jpg), Gregography | CC BY 3.0, credited on `/terms` |
| `leaf`, and the leaves in `spray` and `pressed` | [Ipomea leaves](https://commons.wikimedia.org/wiki/File:Ipomea_leaves.JPG), Dinkum | CC0 |
| `buds`, and the buds in `spray` and `pressed` | [Ipomee tricolor](https://commons.wikimedia.org/wiki/File:Ipomee_tricolor.JPG), Hugues CREPIN | CC BY-SA 3.0, credited on `/terms`; the edited picture is shared under the same licence |

The vine's stem and tendril are drawn in the page (`Closing.tsx`). Originals, cut-outs, the Blender script and the test tools are outside the repo, in `D:\chongdai\template-source\khmer-kite-source` (its README.txt says how to use them).
