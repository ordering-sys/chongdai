# Angkor Dusk — The Last Light at Angkor

**Improvement only.** Keep the real Angkor Wat skyline and the existing walk through temple gateways. Make sunset, the lotus bloom and each photograph respond to scrolling in both directions.

**Copy the entire prompt below into Claude Code or Codex.**

```text
PROJECT: Chongdai
TASK: Improve the existing Angkor Dusk invitation in place
TEMPLATE NAME: Angkor Dusk
KHMER NAME: អង្គរពេលព្រលប់
DESIGN ID: angkor-dusk
EXISTING TEMPLATE ID: angkor
PLAN: Premium
EVENT TYPE: Wedding
CREATIVE THEME: The Last Light at Angkor
FLOWER: Pink sacred lotus
OPENING: The Lotus Latch
FRAME: The Sandstone Window
GALLERY: The Sunlit Passage
CLOSING: The First Star

01. CREATIVE MISSION

Build and verify this upgrade. Let guests experience the last
few minutes of daylight at Angkor Wat. A warm edge of light
moves from a lotus bud to the temple stone, across the couple's
portraits and finally out of sight behind the skyline.

Keep the couple and their invitation at the center. Use scene
titles only for production. Guests see their own names and words.

02. HIGHEST PRIORITY — A FILM THAT RUNS BOTH WAYS

Scroll down to walk into dusk. Scroll up to bring the daylight
back. Pause halfway through a bloom or doorway and hold a
beautiful still. Reverse by a few pixels and see the same edges,
shadows and photos retrace their paths immediately.

Never hide the previous scene just because it has played once.
Keep every section accessible by vertical scrolling after opening.
Test slow movement, fast flicks, repeated reversals and Home.

03. IMPROVE IN PLACE

Preserve angkor-dusk, angkor, Premium, Wedding, URLs, saved
themes, host photos, guest data, editor behavior and shared APIs.
Keep the existing registration and database rows. No migration,
new template, event type expansion or global motion changes.

Respect AGENTS.md and starting git status. Keep unrelated edits
intact. Do not commit, push, deploy or use production data.

04. INSPECT THE REAL IMPLEMENTATION

Read the relevant installed guides under node_modules/next/dist/docs/
before coding. Inspect modules/designs/README.md, types.ts and
modules/designs/angkor-dusk/ including its README, index.ts,
Layout.tsx, scenes.tsx, art.tsx, motion.tsx and local CSS.

Trace Doors, Latch, DuskAir, DuskBorder, PortraitPreview, Thumb,
BottomNav, GiftFrame, GuestSheets.css and .ad-* in app/globals.css.
Inspect GuestShell, PhotoViewer and editor scroll behavior.

Capture baseline views on phone and desktop. Verify the current
code against the README before deciding what needs replacement.

05. MANDATORY REALISTIC ASSET AUDIT

Inspect delivered artwork at actual display size and at 2x.
Create a before/after list with keep, refine or replace decisions.
Replace visibly flat, blurry, poorly cut or mismatched decorative
art. Prioritize the illustrated pond-flower.webp, pond-stem.webp
and pond-pads.webp. Trace every use before changing them.

Use real photographic material for physical objects whenever
available. Never regenerate, retouch or replace customer photos.
Keep old assets available until all dependent views are checked.

06. PROTECT THE BEST PHOTOGRAPHY

Keep the documented Angkor Wat photograph, apsara relief, star
texture, lotus.webp and lotus-bud.webp where they hold up.
Check the existing 640, 1200 and 2400 px temple crops on each
device. Preserve natural tower proportions and the horizon.

If desktop needs a wider view, obtain an authorized wider crop
of the same photograph. Do not invent extra towers, mirror the
temple or stretch a phone crop across a large monitor.

07. PHOTOGRAPHIC LOTUS BRIEF

Source a licensed pink sacred lotus, Nelumbo nucifera, with bud,
partly open flower, full bloom, stem and round leaves in matching
light. Prefer one photographic sequence. Keep green veins,
translucent petal edges, seed head and natural stem connections.

Cut clean transparent edges. Align the base of each bloom to
the same stem. Test on ivory and dark plum. Use a gentle masked
transition between compatible poses. If the angles disagree,
reveal a single real flower slowly from behind a foreground leaf.
Never stretch petals like rubber or swap species.

08. ART BRIEF — SANDSTONE AND BRONZE

Create original close-up material studies for the frame and latch.
Weathered warm-grey sandstone, fine mineral grain, softened carved
edges, low amber light from one side, restrained bronze fittings,
natural crevice shadows, straight-on camera, empty center,
transparent background, no text or people.

Use verified references for Khmer ornament. Preserve the recorded
origin of the Apsara relief. Do not describe it as a carving from
this exact viewpoint or turn sacred figures into action buttons.

09. COLOR AND LIGHT

Retain the stored palette
#3B2A4A  Dusk plum
#F6EEDD  Ivory lettering
#D9B866  Warm gold
#2B2B2B  Text on gold

Sample sunset colors from the real sky. Use the photograph to
choose the light direction and match every new object to it.
Let shadows cool progressively from violet to dark indigo.
Save the strongest gold for the last sunlit edge of stone.
Keep ambient particles sparse and clear of names and faces.

10. FIRST SCREEN AT 390 × 844

Reserve a quiet upper field for the wedding heading and guest.
Center the latch above the temple skyline. Keep the existing
split photograph perfectly aligned across both door leaves.
Use one nearby lotus and a smaller distant bud for depth.

Provide a visible localized opening action above the safe area.
Fit long Khmer names by reducing ornamental margins. On short
screens allow content to grow without clipping the controls.

11. OPENING — THE LOTUS LATCH

Refine Doors.tsx and Latch.tsx within the shared door lifecycle.
After a guest activates the opening, aim for this timing.

0.00–0.40  A warm line catches the bronze latch.
0.40–0.85  The clasp releases and the flower clears the seam.
0.85–1.85  Both leaves open onto the same aligned horizon.
1.85–2.40  The last edge shadow clears the settled hero.

Match the final frame to AdHero at its initial progress. Leave
the full lotus bloom for scrolling. Support skip, keyboard,
repeated taps, slow images and reduced motion. Open once only.

12. THE SANDSTONE WINDOW

Refine AdArch and ARCH_PATH. Build a shallow carved sandstone
recess with a slim warm inner rim and a soft contact shadow.
Anchor the foreground lotus below the portrait. Keep all carved
detail outside the face area and preserve portrait focal points.

Check close-ups, landscapes and family groups. Use a quiet inner
mat where necessary. With no photo show live names in the arch.
Keep the preview and actual crop consistent.

13. HERO — FROM THE MOAT TO THE WINDOW

Retain the existing sticky AdHero and tune its travel.

0–20%    Establish the skyline and a still reflection.
20–50%   Lift the portrait into the window. Let the near leaf
         move slightly faster than the distant temple.
50–75%   Reveal the flowers at different moments. Keep the
         couple still as the last warm light crosses the rim.
75–100%  Hold the names and portrait before the letter enters.

Use the same progress on return. Leave enough daylight for the
gallery. Avoid completing nightfall twice.

14. WATER AND REFLECTIONS

Use a narrow reflection of the skyline aligned to the real
waterline. If the photo already contains a reflection, use it
directly. Fade detail with depth. Keep distortion below water.

A single low ripple can move past a stem as the portrait rises.
Keep faces, Khmer text and the actual towers undistorted.
Use a static crop on lower-power devices when needed.

15. SHARED LENIS AND SCROLL ENGINEERING

Keep GuestShell and useSmoothScroll as the only scroll owner.
Use the shared wheel defaults, currently lerp 0.085 and
wheelMultiplier 0.9. Leave scroll.native unset or false.
Preserve native touch momentum and shell pauses for sheets.

Keep overflow-clip on the layout root. Preserve working CSS
animation-timeline behavior. Measure progress against the actual
scroll container in the invitation and editor. Avoid extra Lenis
instances, wheel interception, forced snapping and duplicate easing.

16. MOTION REPLAY AND FALLBACK

Review AdCalmScroll, DuskAir, AdEmerge and AdNightfall together.
Pause ambient work while scrolling without freezing essential
position-linked motion. Keep a single coherent dusk progression.

Refresh geometry after font loads, rotation, language changes
and editor resizing. Release sticky scenes when content cannot
fit. With reduced motion or unsupported timelines, show complete
photos, readable sections and a settled closing in normal flow.

17. RETURN TO TOP — THE LAST RAY RETURNS

After reaching the closing, arm one short accent. On arrival at
the top, a 650 ms warm reflection passes along the window rim.
Rearm after the next complete trip. Skip for reduced motion.

Never close the doors, replay opening audio, lose RSVP values,
change gallery selection or steal focus. Test Home twice.

18. THE LETTER AND APSARA LINTEL

Retain the real relief photograph in AdApsaraLintel. Use a
narrow moving band of warm light to reveal the stone texture.
Keep the carving intact and separate from the live text.

Set AdCard on warm ivory with fine paper grain. Use actual
family names, greeting, host order and invitation wording.
Keep Khmer and English variants, lang-sep and lang-both.
Allow at least 1.6 Khmer line height. Check marks at 200% zoom.

19. DATE AND PROGRAMME

Keep EventDate and actual schedule data. Give each AdLamp a
small bronze setting. Let one warm glint reach the time nearest
the reading position and travel back naturally on upward scroll.

Preserve localized numerals, time zone, calendar actions, day
groups, links and long descriptions. Hide empty schedule space.
Keep all times legible even when the light is elsewhere.

20. EXCLUSIVE GALLERY — THE SUNLIT PASSAGE

Evolve the existing AdGateways walk through temple openings.
Give it a distinctive moment. As the camera passes a carved
doorway, a diagonal band of sunlight crosses the stone floor
and becomes the lower edge of the next photograph.

Keep the architecture moving around a stable print. Avoid
zooming through faces. The guest should feel the depth of each
threshold while having time to study every photograph.

21. ONE GATEWAY IN BOTH DIRECTIONS

0–18%    A near stone edge slides outward. The next photograph
         is already visible through the opening.
18–32%   The light aligns with the lower mat. The print settles.
32–82%   Hold the entire image still, clear and unobstructed.
82–100%  Let the near jamb pass the camera at the side while
         the following doorway becomes visible beyond it.

At every handoff keep at least one photograph visible. Reverse
the same geometry when scrolling upward. Keep the last print
fully visible before the venue. Preserve the gold progress line.

22. GALLERY ACCESS AND PHOTO COUNTS

Reuse galleryPhotos, photoAlt, PhotoViewer and stable photo IDs.
Tap or press Enter for the correct full-size image. Support
previous, next, close, Escape and focus return at the same
scroll position. A vertical drag should scroll naturally.

Show a single settled frame for one photograph. Hide an empty
gallery. Test two, odd and large collections. For long sets use
shorter passages and load nearby images only. Provide an ordinary
photo column outside enhanced motion. Keep visual duplicates
out of keyboard navigation and the accessibility tree.

23. WIDE GALLERY AND PHONE CROPS

At 390 px give the picture most of the width with narrow stone
edges. At 1920 px extend the passage into deep side colonnades
and keep the main photograph generous. Use the extra space to
show perspective and natural light. Keep faces fully visible.

For landscape phones use a short frame without long sticky
travel. Test the first, middle and last image at every size.

24. VENUE — THE LAST SUNLIT STEP

Let the gallery's gold line settle beneath the venue heading.
Use a simple bronze pin with a lotus-shaped cutout. Keep
VenueDetails, maps, directions, addresses and copy behavior.
Give maps a touch-scroll margin and long addresses room to wrap.
Avoid implying that the wedding takes place at Angkor Wat
unless that is the host's actual venue.

25. RSVP AND GIFT

Preserve DuskBottomNav, DuskGiftFrame, GuestSheets.css and the
existing plum sheet palette. Give RSVP a warm paper header and
small bronze seal. Keep form controls and validation clear.
Show success only after confirmation. Preserve values on error.

Frame gifts in a shallow carved surround with lotus corners.
Keep the real QR flat, unobstructed and static on white with its
quiet zone. Preserve payment choices and copy feedback. Verify
with synthetic QR data. Hide disabled features completely.

26. CLOSING — THE FIRST STAR

Return to the same photograph of Angkor Wat. Match the skyline
to the opening. Let the last warm edge fade from the towers.
One bright point appears first, followed by the existing faint
star field. Place the couple's names and thanks in quiet sky.

Hold the final view. On upward scroll let the stars fade and
the warmth return without a flash or second sunset. Preserve
localization and MadeWith.

27. CUSTOM ICONS AND AUDIO

Draw small, consistent functional icons with restrained gold
strokes. Use a lotus bud for opening, carved window for photos,
bronze pin for directions, folded letter for RSVP and a shallow
box for gifts. Use clear play and pause symbols for audio.

Provide localized labels, visible focus, safe-area spacing and
44 × 44 CSS pixel targets. Respect the host's configured audio,
mute state and user gesture. Do not trigger sounds on scroll.

28. EDITOR AND THUMBNAILS

Preserve data-preview-section markers for card, schedule,
gallery and venue. Verify editor jumps land on finished content.
Update Thumb.tsx and still previews to show the sunset skyline,
a pink lotus and the carved portrait window at sm, md and lg.
Keep the small silhouette clear beside Angkor Dawn if available.
No interaction should be required for static previews.

29. ASSET PRODUCTION AND CREDITS

Keep optimized derivatives under public/templates/angkor-dusk/.
Separate photography, cutouts, shadow masks and live UI. Use
SVG for fine trim and icons. Keep editable originals separately.

Document creator, source URL, license, edits and usage for each
new asset in the design README. Identify generated material
honestly. Add required credits to photoCredits in
modules/legal/content.ts. If an asset cannot be obtained,
retain the best safe fallback and report the exact gap.

30. RESPONSIVE PERFORMANCE

Inspect widths 320, 360, 390, 430, 768, 1024, 1440 and 1920,
plus 667 × 375 and 844 × 390 landscape. Check long Khmer names,
missing data, slow images and the mobile browser toolbar.

Prioritize the cover and portrait, reserve dimensions and defer
later assets. Avoid permanent full-screen filters and excessive
composited layers. Measure baseline and final image transfer,
layout shifts and frame performance on the same phone profile.

31. LOCAL TESTS

Follow AGENTS.md and its working-tree restrictions. Use
webapp-testing only on the local app with fictional data.
After UI changes use unslop-anything in review mode only.
Do not run treat, impeccable, fast-anything or shrink-anything.

Run lint, relevant tests and the production build. Check both
languages, keyboard, reduced motion, guest controls, RSVP,
gift, viewer and one unrelated design. Confirm one Lenis instance.
Reverse at 25%, 50% and 75% of the hero and gallery. Complete
two full trips and count one return accent per trip.

32. RECORD AND REFINE

Record a continuous 390 px Khmer phone walkthrough and a 1920 px
English desktop walkthrough. Open, scroll down, pause mid-bloom,
reverse, continue, reverse mid-gateway, open and close a photo,
reach the first star and return to the top. Include a fast flick.

Capture before and after images of the latch, lotus edges, hero,
letter, relief, programme, gallery handoff, venue, sheets,
closing and thumbnail. Check for detached stems, stretched
towers, clipped marks, halos, blank frames and jumping light.
Fix and recapture. If recording is unavailable, provide ordered
frames both ways and disclose the limitation.

33. FINAL DELIVERY

Update the design README. Report changed files, local preview,
asset decisions, sources, screenshots, recordings, measured
performance, checks and outstanding limitations. Clearly list
any illustrated pond elements still awaiting real photography.

Verify that angkor-dusk and angkor remain unchanged, existing
invitations work and no migration is required. Compare the final
diff to the initial status. Finish the implementation and visual
review within this scope. Begin with the existing design audit.
```
