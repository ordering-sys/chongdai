# Shadow Theatre (ល្ខោនស្បែក)

Premium, for weddings and engagements (templates `shadow-theatre` and `shadow-theatre-engagement`). "When Two Shadows Meet": two pierced timber doors open on a woven screen with a lamp behind it. Two leather bird puppets come in on their rods, touch beaks and raise their wings round the couple's portrait. A flame-tree branch passes close by and lays its shadow on an ivory letter, a pierced arc stands over the date, photographs change behind a moving wing, and at the end both birds sit on one branch.

The design is inspired by Cambodian shadow theatre. It is not a copy of a museum piece and the page claims nothing about a ceremony, a belief or a story, and new text must not either. The two birds are equals: the same size and the same gestures, different only in their crest and the cuts of their feathers. Never call one of them the bride or the groom.

What is shown depends on where the page is: every scene runs forwards going down and backwards going up. The gallery also scrolls by itself. Only the opening, the lamp's small breath, the puppeteers' hands, the petals and the line of light at the top run by their own clock.

Tablets and computers keep the shared 480 px column, with dark timber round it (`Backdrop.tsx`). Only a phone on its side has the whole window.

## How it is built

| File | What it holds |
| --- | --- |
| `scene.css` | The page's measures and every section, the still card, the tab bar |
| `rig.css`, `Bird.tsx` | The two puppets: their joints, rods and resting poses |
| `opening.css` | The closed doors and the opening's time line |
| `motion.css` | The birds' way in, what moves by itself, and what arrives with the scroll |
| `film.ts`, `watch.ts` | The scroll film: `going` (something passing by), `wind` (a paused animation wound to a place), one shared frame loop |
| `reel.ts` | The gallery's one loop: which photograph the scroll shows, and the scrolling by itself |
| `quiet.ts`, `trip.ts` | When movement rests (off screen, under a sheet or the viewer, hidden tab); the line of light, armed at the end and spent at the top |
| `Doors.tsx`, `Leaf.tsx`, `Cover.tsx` | "The First Flame"; one door and the blossom lock; the closed doors held still for previews |
| `Hero.tsx`, `Petals.tsx` | "The Carved Screen" and the few falling petals |
| `Day.tsx`, `Programme.tsx` | The pierced arc, date and countdown; the punched strip and the light that marks where the guest is |
| `Gallery.tsx`, `Photographs.tsx` | "The Shadow Play" and the full-screen viewer |
| `Know.tsx` | Good to Know: how to reply and how to send a gift |
| `Closing.tsx` | "One Branch, Two Birds" |
| `Bar.tsx`, `Controls.css`, `sheet.tsx`, `Sheet.css`, `Thumb.tsx`, `Backdrop.tsx` | Tab bar, music and language buttons, the reply and gift sheets, the card, the sides of a wide window |
| `text.tsx`, `icons.tsx`, `palette.ts` | Names and headings, icons, image paths |

### Rules to keep

- There is no cut between the opening and the page. The doors are see-through where they are pierced, and behind them stands the page's own first scene: `Hero` waits (`data-phase="wait"`), arrives and rests. So the times are in three places: `OPENING` in `Doors.tsx`, `opening.css` and `data-phase="arrive"` in `motion.css`. Change them together.
- The lock is there twice: whole over the seam (`.st-lock`, it turns by one petal, 72°) and as a half on each leaf (`.st-latch`). They change places at 0.95 s, when the turned lock looks like the unturned one: the flower is five-fold. A new lock needs the same symmetry, or another angle.
- The glow through the boards (`glow-l/r.webp`) is made from the door pictures. After a new render of the doors, export those again too.
- A puppet's piece turns about its own pin and never changes shape. The joints in `rig.css` are measured in the artwork's units (`--b`), so a new render must keep the same boxes. The bird on the right is the left one in a mirror, with its own head and wing.
- `wind()` beats CSS. Never give the element it moves an opacity or transform of its own in CSS; put that on a parent or a child. The idle turns of the hands use `rotate`, so they add to the pose in `transform`.
- In the gallery the wing's line is the edge between two photographs (`RAISED`, `UNDER` and `slice` in `Gallery.tsx`). Exactly half way through the change the coming photograph takes over the number and the viewer; before that the outgoing one has them. Keep wing, cut and number on the one `t`.
- The gallery scrolls by itself by moving the page in Lenis's frame loop (`reel.ts`, the numbers are at its top). It begins after the guest has rested 1.3 s, goes the way they were going and ends on the last (or first) photograph. Any wheel, touch, key, sheet, viewer or hidden tab stops it; it goes on when they rest again, and not at all while Pause is on. It waits for a photograph that has not loaded. Previews and less motion never start it. Never touch the music or the focus from it.
- A photograph is printed in its own shape and nothing stands in front of it at rest.
- Say a photograph's number aloud only when the guest chose it.
- The gift QR stays still, on white. The brass line and the leather are outside its quiet margin.
- Arrivals are CSS scroll timelines (`animation-timeline: view()`) and use `translate` and `scale`, so they never fight a `transform`. A browser without them shows everything settled.

## Pictures (`public/templates/shadow-theatre/`)

| File | Source |
| --- | --- |
| `body`, `tail`, `head-a/b`, `wing-a/b`, `branch` | Our own puppets: shapes drawn for this design, cut and pierced in 3D and rendered in Blender. Leather: Poly Haven "Brown Leather" (CC0) |
| `door-l/r`, `lock`, `pull`, `arch`, `rail`, `post`, `arc` | Our own 3D models rendered in Blender. Wood: Poly Haven "Dark Wood" (CC0) |
| `glow-l/r`, `wing-shade`, `branch-shade` | Made from the pictures above |
| `cloth-tall`, `cloth-wide` | Our own screen and lamplight on Poly Haven "Rough Linen" (CC0) |
| `timber` | Poly Haven "Dark Wood" (CC0) |
| `spray` | ["Royal poinciana flower"](https://commons.wikimedia.org/wiki/File:Royal_poinciana_flower.jpg), Tharani sithuraj.S, CC BY-SA 4.0, cut out and recoloured |
| `bloom`, `petal` | ["Royal Poinciana 2"](https://commons.wikimedia.org/wiki/File:Royal_Poinciana_2.jpg), Danish971, CC BY-SA 4.0, cut out and recoloured |

The CC BY-SA ones are listed on `/terms` (`photoCredits` in `modules/legal/content.ts`). The four opening pictures are screenshots of the closed doors at 390 × 720. The 3D files and export scripts are kept outside the repository, in `template-source/shadow-theatre-source`.

## What we read about the art form

- UNESCO lists ["Sbek Thom, Khmer shadow theatre"](https://ich.unesco.org/en/RL/sbek-thom-khmer-shadow-theatre-00108): large leather panels without moving parts, a fire or projector behind a white screen, and performances connected with sacred occasions.
- Our birds have joints and rods, so they are closer to the small puppets (ល្ខោនស្បែកតូច, Sbek Touch) than to Sbek Thom. The page names neither and uses no Reamker figure.

## To have read by a native speaker and someone who knows the art form

- The name ល្ខោនស្បែក for a design with small, jointed bird puppets.
- That two birds from a shadow screen sit well with a wedding and an engagement, since large leather theatre has sacred uses.
- Headings: អនុស្សាវរីយ៍ (Moments), ព័ត៌មានគួរជ្រាប (Good to Know), ទីកន្លែង (The venue), ថ្ងៃមង្គល (The day).
- Buttons: ចុចដើម្បីបើក, ចុចម្តងទៀតដើម្បីរំលង, លេងរូបភាព, លេងម្តងទៀត, ជ្រើសរើសរូបភាព.
- The countdown's end: ថ្ងៃដែលយើងរង់ចាំបានមកដល់ហើយ.
- The credits on `/terms`: ផ្កាក្ងោក for the flame-tree flower (Delonix regia).
