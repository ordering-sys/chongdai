# Peacock Dance (របាំក្ងោក)

Premium, for weddings and engagements (templates `peacock-dance` and `peacock-dance-engagement`). "A Morning in Pailin": two cobalt doors with a copper pull shaped like the eye of a feather swing open on a garden where a real peacock turns its spread train to the guest. The same fan of feathers stands round the couple's portrait, one copper line runs through the page as an arc or a rule, the photographs are chosen from the eyes of a small fan, and at the end a peahen walks up to him.

The colours and the garden are inspired by Pailin. The page claims nothing about a ceremony, a dance's meaning or a real place, and new text must not either.

What is shown depends on where the page is: the scenes run forwards going down and backwards going up. The gallery also plays by itself, by moving the scroll. Only the opening, the breeze (falling blossoms, swaying flowers, the breathing fan), the two birds at the end and the ripple at the top run by their own clock.

## How it is built

| File | What it holds |
| --- | --- |
| `scene.css` | The page's measures and every section, the still card, the tab bar |
| `opening.css` | The closed doors and the opening's time line |
| `film.ts`, `watch.ts` | The scroll film: `going` (something passing by), `wind` (a paused animation wound to a place), one shared frame loop |
| `motion.css`, `Breeze.tsx` | What moves in the breeze, and what arrives with the scroll (words, times, countdown, map, guide, the drifting feather) |
| `reel.ts` | The gallery's one loop: which photograph the scroll is at, and the auto-scroll |
| `fan.ts` | The fan round the portrait: one real feather drawn many times on one canvas, and the copper ripple |
| `quiet.ts`, `trip.ts` | When movement rests (off screen, under a sheet or the viewer, hidden tab); the ripple that is armed at the end and spent at the top |
| `Doors.tsx`, `Leaf.tsx`, `Cover.tsx` | "The First Display", one door, the closed doors held still for previews |
| `Hero.tsx`, `Arc.tsx` | The portrait before the fan; the copper line |
| `Day.tsx`, `Programme.tsx` | The date and countdown; the programme and the ring that marks where the guest is |
| `Gallery.tsx`, `Photographs.tsx` | "Eyes of the Feather" and the full-screen viewer |
| `Know.tsx` | Good to Know: how to reply and how to send a gift |
| `Closing.tsx` | "Across the Clearing" |
| `Bar.tsx`, `Controls.css`, `sheet.tsx`, `Sheet.css`, `Thumb.tsx` | Tab bar, music and language buttons, the reply and gift sheets, the card |
| `text.tsx`, `icons.tsx`, `palette.ts` | Names and headings, icons, image paths |

### Rules to keep

- `OPENING` in `Doors.tsx` and the time line in `opening.css` say the same times. Change both.
- The film never holds anything up. If it is not playing 2.1 s after the tap (`LATE`), or the guest asked for less data or less motion, a still of its last moment is shown instead.
- A second tap or key ends the opening, and that tap must not press what lies underneath (`swallowTaps`).
- Nothing crosses the photograph in the oval: no feathers, no writing.
- `public/templates/peacock-dance/fan.webp` is a picture of what `fan.ts` draws, shown before the canvas is ready and for less motion. Remake it when the fan changes.
- The auto-scroll moves the page itself, in the frame loop Lenis runs in. Its pace is `EACH`, `REST` and `CHOSEN` in `reel.ts`. A wheel, touch or key stops it at once; it goes on the way the guest was going, never past the gallery and never on to a photograph that hasn't loaded. It doesn't play in previews, behind a sheet or the viewer, after Pause, or for less motion.
- The held gallery must fit between the page's buttons and the tab bar: `--rest` in `scene.css` is the height of everything but the print and the eyes. Wide, low windows get the print beside its feathers.
- `#pd-gallery` is the section, not its heading: the heading is held on the screen, so a link to it would land in the wrong place.
- Arrivals are CSS scroll timelines (`animation-timeline: view()`) and use `translate` and `scale`, so they never fight a `transform`. A browser without them (iPhones before iOS 26, some Firefox versions) shows everything settled.
- Blossoms fall behind the content and at the edges, never behind words. The breeze runs only in a scene with `data-live`.
- The shared sheets stay mounted while closed, so `quiet.ts` watches the `open` attribute, not whether a dialog exists.
- The hen's frames all show the same ground: her steps carry her over it. Moving her sheet as well would make her slide.
- Good to Know never speaks of a gift without the host's KHQR, never asks for a reply once replies are closed, and never says that a payment was made.
- Names too long for the usual size set `data-long`; check the hero at 667 × 375 as well when changing them.
- Size with `cqw` and `--ph`, never `vw` or `vh`, in anything a preview shows. The doors are the exception (the still card replaces the measures).
- The gift KHQR stays on plain white, unscaled and still.

### Less motion

The doors fade, the last still of the film stands in for it, the fan is open, nothing falls or sways, the gallery is not held and its photographs change only by hand, and both birds already stand in their last place.

## Art and licences

Work files are kept outside the repository (`template-source/peacock-dance-source`, with a `README.txt`). The flower is blue plumbago, *Plumbago auriculata*.

| Picture | Source | Licence |
| --- | --- | --- |
| `display-*`, `clearing-*`, `haze-*`, `bush`, `near-tall` | "Peacock dance, at Botanical Garden Hyderabad" by KCVelaga, refined by Rihaan180, Wikimedia Commons | CC BY-SA 4.0 |
| `hen` | Frames of "Peacock Courtship and Mating Ritual in the Wild" by Rohit Sharma, Wikimedia Commons | CC BY-SA 4.0 |
| `cock` | Frames of "Peacock walking and eating" by Mx. Granger, Wikimedia Commons | CC0 |
| `feather`, `fan`, `tip` | "Pavo cristatus feather-scan" by László Szalai (Beyond silence), Wikimedia Commons; its eye from "Pavo cristatus feather-mx" by Beyond silence | Public domain; CC BY-SA 3.0 |
| `spray`, `floret` | "Plumbago auriculata 5Dsr 1-2646" by SAplants, Wikimedia Commons | CC BY-SA 4.0 |
| `cluster` | "Fleur Plumbago Auriculata Zaghouan NP" by El Golli Mohamed, Wikimedia Commons | CC BY-SA 4.0 |
| `head` | "Plumbago auriculata (7)" by Dinkun Chen, Wikimedia Commons | CC BY-SA 4.0 |
| `leaf-*`, `eye`, `oval` | Modelled and rendered for this design in Blender | Own |
| `plaster`, `shadow` | Made for this design by a script | Own |
| Surfaces of the rendered pieces | Poly Haven | CC0 |

The photos and films were cut out, retouched and recoloured. The ones that ask for credit are listed on `/terms` (`peacockDancePhotoCredits` in `modules/legal/content.ts`).

The film shows a train that is already raised turning from its edge to the full disc, not one that rises from the ground.

## What needs a Khmer reader's check

These lines were written for this design and are not from an approved source.

| Line | Where | Question |
| --- | --- | --- |
| របាំក្ងោក | Template name ("Peacock Dance") | Fitting as a design's name? |
| ចុចដើម្បីបើក · ចុចម្តងទៀតដើម្បីរំលង | Door button, and while they open ("Tap to open", "Tap again to skip") | Natural? |
| ថ្ងៃមង្គល · អនុស្សាវរីយ៍ · ទីកន្លែង · ព័ត៌មានគួរជ្រាប | Headings ("The day", "Moments", "The venue", "Good to Know") | Right tone towards elders? |
| ថ្ងៃដែលយើងរង់ចាំបានមកដល់ហើយ | In place of the countdown once the day has come | Natural, also days later? |
| លេងរូបភាព · ផ្អាក · លេងម្តងទៀត · ជ្រើសរើសរូបភាព | The gallery's buttons, for screen readers | Clear? |
| The lines in `Know.tsx` | How to reply, how to send a gift | Polite and clear? |
| ការឆ្លើយតបតាមអនឡាញបានបិទហើយ។ សូមប្រាប់កូនកំលោះ កូនក្រមុំដោយផ្ទាល់។ | When replies are closed | "Groom and bride" is also shown for engagements: acceptable? |
| ផ្កាភ្លុមបាហ្គោ · ក្ងោកញី · ភ្នែកនៃរោមក្ងោក | Photo credits on `/terms` | Common names of plumbago, the peahen and the eye of the feather? |
