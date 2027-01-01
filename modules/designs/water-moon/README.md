# Water Moon (បណ្ដែតប្រទីប)

Premium, for weddings and engagements (templates `water-moon` and `water-moon-engagement`). "A River of Candlelight": two dark pavilion doors with silver leaves open on a wide river under the moon, where a lantern of folded banana leaves carries the couple's portrait up to the guest. The vein of a leaf that passes close by becomes the line over an ivory letter, a silver crescent holds the date, small wooden ferries bring the photographs, and at the end two lanterns go downstream side by side while an egret leaves the far bank.

The lanterns, leaves and river are inspired by candlelit lanterns on Cambodian rivers. The page claims nothing about a ceremony, a belief, a temple or a real place, and new text must not either. The lanterns stay on the water; there are no sky lanterns.

What is shown depends on where the page is: every scene runs forwards going down and backwards going up. The gallery also scrolls by itself. Only the opening, the small life of flames and water, the fish, the egret and the ripple at the top run by their own clock.

Tablets and computers keep the shared 480 px column, with the river at night round it (`Backdrop.tsx`). Only a phone on its side has the whole window.

## How it is built

| File | What it holds |
| --- | --- |
| `scene.css` | The page's measures and every section, the still card, the tab bar |
| `opening.css` | The closed doors and the opening's time line |
| `motion.css` | The lantern's way in, what moves by itself, and what arrives with the scroll |
| `film.ts`, `watch.ts` | The scroll film: `going` (something passing by), `wind` (a paused animation wound to a place), one shared frame loop |
| `reel.ts` | The gallery's one loop: which photograph the scroll shows, and the scrolling by itself |
| `Backdrop.tsx` | The river at both sides of the column on tablets and computers |
| `quiet.ts`, `trip.ts` | When movement rests (off screen, under a sheet or the viewer, hidden tab); the ripple that is armed at the end and spent at the top |
| `River.tsx`, `Flame.tsx` | The river (a still, then its loop); a flame, a small lantern |
| `Doors.tsx`, `Leaf.tsx`, `Cover.tsx` | "The Lantern Arrival"; one door, the lotus lock, and what stands on the sill; the closed doors held still for previews |
| `Hero.tsx` | "The Floating Leaf Lantern", its way in, the fish |
| `Day.tsx`, `Programme.tsx` | The crescent, date and countdown; the programme and the light that marks where the guest is |
| `Gallery.tsx`, `Photographs.tsx` | "The Moon Ferry" and the full-screen viewer |
| `Know.tsx` | Good to Know: how to reply and how to send a gift |
| `Closing.tsx` | "Two Lights Downriver" and the egret |
| `Bar.tsx`, `Controls.css`, `sheet.tsx`, `Sheet.css`, `Thumb.tsx` | Tab bar, music and language buttons, the reply and gift sheets, the card |
| `text.tsx`, `icons.tsx`, `palette.ts` | Names and headings, icons, image paths |

### Rules to keep

- There is no cut between the opening and the page. The doors are see-through where they are open, and what stands behind them is the page's own first scene: `Hero` waits (`data-phase="wait"`), arrives and rests. So the times are in three places: `OPENING` in `Doors.tsx`, `opening.css` and `data-phase="arrive"` in `motion.css`. Change them together.
- The lock is there twice: whole over the seam (`.wm-lock`, it turns a quarter) and as a half on each leaf (`.wm-latch`, it goes with the door). They change places at 0.9 s, just as the doors start, when the turned lock looks like the unturned one: its petals are eight-fold. A new lock needs the same symmetry.
- The moonlight on the doors (`.wm-sheen`) is masked by `silver-l/r.webp`, made from the door pictures. After a new render of the doors, export those again too.
- `wind()` beats CSS. Never give the element it moves an opacity or transform of its own in CSS; put that on a parent or a child (as `.wm-hero-words > *` does).
- The river pictures are laid by their horizon, not by their edges: `--hy` is where the far bank stands, `--own` where it is in the picture. Whatever comes from or goes to the distance scales about that line (`transform-origin`).
- The gallery scrolls by itself by moving the page in Lenis's frame loop (`reel.ts`, the numbers are at its top). The scroll position alone says which photograph is shown, so it runs both ways. It begins after the guest has rested 1.3 s, goes the way they were going and ends on the last (or first) photograph. Any wheel, touch, key, sheet, viewer or hidden tab stops it; it goes on when they rest again, and not at all while Pause is on. Previews and less motion never start it. Never touch the music or the focus from it.
- It does not play on to a photograph that has not loaded.
- The river behind the boats is moved on `.wm-river-set`, inside its frame. Moving `.wm-cam` sideways shows the picture's edge.
- The prints are decoded with the paint (`sync` on `Photo`), or a boat that has just come into view is empty for a moment.
- The "Made with" line lies over the foot of the last river (`.wm-end`), so the last scene and the names still hold at the very bottom of the page. Don't put it under the river again.
- A photograph is printed in its own shape and nothing stands in front of it: the ledge, posts, canopy and rail are measured round it (`.wm-boat`).
- Say a photograph's number aloud only when the guest chose it.
- The gift QR stays still, on white. The silver line and the leaf are outside its quiet margin.
- Arrivals are CSS scroll timelines (`animation-timeline: view()`) and use `translate` and `scale`, so they never fight a `transform`. A browser without them shows everything settled.
- The egret and the fish are frame sheets. They run once for each visit, always forwards, and are out of sight or at rest at the end.

## Pictures and films (`public/templates/water-moon/`)

| File | Source |
| --- | --- |
| `river-*.webp/.mp4`, `rise-*.webp/.mp4`, `glow.webp` | Our own: a river of moving waves drawn by a program, with whole wave periods so that the 5 s loop has no seam. The treeline comes from the Poly Haven HDRI "Narrow Moonlit Road" (CC0) and the moon from NASA's LRO colour map (public domain) |
| `lantern`, `crown`, `rim`, `candle`, `hull`, `roof`, `lock`, `pull`, `crescent`, `door-l`, `door-r`, `silver-l`, `silver-r` | Our own 3D models rendered in Blender. Wood: Poly Haven textures (CC0), the doors "Dark Wood". Leaves: the banana leaf photo below |
| `timber.webp` | Poly Haven "Dark Wood" (CC0) |
| `fish.webp` | Our own rigged 3D fish, 30 frames: its bend travels from the body to the tail |
| `spray.webp` | ["Tuberoses"](https://commons.wikimedia.org/wiki/File:Tuberoses.jpg), BARAKAT2011, CC BY-SA 3.0, cut out |
| `florets.webp`, `bloom.webp` | ["Tuberose 2"](https://commons.wikimedia.org/wiki/File:Tuberose_2.jpg), Apurv013, CC0, cut out |
| `band.webp`, `point.webp` | ["Banana leaf close up"](https://commons.wikimedia.org/wiki/File:Banana_leaf_close_up.jpg), Hysocc, CC BY-SA 3.0, recoloured |
| `egret.webp` | ["Little Egret-1000781, Dingle Peninsula, Co. Kerry, Ireland"](https://commons.wikimedia.org/wiki/File:Little_Egret-1000781,_Dingle_Peninsula,_Co._Kerry,_Ireland.webm), Maoileann, CC BY-SA 4.0: 30 frames of the film, cut out and recoloured for the night |
| `flame.webp` | Our own |

The CC BY-SA ones are listed on `/terms` (`photoCredits` in `modules/legal/content.ts`). The four opening pictures are screenshots of the closed doors at 390 × 720.

## Khmer to have read by a native speaker

- Headings: អនុស្សាវរីយ៍ (Moments), ព័ត៌មានគួរជ្រាប (Good to Know), ទីកន្លែង (The venue), ថ្ងៃមង្គល (The day).
- Buttons: ចុចដើម្បីបើក, ចុចម្តងទៀតដើម្បីរំលង, លេងរូបភាព, លេងម្តងទៀត, ជ្រើសរើសរូបភាព.
- The countdown's end: ថ្ងៃដែលយើងរង់ចាំបានមកដល់ហើយ.
- The credits on `/terms`: ផ្កាធូបឺរ៉ូស (tuberose) and កុកស (white egret).
- That folded banana-leaf lanterns, a leaf-fringed ferry and tuberose sit well with a wedding and an engagement.
