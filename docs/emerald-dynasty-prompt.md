# Emerald Dynasty — A Cinematic Jade Wedding Invitation

**Motion priority.** Scroll down to advance the camera and light. Scroll up to retrace them smoothly from the current frame. Returning to the top brings a brief reflection across the open portrait. The guest’s selected photograph, music and form state stay intact.

**Copy the entire prompt below into Claude Code or Codex.**

```text
PROJECT: Chongdai
TEMPLATE NAME: Emerald Dynasty
SUGGESTED KHMER NAME: រាជវង្សមរកត
DESIGN ID: emerald-dynasty
PLAN: Premium
EVENT TYPES: Wedding and Engagement
SIGNATURE FLOWER: Ivory magnolia
OPENING: The Jade Seal
PORTRAIT FRAME: Carved jade with a fine gilt bevel
GALLERY: The Rotating Jade Medallion
RETURN TO TOP: The Returning Light
CLOSING: The Magnolia at Dusk
SCROLLING: Shared Lenis on desktop, native touch momentum

============================================================
01. CREATIVE MISSION
============================================================

Build and verify a complete bilingual invitation for Chongdai.
Imagine two translucent jade panels meeting at a round gold
seal. Morning light passes through the stone. When the guest
touches the seal, the panels part to reveal a portrait beneath
a magnolia branch. The same seal later becomes a working dial
that guests turn to explore the wedding photographs.

Keep the couple, ceremony and guest actions central. Use scene
titles as internal direction. Never invent a family history,
royal connection, ceremony or customer story.

============================================================
02. PRIORITY NOTE — MAKE BOTH SCROLL DIRECTIONS FEEL LIKE FILM
============================================================

Treat the invitation as a continuous camera journey. Scrolling
down advances the scene. Scrolling up retraces the light, depth
and movement smoothly from the current frame. A guest who pauses
halfway should see a composed still. Reversing direction halfway
must continue immediately without jumping to an animation start.

Use subtle continuous movement for scenery, short replayable
accents for ornaments and one special return-to-top moment.
The full opening runs once after the guest taps. Never force
a replay, seize scrolling, change photographs, restart music
or erase guest input to achieve an effect.

============================================================
03. CHECK THE PROJECT
============================================================

Read AGENTS.md, modules/designs/README.md, modules/designs/types.ts
and the relevant installed guides in node_modules/next/dist/docs/
before coding. Check git status, existing designs, assets, template
rows and migrations. Preserve IDs and complete partial work if
present. Create the design once if absent.

Protect unrelated edits, customer data and existing designs.
Limit work to Emerald Dynasty and required integrations.
Do not commit, push, deploy or apply remote migrations.

============================================================
04. ART DIRECTION
============================================================

Use the visual language of a finely carved heirloom. Jade varies
from pale celadon at thin edges to forest green at the center.
A slender gold inlay crosses the closed panels and follows the
portrait rim after opening. One ivory magnolia provides scale.

Distinguish this design from Khmer Heritage through translucent
stone, a round mechanical seal and a quiet garden courtyard.
Keep detailed ornament at the edges. Avoid invented historical
claims, official emblems, sacred symbols and imitation writing.

============================================================
05. PALETTE AND LIGHT
============================================================

Pine shadow        #0C2824
Deep emerald       #104237
Polished jade      #27715C
Celadon            #BBD6C5
Magnolia ivory     #FBF6E9
Warm silk          #EFE5CF
Antique gold       #BB975D
Highlight gold     #E8CF98
Ink green          #18342D

Use ivory on emerald and ink on silk. Reserve gold for hardware,
edge light and selected details. Match light from upper left
across panels, flower and metal. Check text contrast during
the brightest frame. Keep customer skin tones natural.

============================================================
06. FIRST SCREEN AT 390PX
============================================================

Place the event heading, names and date on a quiet area of jade.
Align a circular seal with the center seam. Put the personalized
greeting and a localized opening label below it. A magnolia
branch enters from the upper right and stops short of the names.

Make the seal and label one accessible action. Keep music and
language separate. Never divide a name between moving panels.
On short phones trim scenery first, let long names wrap and
allow scrolling when needed.

============================================================
07. THE MAGNOLIA
============================================================

Check the flower inventory. Source a licensed real photographic
ivory magnolia cutout for the opening and falling petals. Keep
the broad waxy petals, warm center and natural woody branch.
Prepare an open bloom, a half-open bud and two petal shapes.

Use a branch on the cover, a single pressed impression beside
the formal greeting and one fallen petal in the closing scene.
Check transparent edges on pale silk and deep green.

============================================================
08. ART BRIEFS FOR JADE AND GOLD
============================================================

THE PANELS
Front elevation of one polished emerald jade slab, restrained
milky inclusions, softly translucent edges, fine engraved
magnolia branches near the outer margins, quiet center, soft
daylight from upper left, no lettering, seam, seal or shadows.
Split one aligned texture so the mineral veins meet exactly.

THE SEAL
Circular jade medallion with a shallow relief of a magnolia,
brushed gold outer ring and one small index mark at twelve
o'clock, straight overhead view, transparent exterior, no text,
royal insignia or symbols. Separate the ring from the center.

THE PORTRAIT RIM
Tall carved jade surround with softly stepped corners, thin
gilt inner bevel, restrained botanical engraving, transparent
center and exterior. Keep the photograph on its own layer.

============================================================
09. ART BRIEFS FOR THE SETTING
============================================================

THE COURTYARD
Vertical 9:16 editorial wedding photograph, quiet courtyard
beyond a shaded gallery, pale stone floor, soft green reflections,
a distant magnolia tree and a band of morning light crossing
the ground. Clear central portrait area, no people or signs.

THE SILK LETTER
Warm ivory silk-backed stationery with subtle fibre detail,
a single blind-embossed magnolia near one corner, even lighting
and a clean writing surface. No printed text or customer data.

DUSK
Repeat the courtyard from the same position at blue hour. Leave
one warm reflection along the jade ledge and dark quiet space
above it for the thank-you. Keep the petal independent.

============================================================
10. ARTWORK PRODUCTION AND RIGHTS
============================================================

Use available artwork tools and licensed sources. Inspect the
first screen, open portrait and gallery together at phone size.
Check seams, transparency, lighting and material consistency.
Optimize responsive WebP or AVIF assets. Keep names, dates,
photographs and controls dynamic.

Document sources, creators, licences and generation methods
in the design README. Add required photographic attribution
to photoCredits in modules/legal/content.ts. Report gaps honestly.

============================================================
11. THE JADE SEAL OPENING
============================================================

0.00–0.30s  The gold ring turns a few degrees and releases.
0.30–0.70s  A narrow line of warm daylight appears at the seam.
0.70–1.65s  Both panels glide sideways. Their shadows travel
            across the fixed stone floor as the portrait emerges.
1.65–2.35s  A magnolia petal passes outside the frame. The
            gold line settles along the portrait bevel.
2.35–2.70s  Names and date settle into their final positions.

Use the shared Premium opening lifecycle and appropriate Panel,
Content, Overlay and timing hooks. Keep the seal continuous.
Move stone rigidly. Match the final opening crop to the live
hero. Support immediate skip and reduced motion. Never wait
for audio or nonessential assets before granting access.

============================================================
12. THE CINEMATIC SCROLL STORYBOARD
============================================================

HERO TO LETTER
Down: the branch moves slightly faster than the courtyard.
A diagonal reflection travels from the portrait bevel to the
first line of the silk letter.
Up: the reflection climbs back onto the jade rim. The branch
settles into its opening position while the portrait stays clear.

LETTER TO DATE
Down: a fine gold rule extends toward the date dial.
Up: the rule shortens back toward the pressed magnolia.

DATE TO PROGRAMME
Down: a small highlight follows the ceremony markers in order.
Up: it travels back from the last visible marker to the first.

PROGRAMME TO GALLERY
Down: the last marker visually aligns with the dial's gold index.
Up: the brass rim catches light and hands the accent back to the
programme. Leave the selected photograph and dial angle intact.

GALLERY TO VENUE AND CLOSING
Down: the background warms toward ivory, then deepens to dusk.
Up: the amber reflection retreats and the brighter stone returns.
Keep the map, guest actions and text steady in both directions.

============================================================
13. LENIS AND REVERSIBLE MOTION ENGINEERING
============================================================

Inspect GuestShell, useSmoothScroll, components/motion/Motion.tsx,
components/motion/smooth-scroll.ts and the guest reveal wrappers.
Use the existing Lenis integration. Leave scroll.native unset
or false. Start with lerp 0.085 and wheelMultiplier 0.9. Preserve
the shared Motion frame loop, native touch momentum, anchor jumps,
reduced-motion bypass and modal pause behavior. No second Lenis
instance or duplicate animation loop.

Map the actual scroll position to local progress with Motion's
useScroll and useTransform or existing equivalent utilities.
Observe stable, untransformed wrappers in the real scroll
container. Apply transforms to inner decorative layers only.
Start with 8–20px of depth travel and at most 1.03x background
scale. Keep the portrait, text and controls stable.

The shared useShow currently uses once: true. Use a design-local
repeatable reveal gated by DoorsOpenContext for short accents.
Re-arm after a full exit. Avoid retriggering near boundaries.
Keep continuous effects tied to progress even during a reversal.
Never remount forms, gallery state or the countdown for replay.
Check guest and embedded editor scroll containers separately.

============================================================
14. RETURN TO TOP — THE RETURNING LIGHT
============================================================

Once the opened portrait has completely left view, arm one
return accent. When the guest scrolls back to the visible hero
or jumps to the top, pass a warm light along the jade rim. Let
the gold seal catch it, then settle one petal on the ledge.
Finish in about 900ms. Leave the portrait visible throughout.

Disarm after playback. Ignore tiny reversals, bounce, layout
changes and sheet dismissal. Cancel stale animation on rapid
navigation. Keep the panels open, music position unchanged and
the chosen photograph selected. Reduced motion shows a still.

============================================================
15. THE PORTRAIT AND FORMAL LETTER
============================================================

Use one geometry for the jade aperture and portrait. Keep the
bevel outside the face area. Show a wide mount for groups.
If no portrait exists, use live names and a magnolia engraving.

Move to silk-backed paper for family information, the invitation
sentence, personalized guest name and ceremony details. Follow
existing event conventions. Stack long names and collapse absent
fields with their punctuation. Let the letter grow naturally.

============================================================
16. THE DATE AND CEREMONY PROGRAMME
============================================================

Place the day inside a small jade dial. Set the month, year and
time beside it in live type. Use existing event timezone helpers.
Support localized numerals, long countdown units and expired
events. Prevent hydration shifts and per-second announcements.

Follow a vertical gold inlay through the supplied event times.
Each entry has a small jade marker. Preserve customer order and
wording. Let long titles wrap. Keep everything readable at rest.

============================================================
17. EXCLUSIVE GALLERY — THE ROTATING JADE MEDALLION
============================================================

Mount a large, stationary photograph above a working jade dial.
The guest turns its engraved outer ring to choose a memory.
The center remains fixed with a localized photo position such
as 3 / 12 or ៣ / ១២. A gold pointer at twelve o'clock marks
the selection. Keep the photograph upright at every angle.

PHONE
Use a compact dial below the photograph with an unmistakable
grip. Keep Previous, Next and All photos visible. A guest can
browse every photo without learning the rotation gesture.

DESKTOP
Place the instrument beside a larger portrait. Keep the current
photo and ring position through resizing and language changes.

TURN THE RING
Start rotation only from the grip after clear intent. Calculate
angular movement about the center, handle the wrap at 360 degrees
and snap to the nearest detent on release. A short turn previews
the index. A committed selection changes the photo with a brief
dissolve. Prevent rapid spins from fetching every full-size image.

============================================================
18. GALLERY ACCESS AND STATE
============================================================

Use up to eight detents per set. For longer albums provide labeled
set navigation and a thumbnail index covering the whole album.
Keep source order. A direct jump selects the correct set, angle
and photo. Never autoplay or select a photo from vertical scroll.

Protect normal page scrolling. Use an explicit Turn dial mode
if needed for circular touch gestures. Outside that mode, vertical
swipes over the instrument must reach the venue. Keep an obvious
exit, preserve pinch zoom and handle pointer cancellation.

Tap the photo to enlarge. Support swipe, visible controls, Escape,
keyboard navigation, focus return and page position restoration.
Sync the final viewed photo to the ring. With no photos keep the
preview anchor only. With one photo omit the selector. Handle
failed images without trapping navigation.

============================================================
19. VENUE AND ARRIVAL
============================================================

Use the real venue, time, address, supplied photograph and map
handler. Give the pin a small jade center. Keep directions easy
to find against ivory. Never imply the illustrated courtyard
is the actual venue. Hide unavailable actions gracefully.

============================================================
20. RSVP — THE MAGNOLIA REPLY
============================================================

Use silk paper, a pressed magnolia and deep emerald selection
states. Preserve attendance, guest count and validation. Keep
labels visible and the submit action reachable above the mobile
keyboard. Retain valid input after recoverable errors.

Only after confirmed success, let a small gold ring settle around
a localized confirmation mark. Prevent duplicate submission.
Check focus containment, return focus and reduced motion.

============================================================
21. THE WEDDING GIFT
============================================================

Place the original payment QR on a square white field within a
jade enclosure. Keep all carving, shadows and flower details
outside the complete quiet zone. Preserve sharp square modules.

Keep bank details, methods and copy feedback intact. Test long
names, method switching and copy failure. Verify scanning with
safe local fixtures. Never initiate a payment.

============================================================
22. THE MAGNOLIA AT DUSK
============================================================

Return to the courtyard in evening blue. The seal rests on the
ledge beside a single ivory petal. A final reflection fades from
the gold edge. Place the couple's names and localized thank-you
above it. Leave the message and guest actions accessible.
Returning to the gallery must preserve the selected memory.

============================================================
23. CUSTOM ICONS AND GUEST CONTROLS
============================================================

Draw coordinated SVG icons for rings, calendar, clock, directions,
dial rotation, index, enlarge, music, language, RSVP, gift, copy,
success, errors and close. Repeat the circular seal silhouette
sparingly. Check legibility at 20–24px and touch areas of 44px.

Use an emerald bottom bar with ivory labels and safe-area padding.
Keep KH/EN and play or pause recognizable. Reflect actual audio
state and preserve the customer's selection. Begin playback only
through permitted interaction. Keep the experience complete in
silence. Never restart music on scroll or gallery changes.

============================================================
24. KHMER AND ENGLISH TYPESETTING
============================================================

Verify the proposed Khmer title and flag uncertainty for native
review. Follow lib/event-types.ts and existing lang="km",
lang="en", lang-both and lang-sep conventions. Localize every
heading, control, date, time, numeral and photograph position.

Use established Khmer fonts with line height at least 1.6.
Preserve stacked marks. Avoid forced tracking and character-level
reveals. Test long names, mixed scripts and enlarged text.
Use an editorial serif with clear numerals for English.

============================================================
25. COMPONENT ORGANIZATION
============================================================

Put code in modules/designs/emerald-dynasty/ and assets in
public/templates/emerald-dynasty/. Follow index.ts, Layout.tsx,
Thumb.tsx, Doors.tsx and README.md conventions. Keep the manifest
server-readable. Isolate browser motion and dial state in client
components. Use existing doors, CoverCard, chrome.Bar and
GiftQrFrame hooks. Avoid shared design-ID checks and private
imports from other designs. Keep styles scoped.

============================================================
26. REGISTRATION AND PREVIEW
============================================================

Update TEMPLATE_LAYOUTS and matching rows in lib/mock-data.ts,
modules/designs/registry.ts, modules/designs/layouts.tsx and the
design README table. Follow the existing model for both event
types. Check IDs and migration timestamps. Keep mock rows and
database values aligned.

Theme: bg #104237, fg #FBF6E9, accent #E8CF98, ctaFg #0C2824,
layout emerald-dynasty.

Preserve data-preview-section markers for card, schedule, gallery
and venue. Verify editor jumps and switching templates without
leftover animation, handlers or scroll instances.

============================================================
27. THE PICKER THUMBNAIL
============================================================

Show the panels partly open around a clear portrait, one circular
gold seal and a magnolia at the edge. Make the jade silhouette
readable at small size. Check sm, md and lg in the picker,
landing page, preview dialog and editor. Keep static covers still
where required.

============================================================
28. RESPONSIVE PERFORMANCE AND ACCESSIBILITY
============================================================

Test 320, 360, 390, 430 and 768px plus desktop and landscape.
Check short screens, larger text, safe areas and keyboard access.
Prioritize opening art and the first portrait. Reserve dimensions,
defer later imagery and use small thumbnails for the index.

Use transforms and opacity for motion. Avoid continuous full-page
blur, layout reads on every frame and React state updates on every
scroll tick. Clean up observers, listeners, timers and frames.
Reduced motion bypasses smoothing, parallax and timed reveals
while retaining every control and photograph.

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

Test both languages and event types, missing data, long names,
past dates, failed images, RSVP errors and success, QR scanning,
music and editor jumps. Test 0, 1, 2, 8, 9 and 17 photos, rapid
turns, angle wrap, direct jumps and fullscreen return.

============================================================
30. REQUIRED SCROLL RECORDING AND SCREENSHOTS
============================================================

Capture a continuous local browser recording when available.
At 390px open the seal, scroll slowly down, pause halfway through
a transition, reverse briefly, continue to the gallery, select
photo nine, scroll to the closing and return to the top twice.
Repeat with a fast Home jump and a touch swipe across the dial.

Verify the lighting follows both directions without snapping.
Confirm one return accent per trip, no closed cover, unchanged
music state, photo nine still selected and one shared Lenis
instance per active guest surface under normal motion.

Capture real browser frames of the cover, half-open jade panels,
portrait, Khmer letter, English engagement view, date, ceremony
path, turning dial, index, fullscreen viewer, venue, RSVP, gift,
closing and upward return. Include desktop, narrow phone and
reduced-motion checks. If recording is unavailable, provide timed
frames from both directions and report that limitation.

============================================================
31. FINAL DELIVERY
============================================================

Inspect the actual motion, correct visible issues and repeat
affected tests. Return the preview route, changed files, artwork
sources, credits, migration status, screenshots, recording when
available, build and test results, High findings and limitations.

Review the final diff against the initial Git status. Preserve
unrelated work. Identify anything unverified. Complete the
implementation and refinement within the authorized scope.
Begin by checking for existing Emerald Dynasty work.
```
