# Blush Pavilion

A daytime walk down a blossom colonnade to a Khmer pavilion, and the pink Kwanzan cherry blossom.

## The painted artwork

`cover.jpg`, `frame-top.jpg`, `pillar-left.jpg`, `pillar-right.jpg` and `divider.png` come from the template's Canva designs (see `Cover.tsx` and `Sections.tsx`). The page is one colonnade: the blossom sky and capitals open it once, the pillars tile down both sides, and it ends on the lower part of `cover.jpg` (the pavilion and balustrade), so the guest walks from the cover to the pavilion.

## Its flower: the painting's own cherry blossom

The blossoms are cut from the template's own painted Canva art (`frame-top.jpg`), so every flower on the page matches the cover. (An earlier version used cut-out photographs; their edges looked fake next to the painting.) The sky was keyed out per row and its colour taken out of the petal edges. The painting's stone columns were keyed out by colour (beige, hue 18 to 40, unsaturated, where the petals are pink), so the boughs end in petals, not in a pale rectangle.

- `bough-left.webp`, `bough-right.webp`: the two boughs, cut straight along the top and their outer side. They reach over the doors from the top corners (`DoorsCanopy.tsx`), blur in the cover's foreground (`PvCoverShot`), and reach in from a pillar between parts (`SprigBreak` in `Sections.tsx`, the top edge masked out there).
- `spray-left.webp`, `spray-right.webp`: lighter sprays from the same boughs, cut straight on their outer side, for the other breaks. Each side uses its own piece (no mirroring), so the light stays the same.
- `bough-left-shadow.webp`, `bough-right-shadow.webp`: each bough's shadow, blurred once in the file at a third of the size, so nothing blurs while the boughs sway.
- `bloom-1.webp`, `bloom-2.webp`: single blooms, faded at the rim, for the door gust.

To feel alive rather than like a picture: each bough (`BlossomBough` in `art.tsx`) sways from its cut corner on two slow rhythms at once (`bp-sway` 6.4 s and `bp-sway-b` 3.9 s), so it never swings like a pendulum, and casts a soft shadow on the doors. The falling petals are drawn (`Petal`: notched tip, pale edge, pinker base, a midrib) and turn over in 3D as they drift (`BlossomBreeze`: `bp-drift`, `bp-sway-x`, `bp-flutter`); the far ones are smaller and softer. On the doors they fall from under the boughs, elsewhere the breeze carries them left to right, unlike the falling or rising flowers of other designs. Plain CSS in app/globals.css; every moving layer is its own compositor layer (`will-change`).

The doors (`Doors.tsx`, `DoorPanel.tsx`, `DoorArch`, `DoorRosette`) are carved and hinged: a raised arched panel and a lower panel in bevelled gold mouldings (a shadow line under, a lit line on top), a gold rosette, an ivory lacquer with a faint silk grain (`PAVILION_GRAIN`, a tiled SVG noise), shaded at the hinge and seam and under the lintel. On tap they swing open into the page in 3D (`hinged`), showing their thickness (a lacquer edge with a gold inlay, turned at 90°) and darkening as they turn from the light. The opening is staged like a film (`DoorsCanopy.tsx`): warm light leaks through the seam and widens, the boughs lift away, the doors swing, a gust of petals blows out. While closed, the boughs frame the top corners clear of the title, a glint of light crosses now and then (`bp-glint`), a few large blurred petals drift right in front of the lens, and the layers shift at different depths with the pointer (parallax; still on touch screens).

Scroll and opening motion is in `motion.tsx` (follows the page scroll, which Lenis smooths; still for "reduce motion"): sprigs grow in from their pillar as they scroll into view (`PvSprigIn`), the ending's pavilion rises into place (`PvPavilionRise`), and opening the doors sends a gust of blossoms out through the doorway (`PvDoorGust`). On the doors the boughs swing down under a gold lintel when the page loads (`DoorsCanopy.tsx`); opening the doors sends a gust of petals, turning over, out through the seam.

The page is filmed like a short video, each effect tied to the scroll: the cover is an opening shot (`PvCoverShot`: out-of-focus foreground boughs pull into focus when the doors open, then the camera moves in towards the pavilion while the foreground sweeps out of frame), the colonnade cross-fades over the cover's foot, sunlight slants between the pillars and drifts as the guest scrolls (`PvSunlight`), each heading comes into focus as it reaches the middle of the screen (`PvFocus`). Measured with the CPU slowed 4×: about 60 fps while wheel-scrolling once images have loaded.

Photos: the first photo is the couple's portrait on the invitation card, in a double gold arched frame, and again standing in the pavilion at the end (between its middle pillars, so it rises with the painting). All photos play in the gallery as a scroll film (`PvPhotoReel` in `Reel.tsx`): the part pins to the screen and each further scroll brings the next photo to the front in a gold 3 : 4 arch, its neighbours turned away like album pages, the front one settling from a zoom, with a counter and progress line; then the page moves on. Pinning needs the window to scroll, so in previews (a phone frame that scrolls itself), for "reduce motion" and for a single photo it is the swipeable fan (`PvPhotoFan` in `Gallery.tsx`, native scroll snap). Tapping a photo opens it whole (`<dialog>`, swipe or arrows, Escape to close). A countdown (`PvCountdown`, Khmer numerals, Cambodia time) sits under the date until the event starts.

Programme (`Programme.tsx`): when the day runs across morning, afternoon and evening (split at 12:00 and 17:00), tabs show one part at a time (arrow keys move between them); one part shows no tabs.

Bottom bar (`BottomNav.tsx`, the manifest's `chrome.Bar`): a small menu as on a wedding website. Home, Programme and Venue glide to their part (links, so Lenis scrolls them; ids in `ids.ts`, a plain module because the server sections read them), Gift and RSVP open the sheets, RSVP is the one maroon button, and a gold dot marks the part on screen.

## The cover and the ending as living paintings

`LivingCover.tsx` splits the Canva cover into layers: `cover-plate.jpg` is the cover with its two top boughs lifted out of the sky (the sky colour of each row filled in; over the columns the painted blossoms stay, since they sit at the boughs' pivot), then the sun blooming behind the ring with slow rays and haze (`light.tsx`), warm light in the pavilion with gold dust rising, the boughs laid back exactly where they were painted (`bough-*.webp` at x 0 and x 575 of 1080) so they sway, and petals letting go. At rest it is the painting. When the doors open the shot starts close on the pavilion and pulls back over 3.6 s while the lines come in one after another (`bp-cover-in`). The thumbnails and previews keep the flat `cover.jpg`.

The ending (`Finale` in `Sections.tsx`) gets the same light: late sun over the roof, warm light under it, gold dust and falling petals. No photo stands in the pavilion; the couple's portrait is only on the card.

## Slow-motion scroll

The manifest's `scroll` makes Lenis glide longer than the app's default (`lerp` 0.055, `wheelMultiplier` 0.7). Every scroll effect follows the scroll through a soft spring (`useSlowMotion` in `motion.tsx`: the sprigs, the cover dolly, the pavilion rise, the sunlight, the heading focus pulls and the photo film), so it keeps easing on for a moment after the page stops, also on phones where the page scrolls natively. Headings start unseen and fade in as they come into focus, so they never show as a blur. Measured with the CPU slowed 4×, after images load: doors p95 21 ms, cover p95 14 ms; at full speed 0 slow frames.

## Gallery and venue as scenes

The photo film (`Reel.tsx`) plays in front of its own scene: the photo in front, blurred wide behind the film and dissolving into the next as they change (`Backdrop`), under a blush veil. Each photo has a fading reflection on the floor below it, and a glint of light crosses its glass as it turns through the front.

The venue (`Venue.tsx`) is the arrival shot: the map sits in a gold arched window like the pavilion's, opens from the middle like an iris when it is well on screen, and flies in from over the city to the venue (`VenueMap`'s `arrive`), then a gold ring pulses where the pin stands. The venue's name has a slow gold light passing over it (`bp-shimmer`).

Filmed touches: while the photo film plays the edges dim like a lens vignette, the photo in front drifts in a slow Ken Burns move (`bp-kenburns`), a warm light leak flares as one photo hands over to the next, and a fine film grain sits over the scene. The venue's arched window pushes in as it rises up the screen, the venue's name is wiped on like a title card (`PvWipe`, both ways with the scroll), and after the map arrives a gold path draws in from the edge of the frame to the pin.

## Reply and gift as scenes

The reply (`Reply.tsx`, `PvReplyEnvelope`) is a blush envelope closed with a gold wax seal bearing the couple's initials. When it is well on screen the seal lifts away, the flap folds open in 3D and the reply card rises out of the pocket; the RSVP button is on that card and cannot be reached until it has risen.

The gift (`PvGiftReveal`) is the host's KHQR wrapped like a present: a gold ribbon and bow over the card. The ribbon parts, the bow lifts off and gold dust rises; tapping the card opens the gift sheet as before.

Both scenes (and the venue's iris) start only once they are above the bottom menu bar, so they never play out of sight behind it. With reduced motion they are shown already open.

## One language at a time

Like every design, Blush Pavilion shows one language at a time. It follows the guest page's KH/EN toggle: the toggle sets `<html lang>`, and a rule in `app/globals.css` hides every `lang="en"` element inside `.guest-one-lang` (the guest page and every invitation preview) when the page is Khmer, and every `lang="km"` one when it is English. So keep marking each Khmer and English line with its `lang`, and give numbers both a Khmer and a Western copy. A line that must show in either language (the English names on the cover) takes `lang-both`. English lines that are small subtitles beside the Khmer grow to full size when they stand alone (`[html[lang=en]_&]:` classes). The page loads in Khmer and switches after hydration if the guest picked English before.

## Programme and living flowers

The programme (`Programme.tsx`) is one list along a gold line, with no tabs. It plays with the scroll in both directions: the line draws down, a small label marks morning, afternoon and evening, and each event's card slides in and comes sharp as it rises up the screen. In a preview that scrolls itself and for "reduce motion" it is the same list, still.

Over the doors, each bough carries single blooms at its twig tips that nod on their own rhythm (`bp-nod`), so the bough moves in more than one piece. Falling petals tilt and roll but never turn fully edge-on, and cast a soft shadow (`bp-flutter`). Near the lens, soft discs of light drift (`bp-bokeh`), and a morning sun glows in the top corner with gold dust rising through it.

The boughs (`bough-*.webp`) are unmixed from `frame-top.jpg`, not keyed: the empty sky behind them is rebuilt as a smooth gradient, and each pixel is split into how much is blossom and how much is sky, with the sky's colour taken out. So petal edges stay soft and see-through with no blue fringe; where the stone pillars stand behind, only blossom pink and branch brown are kept. Their shadows are light (16 %) so they lie on the doors rather than float.

## Its own colours and icons

Blush Pavilion does not use the app's maroon, gold and ivory. Its palette is the `pv-*` tokens in `app/globals.css` (`@theme`), taken from the painting: blossom rose `pv-rose` for buttons and names, champagne golds (`pv-gold-light`, `pv-gold`, `pv-gold-deep`), warm paper `pv-paper`, blush `pv-blush`, and a plum-brown ink (`pv-ink`, `pv-ink-soft`) for text. Use these classes in its files, never the app's. The shared guest pieces it renders (invitation sentence, date, buttons) still name the app's colours, so the layout and its menu carry `.pv-theme`, which points those names at the palette inside this design only.

Its icons are its own too (`icons.tsx`): the pavilion's roof for Home, a clock with a blossom for the programme, a pin holding a small roof for the venue, a box tied with a blossom bow for the gift, and a letter with a wax seal for the reply.

Door detail (`DoorArch`): the raised panels are lit by an SVG lighting filter (`bp-relief`, light from the upper left) and their fields sit sunken (`bp-sunken`); gold pull handles by the seam and hinges on the outer edges make them read as real doors. "Add to calendar" and "Get directions" use the shared buttons with the design's own look (`className` and `icon`), and the venue map is graded warm to the page's blush.

## Real doors

The doors are a Khmer temple door, blush and ivory lacquer with champagne-gold kbach arches, lotus vines and ring handles, generated in Canva (1440 × 2560), split at the seam into `public/templates/pavilion/door-left.webp` and `door-right.webp` (540 px wide). `DoorPanel.tsx` shows each half with `object-cover`, pinned to the seam so the handles meet, and keeps the drawn thickness edge and the shade as the door turns. `DoorsContent.tsx` (the manifest's `doors.Content`) sets the heading and names on a small ivory plaque between the arches and the handles, and the open button on the plain lacquer below the vines. The swing (shared hinged doors) has two beats: a small unlatch give, then a 2 s even swing to 96° with a slight push-in, fading only in its last 22%; the shell keeps the doors for 2.3 s. Pavilion adds light that opens up from the seam and a warm flood through the doorway that settles onto the cover. `DoorArch` and `DoorRosette` in `art.tsx` are no longer used.
