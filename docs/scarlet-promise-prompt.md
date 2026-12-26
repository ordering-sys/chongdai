# Scarlet Promise — A Wedding on Red Silk

**Motion priority.** Advance the garden light and red thread on the way down. Retrace them smoothly on the way up, even when the guest reverses halfway. Keep the handscroll gallery under guest control.

**Copy the entire prompt below into Claude Code or Codex.**

```text
PROJECT: Chongdai
TEMPLATE NAME: Scarlet Promise
SUGGESTED KHMER NAME: ពាក្យសន្យាពណ៌ក្រហម
DESIGN ID: scarlet-promise
PLAN: Premium
EVENT TYPES: Wedding and Engagement
SIGNATURE FLOWER: Scarlet carnation
OPENING: The Red Silk Scroll
PORTRAIT FRAME: A circular moon gate
GALLERY: The Painted Handscroll
RETURN TO TOP: The Returning Thread
CLOSING: The Last Lantern
SCROLLING: Shared Lenis for wheel input, native touch momentum

============================================================
01. CREATIVE MISSION
============================================================

Build and verify a complete bilingual invitation for Chongdai.
A guest releases a red silk cord. A hanging scroll unfurls to
reveal the couple through a circular garden gate. The cord
continues through the invitation as a fine red thread. Later,
the guest unrolls a horizontal landscape of wedding photographs.
At dusk the thread ends in a knot beneath a lantern.

Use the scene titles as internal direction. Give guests simple
localized labels. Keep the couple's real information central.

============================================================
02. PRIORITY NOTE — CINEMATIC SCROLLING DOWN AND UP
============================================================

Direct the invitation like a continuous camera movement. Scroll
down to advance through the garden. Scroll up to retrace the
light, foreground depth and red thread. If the guest reverses
halfway, continue smoothly from that exact position. Pausing
should leave a composed, readable frame.

Separate reversible scenery from short entrance accents and
guest-controlled actions. Never rewind a selected photo, reset
a form, close the scroll or restart music on upward movement.

============================================================
03. PROJECT SCOPE
============================================================

Read AGENTS.md, modules/designs/README.md, modules/designs/types.ts
and relevant installed guides in node_modules/next/dist/docs/
before coding. Check git status, existing assets, registrations,
local history and migrations. Complete existing work in place
or create the design once. Preserve IDs and unrelated edits.

Keep changes focused on Scarlet Promise and necessary integrations.
Protect other templates and customer data. Do not commit, push,
deploy or apply remote migrations.

============================================================
04. ART DIRECTION AND CULTURAL CARE
============================================================

Create a contemporary Chinese-inspired wedding setting with
vermilion silk, black lacquer rollers, warm ivory paper, a pale
garden wall and a single circular opening. Use red carnations
for texture and fine brass fittings for highlights.

Keep the invitation appropriate for Cambodian hosts and guests.
Use the supplied ceremony data and approved Khmer and English
wording. Verify any traditional symbol before use. Avoid invented
calligraphy, official seals, religious symbols as controls and
unsupported claims about the couple's traditions.

============================================================
05. PALETTE AND LIGHT
============================================================

Lacquer shadow      #301518
Deep cinnabar       #781D27
Scarlet silk        #A92B32
Carnation red       #C54745
Warm ivory          #FBF4E6
Paper shadow        #E8D8BD
Antique brass       #B58B4B
Lantern amber       #F2C479
Cypress green       #30483E
Ink                 #292325

Use ivory on deep red and ink on paper. Reserve brass for edges,
roller caps and the thread clasp. Let the garden supply cool
green shadows. Preserve skin tones and check contrast throughout
the brightest lighting transition.

============================================================
06. FIRST SCREEN AT 390PX
============================================================

Show a partly opened vertical scroll suspended between lacquer
rollers. Place the event heading, names and date on the exposed
silk. Leave the lower roller high enough to reveal more of the
scroll on opening. Place the guest greeting on an ivory tag.

Center a tied cord above the lower roller. Make the knot and
localized opening instruction one generous button. Keep music
and language separate. Let long names wrap. On short screens
trim decorative space and allow the cover to scroll.

============================================================
07. THE SCARLET CARNATION
============================================================

Verify the current flower inventory. Source a licensed real
photographic cutout of red Dianthus caryophyllus for the opening
and falling petals. Keep the finely ruffled edges, green calyx
and natural changes in red. Prepare a full bloom, side bud,
short branch and two distinct petal shapes.

Use one small spray against the ivory tag, one bloom beside the
moon gate and a fallen petal at dusk. Light the edges gently so
the red flower remains distinct against red silk.

============================================================
08. IMAGE BRIEFS FOR THE SCROLL
============================================================

Create independent original layers. Keep text and portraits live.

THE SILK
Straight-on vermilion silk with a fine woven texture, subtle
tone-on-tone botanical jacquard near the edges, even light,
clean central writing area, no letters, shadows, rollers or knot.

THE ROLLER
A slender cylindrical black lacquer scroll rod with brushed brass
caps, soft reflected window light along its length, straight
front view, transparent exterior, complete ends, no text.

THE CORD
A single braided scarlet silk cord tied in a small loop with two
loose tails and a tiny plain brass clasp. Isolated transparent
background. Prepare separate tied and released states.

============================================================
09. IMAGE BRIEFS FOR THE GARDEN
============================================================

THE MOON GATE
Vertical 9:16 fine-art architectural wedding photograph, pale
limewashed garden wall with one perfectly circular opening,
slender dark stone rim, soft bamboo shadows from the upper left,
quiet foreground, transparent center, no figures or lettering.

BEYOND THE GATE
A shaded garden path, muted cypress foliage, distant tiled roof,
light mist and warm afternoon sun. Leave a quiet center for the
couple. Keep this layer separate from the wall and portrait.

DUSK
Same camera position and circular opening in blue evening light.
One unlit silk lantern hangs near the outer edge. Leave room for
the thank-you. Prepare its warm glow as a separate layer.

============================================================
10. ART BRIEFS FOR THE HANDSCROLL AND CREDITS
============================================================

Create a continuous horizontal ink-wash panorama on warm paper.
Use low distant hills, one bridge, a winding river and occasional
cypress branches. Keep quiet intervals for mounted photographs.
Prepare matching left and right edges for extending long albums.
No generated writing, fake stamps or embedded wedding portraits.

Inspect cutouts on ivory and dark red. Optimize WebP or AVIF
delivery. Document creators, sources, licences and generation
methods in the design README. Add required photo attribution to
photoCredits in modules/legal/content.ts. Disclose any gaps.

============================================================
11. THE RED SILK SCROLL OPENING
============================================================

0.00–0.30s  The brass clasp turns and the cord loosens.
0.30–0.75s  The tails fall to either side. The lower roller
            starts moving down and its contact shadow follows.
0.75–1.65s  Silk unrolls at its natural scale, uncovering the
            circular moon gate and the garden beyond.
1.65–2.25s  A carnation petal drifts across the outer rim.
            The couple's photograph resolves inside the gate.
2.25–2.65s  Names and date settle beneath the portrait.

Allow immediate skip. Reduced motion shows the completed portrait.
Never block access on audio or decorative image loading.

============================================================
12. OPENING ENGINEERING
============================================================

Inspect the shared Premium lifecycle and doors.Content, Overlay
and timing hooks. Keep the hanging scroll continuous across the
shared panel seam. Anchor the upper rod and translate the lower
rod. Reveal the silk with a moving clip boundary. Keep fabric
grain, text and faces at their natural proportions.

Use one progress value for the roller, reveal edge and shadow.
Match the final aperture to the live hero. Remove dismissed
layers from hit testing. Test rapid taps, skip, image failure
and reopening the preview.

============================================================
13. CINEMATIC SCROLL STORYBOARD
============================================================

PORTRAIT TO LETTER
Down: the foreground bloom moves past the stone rim while the
distant garden drifts more slowly. The cord reaches the paper.
Up: the thread draws back toward the clasp as the moon gate
reassembles around the still portrait.

LETTER TO DATE
Down: the thread follows the page margin and curves around the
day numeral. Up: it unwinds along the same route.

DATE TO CEREMONY
Down: an amber accent follows the event markers in order.
Up: it retraces the visible markers. Keep the wording still.

CEREMONY TO GALLERY
Down: the thread meets the painted river at the scroll edge.
Up: the river highlight returns to the itinerary. Keep the
chosen photograph and horizontal scroll position untouched.

VENUE TO CLOSING
Down: the courtyard cools to dusk and one lantern warms.
Up: the glow softens as daylight returns. Keep controls stable.

============================================================
14. LENIS AND REVERSIBLE MOTION ENGINEERING
============================================================

Use the existing GuestShell and useSmoothScroll integration.
Leave scroll.native unset or false. Start with shared lerp 0.085
and wheelMultiplier 0.9. Preserve the Motion frame loop, native
touch momentum, modal pauses and reduced-motion bypass. Never
start a second Lenis instance or animation loop.

Use Motion useScroll and useTransform or existing equivalents
for continuous progress. Measure stable wrappers in the actual
scroll container. Animate inner layers. Start with 8–20px of
depth travel. Drive the thread's stroke length from progress.
Avoid per-frame React state and repeated layout reads.

Inspect components/motion/Motion.tsx. The shared useShow helper
currently uses once: true. Use a design-local repeatable reveal
gated by DoorsOpenContext for short accents. Re-arm after full
exit. Keep shared defaults intact. Never remount interactive
content to replay animation. Check guest and editor separately.

============================================================
15. RETURN TO TOP — THE RETURNING THREAD
============================================================

After the open hero fully leaves view, arm one return accent.
On upward re-entry or a fast Home jump, a fine glint travels
along the red cord to the clasp. One petal settles beside the
gate. Finish in about 900ms with the portrait visible.

Disarm after playback. Ignore bounce, tiny reversals, layout
shifts and sheet dismissal. Cancel stale animation on rapid
navigation. Keep the scroll open, the music position unchanged
and the gallery selection intact. Use a still under reduced motion.

============================================================
16. THE PORTRAIT AND FORMAL LETTER
============================================================

Use a true circular aperture on every screen. Keep the flowers
and rim outside faces. If a group cannot fit, show the complete
photo below a smaller moon gate. Without a portrait, frame live
names against the garden. Never invent people or memories.

Transition to ivory paper for family names, invitation wording,
guest greeting and ceremony details. Let the red thread follow
one margin. Stack long family names and omit blank fields with
their separators. Keep all essential text readable at rest.

============================================================
17. EXCLUSIVE GALLERY — THE PAINTED HANDSCROLL
============================================================

Mount the couple's photographs along one continuous landscape.
Place a lacquer roller at each side of a viewing window. Moving
the artwork reveals the next part of the river, so guests see
the scenery between photographs as well as the prints.

PHONE
Show one generous photograph, a narrow glimpse of the landscape
ahead and a silk pull tab. Place Previous, Next and All photos
below. Display localized position such as 3 / 12 or ៣ / ១២.

DESKTOP
Widen the window to reveal more landscape and neighboring prints.
Keep the active image central when resizing. Keep rollers fixed
to the viewing window as the artwork moves behind them.

UNROLL
Let guests pull the tab horizontally or use buttons. Translate
the entire landscape and mounted prints as one continuous strip.
Rotate the roller highlights in proportion to travel. A short
drag previews the ink painting and settles back. A deliberate
drag settles at the next photo. Animate a button step over
about 500ms. Keep the image flat and the paper grain stable.

============================================================
18. GALLERY CONTROLS AND EDGE CASES
============================================================

Use a localized thumbnail index for direct jumps. Preserve source
order and individual aspect ratios. Derive positions from actual
mount widths. Keep the selected photo after rotation, language
changes, sheet dismissal and vertical scroll re-entry.

Allow vertical panning and pinch zoom. Prefer normal scrolling
for diagonal movement. Handle pointer cancellation and suppress
accidental taps after a drag. Never hijack the wheel, pin the
gallery, autoplay or advance photos through vertical scrolling.

Tap a photo to enlarge. Support swipe, visible controls, keyboard,
Escape, close, focus return and scroll restoration. Sync the last
viewed photo to the strip. For zero photos keep the preview anchor
only. For one use a single framed print. Handle broken photos
without blocking navigation. Reduced motion changes instantly.

============================================================
19. DATE AND CEREMONY PROGRAMME
============================================================

Set the day inside a circular vermilion impression. Put month,
year and time in clear live type beside it. Use existing timezone
helpers and localized countdown units. Support long labels and
expired events. Avoid per-second screen reader announcements.

Use a fine red thread to connect small brass ceremony markers.
Place the time and title in aligned columns. Stack on narrow
screens. Preserve actual order and wording. Never invent events.

============================================================
20. VENUE AND ARRIVAL
============================================================

Show the actual venue, photograph, time, address and directions
on ivory. Give the location pin a circular opening echoing the
moon gate. Use existing map handlers. Hide unavailable actions.
Keep the illustrated garden separate from real venue information.

============================================================
21. RSVP — THE KNOTTED REPLY
============================================================

Use a cream reply card with a narrow scarlet binding. Preserve
attendance, guest count, validation and submission. Keep labels
visible and submit reachable above the keyboard. Retain valid
entries on errors and prevent duplicate submissions.

After confirmed success, the two loose thread ends meet in a
small knot beside the localized confirmation. Keep success clear
without motion. Verify dialog focus and return to the trigger.

============================================================
22. THE GIFT ENCLOSURE
============================================================

Use a red silk outer sleeve and a square white QR insert.
Preserve all modules, sharp edges and the full quiet zone.
Keep thread, shadows, texture and flowers outside the white area.

Preserve payment methods, bank details and copy feedback. Test
tab changes, long names and copy failure. Verify scanning with
safe local fixtures. Never initiate a payment.

============================================================
23. THE LAST LANTERN
============================================================

Return to the moon gate at dusk. The cord from the opening now
hangs beneath a single lantern. Set the names and localized
thank-you in the quiet space inside the gate. Let the light
settle. Keep the action bar reachable. Never automatically roll
up the invitation or reset the photographic handscroll.

============================================================
24. CUSTOM ICONS AND GUEST CONTROLS
============================================================

Draw consistent SVG controls for calendar, clock, location,
directions, unroll, index, enlarge, music, language, RSVP, gift,
copy, success, errors and close. Use the circular opening and
roller caps as visual references. Check silhouettes at 20–24px
with touch areas of at least 44px.

Use a deep cinnabar bar with ivory labels and safe-area padding.
Give music a brass-edged lacquer button with a clear play or
pause symbol. Preserve customer-selected audio and actual state.
Start playback only through permitted interaction. Keep the
invitation complete in silence.

============================================================
25. KHMER AND ENGLISH TYPESETTING
============================================================

Verify the suggested Khmer title and flag uncertainty for native
review. Use lib/event-types.ts and the existing lang="km",
lang="en", lang-both and lang-sep conventions. Localize headings,
controls, dates, numerals, times and photograph positions.

Keep Khmer line height at least 1.6. Preserve stacked marks.
Avoid forced tracking and character-level reveals. Use complete
lines. Test long names, mixed scripts and enlarged text. Choose
a restrained editorial serif for English names.

============================================================
26. COMPONENT ORGANIZATION
============================================================

Place code under modules/designs/scarlet-promise/ and artwork
under public/templates/scarlet-promise/. Follow current index.ts,
Layout.tsx, Thumb.tsx, Doors.tsx and README.md conventions.
Keep the manifest server-readable. Isolate browser motion and
handscroll state in client files. Use scoped styles and existing
doors, CoverCard, chrome.Bar and GiftQrFrame hooks. Avoid shared
design-ID checks and private imports from other designs.

============================================================
27. REGISTRATION AND EDITOR
============================================================

Update TEMPLATE_LAYOUTS and matching rows in lib/mock-data.ts,
modules/designs/registry.ts, modules/designs/layouts.tsx and the
design README table. Follow the current model for both event
types. Check migration IDs and timestamps. Keep mock and database
values aligned.

Theme: bg #FBF4E6, fg #292325, accent #781D27, ctaFg #FFFFFF,
layout scarlet-promise.

Preserve data-preview-section markers for card, schedule, gallery
and venue. Verify editor jumps, reopening and template switching.

============================================================
28. THUMBNAIL AND RESPONSIVE PERFORMANCE
============================================================

Show a partially unrolled red scroll around the circular portrait,
one brass cap and a carnation. Keep faces readable at small sizes.
Check sm, md and lg in picker, landing, preview and editor.
Keep static covers still where required.

Test 320, 360, 390, 430 and 768px plus desktop and landscape.
Check short screens and safe areas. Load the cover and portrait
first. Use lightweight landscape segments and nearby photos for
the handscroll. Avoid one enormous bitmap. Reserve dimensions
and clean up observers, timers, listeners and frames.

============================================================
29. PROJECT REVIEW AND TESTS
============================================================

Follow AGENTS.md. Never run file-editing or deleting skills on a
dirty tree without approval. Use webapp-testing only on a local
app with synthetic data. After UI changes use unslop-anything in
review mode only. Never use treat, impeccable, fast-anything or
shrink-anything for this task.

Run npm run build and relevant lint, type and project tests.
For backend or security changes including a migration, run
safe-anything . --offline and report High findings.

Test both languages and event types, long names, missing fields,
past dates, image failure, keyboard use, music, RSVP, gift QR,
preview markers and console errors. Test 0, 1, 2, 3 and 12 photos,
mixed widths, cancelled drags, rapid taps and fullscreen return.

============================================================
30. REQUIRED MOTION RECORDING AND SCREENSHOTS
============================================================

At 390px capture a continuous local recording when available.
Open the cord, scroll slowly down, stop halfway, reverse briefly
and continue to the gallery. Unroll to photo three. Scroll to
the closing and return to the top twice. Repeat with Home and
a vertical swipe starting over the pull tab.

Verify smooth reversal, one return accent per trip, unchanged
music, preserved photo three and one shared Lenis instance per
active guest surface under normal motion. Test reduced motion.

Capture actual browser frames of the cover, half-open scroll,
moon gate portrait, Khmer letter, English engagement view, date,
itinerary, mid-drag gallery, index, viewer, venue, RSVP, gift,
closing and upward return. Add narrow phone and desktop evidence.
If recording is unavailable, capture timed frames in both
directions and disclose the limitation. Fix and retest issues.

============================================================
31. FINAL DELIVERY
============================================================

Return the preview route, changed files, artwork sources and
credits, migration status, screenshots, recording if available,
build and test results, applicable High findings and limitations.
Review the final diff against the starting Git status. Preserve
unrelated work. Identify anything unverified.

Complete implementation and refinement within the authorized
scope. Begin by checking for existing Scarlet Promise work.
```
