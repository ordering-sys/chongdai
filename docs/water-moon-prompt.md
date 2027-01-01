# Water Moon — A River of Candlelight

**Premium · Wedding and Engagement.** Lanterns drift through the opening doors. A moonlit ferry brings each photograph into view automatically, with direct controls for guests. Scrolling back retraces the river journey.

## Changed after the first version (1 January 2027)

These replace what the prompt below says:

- **Screen:** tablets and computers keep the shared 480 px column, with the river at night around it. Only a phone on its side uses the whole window.
- **Gallery (sections 20 to 22):** it scrolls by itself. The page holds still at the ferries and the scroll moves on from photograph to photograph, down and back up. A guest's hand always comes first, and Pause holds it.
- **Lenis (section 14):** a longer glide, lerp 0.065 and wheel 0.85.
- **Doors (sections 10 and 11):** rosewood with raised silver leaves, ring pulls and a lotus lock with an amber stone that turns before the doors part. Before the tap there is life: moonlight over the silver, a lantern burning on the sill, tuberose that sways, and an egret that flies past behind the posts.

**Copy the entire prompt below into Claude Code or Codex.**

```text
PROJECT: Chongdai
TASK: Create a new Premium invitation
TEMPLATE NAME: Water Moon
KHMER NAME: បណ្ដែតប្រទីប
DESIGN ID: water-moon
PROPOSED TEMPLATE IDS: water-moon, water-moon-engagement
PLAN: Premium
EVENT TYPES: Wedding and Engagement
CREATIVE THEME: A River of Candlelight
SIGNATURE FLOWER: White tuberose
MATERIALS: Folded banana leaf, silver, dark timber and candlelight
OPENING: The Lantern Arrival
PORTRAIT: The Floating Leaf Lantern
GALLERY: The Moon Ferry
BOTTOM BAR: Home, Photos, Venue, RSVP and Gift
GUEST GUIDE: Good to Know
CLOSING: Two Lights Downriver

01. CREATIVE MISSION

Build and verify a complete bilingual invitation. Begin inside a
dark riverside pavilion. Through carved openings a few amber lights
drift closer. Two timber doors open onto a wide indigo river.
A floating banana-leaf lantern carries the couple's portrait into
the silver path of the moon. Far downstream, two lights travel
side by side until they join the distant procession.

Keep the river wide and quiet. Use the contrast between one
near flame and hundreds of distant points to create depth.
Scene titles are production directions. Guests see host wording.

02. PRIORITY — A FILM THAT RUNS BOTH WAYS

Scroll down to move from the pavilion to the water. Scroll up
to follow the exact same camera path home. Stop at any point.
The large lantern, portrait, moon path and foreground leaves
must hold a deliberate composition. Reverse by a few pixels and
every linked layer must retrace its path without a jump.

Allow subtle ambient life within the still composition. Only
the dedicated gallery may advance photographs automatically.
Never move the document for playback. After the first tap,
ordinary scrolling must reach every invitation section.

03. INSPECT AND PROTECT THE PROJECT

Read AGENTS.md, git status, the relevant installed guides in
node_modules/next/dist/docs/, modules/designs/README.md and types.ts.
Search for water-moon, both proposed template IDs and existing
artwork or migrations before writing code. Extend partial work.

Study peacock-dance and first-snow for Premium doors, guest bar,
viewer, timing and dual-event registration. Inspect moonlit-garden
and neang-neak to keep the visual experience distinct. Keep
design-specific effects local. Preserve unrelated edits. Do not
commit, push, deploy, apply SQL or access production accounts.

04. CAMBODIAN CREATIVE DIRECTION

Use the project title បណ្ដែតប្រទីប. Take inspiration from
candlelit leaf lanterns floating on a Cambodian river. Study
reliable Cambodian visual references for the folded leaves,
tuberose arrangements and pavilion craft. Record source rights.

Keep the lanterns on the water. Avoid airborne sky lanterns,
invented rituals, temple claims or fabricated blessings. Present
the scenery as art, separate from the actual venue. Flag uncertain
Khmer wording and cultural details for native review.

05. PALETTE AND LIGHT

Suggested stored theme
layout  water-moon
bg      #101B40  Deep indigo
fg      #FFF7E8  Candlelit ivory
accent  #F5BC62  Warm amber
ctaFg   #14203F  Indigo ink

Supporting colors
#BFD4E6  Reflected silver
#275948  Folded leaf green
#F7F0DE  Letter paper

Use silver on the moon-facing side and amber close to a real
flame. Avoid a yellow wash over the entire page. Use dark ink on
paper and a quiet backing for text over scenery. Verify contrast
with host palette overrides and real photographs.

06. ART BRIEF — THE MOONLIT RIVER

Create an original wide river seen from just above the surface.
One pale moon above a distant treeline, a broken vertical path
of silver light below it, pinpoints of amber across a bend and a
few near folded-leaf lanterns. Reserve dark sky for live names.
No people, signs, logos, lettering or baked-in controls.

Prepare separate sky, far bank, midwater, nearby ripples and
foreground leaf layers. Deliver matched portrait and wide crops.
Keep the moon at the same apparent height across the door handoff.
Never tile or mirror a second moon into a desktop extension.

07. SIGNATURE FLOWER — WHITE TUBEROSE

Source a verified licensed photograph of a tuberose spike with
slender buds, open waxy white florets and a natural green stem.
Recheck the project flower inventory. Preserve fine edges against
both indigo and ivory. Avoid substituting jasmine or orchids.

Use one spray near a door jamb, a few florets tucked into the
portrait lantern and one loose bloom at the closing. Keep flowers
away from faces, names and QR codes. If verified photography is
unavailable use a finished folded-leaf fallback and report it.

08. ART BRIEF — THE LEAF LANTERN

Create a close study of a small circular float built from folded
banana leaves. Use overlapping triangular folds, natural veins
that follow the direction of each fold, small imperfections,
a low candle cup and a narrow wet waterline. Place the brightest
light low on the inside of the leaves.

Prepare a rear leaf crown, an unobstructed portrait opening,
foreground folds, candle, wick, flame and contact shadow. Keep
the near float detailed and simplify distant silhouettes. Use
photographic materials or original 3D renders for physical objects.
Use SVG for functional icons, precise lines and masks.

09. REALISTIC RIVER LIFE AND MOVEMENT

Animate two brief wildlife moments. During the opening a small
fish turns beneath the nearest light. Its tail flexes from the
body and a shallow ripple widens behind it. In the closing, a
white egret at the far bank lifts off with a visible leg push,
then crosses a clear strip of sky with measured wingbeats.

Use original rigged animation or appropriately licensed footage.
Do not slide a static animal cutout or warp a flat generated image.
Match perspective, shadow, scale and occlusion. Keep both animals
out of the text area. Let the camera reverse while gestures finish
forward into a stable pose or behind foreground leaves.

Pause media offscreen, behind overlays and in hidden tabs. Use
stills for reduced motion and during decoding. Record sources and
report any wildlife sequence delivered only as a still.

10. FIRST SCREEN AT 390 × 844

Frame a dark pair of timber pavilion doors with silver leaf
inlays. Place the guest greeting and event heading on a calm
field above the latch. Show a sliver of amber through the seam.
The paired fittings form one small flame shape when closed.

Give the central action a visible localized label. Keep it clear
of the bottom safe area. Allow names to wrap. Test 320 px, 200%
text, short landscape phones, no guest name and a long wait before
opening. No forced timer or device permission prompt.

11. PREMIUM DOORS — THE LANTERN ARRIVAL

Use the existing DoorsSpec with hinged enabled, custom Panel,
Content and Overlay as needed. GuestShell owns the hinge motion.
Coordinate opening.start, end and total with the actual lifecycle.

0.00–0.45  A drifting light crosses the seam. The latch catches it.
0.45–0.90  The silver fittings part and the threshold brightens.
0.90–2.20  Both doors turn about their outside hinges. Shadows
           move across the sill. The river stays level behind them.
2.20–3.15  A large leaf lantern drifts into the moon path.
3.15–3.60  Its rim aligns to the portrait. The names settle.

Open on one tap, click or keyboard activation. Support skip during
each phase and immediate completion under reduced motion. Handle
repeat taps, delayed media and rotation. Match the final opening
frame to the initial page frame with no jump or invisible overlay.

12. PORTRAIT — THE FLOATING LEAF LANTERN

Use the rear leaves as a fan-shaped surround with the foreground
folds supporting a live oval portrait mat. Keep the rim below
the faces. Place a low flame to one side, safely outside the
print. Keep names and date on stable surfaces.

Preserve the host's focal point, color and proportions. Fit wide
and group photos without aggressive cropping. With no portrait
frame the live names against indigo. Never regenerate, recolor
or overwrite customer images. Provide a still CoverCard with
the same clear silhouette as the guest experience.

13. CAMERA JOURNEY

Portrait to letter — Pass close to the foreground leaf. Its vein
becomes the slim divider along the top of a warm ivory letter.

Letter to date — The silver divider curves around the day. One
small reflection leads the eye toward the programme.

Programme to gallery — The margin widens into an indigo channel.
The first small wooden ferry arrives from around the bend.

Gallery to venue — Its wake becomes a silver rule beneath the
location heading. Keep actual venue content steady and distinct.

Guide to closing — The camera rises above the water and reveals
the broad river again. Preserve joins when sections are absent.

14. SHARED LENIS

Reuse GuestShell and useSmoothScroll. Leave scroll.native unset
or false. Start with shared defaults of lerp 0.085 and
wheelMultiplier 0.9. Retain native touch momentum, shell pauses
behind doors and sheets and exact viewer scroll restoration.

Use one Lenis instance. Avoid wheel interception, double easing,
forced snapping and long pinned scenes. Measure against the actual
scroll owner in the guest page, editor and scaled picker. Never
combine transformed bounding boxes with unscaled offsets.

15. REVERSIBLE MOTION AND WATER PHYSICS

Drive camera position, large floats and scenic masks from clamped
local scroll progress. Use deterministic positions and depth.
Keep each flame attached to its wick. Its reflection begins at
the float's water contact and breaks into horizontal glints below.
Silver glints stay aligned with the moon. Reflections belong to
the lights and hulls only. Keep the portraits free of distortion.

Use a shared gentle current with small variations. Nearby floats
show more displacement than distant points. Anchor the reading
surface and keep vertical bobbing away from text. Reserve live
effects for the visible area. Recalculate after image loading,
font changes, resize, language switches and rotation. Clean up
observers, timers, video and animation work on unmount.

16. RETURN TO TOP — THE SILVER RING

After the final scene is reached, arm one small return gesture.
When the guest reaches the top, a single ripple spreads around
the portrait lantern for about 800 ms. Rearm only after another
complete journey. Test Home and repeated movement near the top.

Never replay the doors, force an animal to fly backward, restart
audio, clear typed replies or reset the selected photograph.
Skip the return accent under reduced motion.

17. KHMER AND ENGLISH LETTER

Reuse lib/event-types.ts, GuestGreeting, InviteText, CoupleSides
and actual invitation data. Preserve personal links, family order
and optional messages. Keep Wedding and Engagement wording distinct
from the cover through the closing.

Follow lang="km", lang="en", lang-sep and lang-both conventions.
Use project fonts and at least 1.6 line height for Khmer body text.
Check stacked marks, long family lists, missing translations and
200% text. Never animate a Khmer cluster character by character.

18. DATE AND COUNTDOWN

Place the date inside a narrow silver crescent with a tuberose
bud at one end. Keep the actual times, localized numerals, time
zone, calendar action and past-event behavior. Use stable digit
widths. Do not announce every second to screen readers.

Pause decorative work offscreen. Resynchronize the countdown on
return. Treat the moon as art. Do not claim a real lunar phase,
holiday or festival date based on the invitation date.

19. THE PROGRAMME

Preserve ScheduleList behavior, event ordering, groups, times,
descriptions and links. Use a fine silver line with small leaf
notches. A short amber glint follows the entry nearest the reading
position in either scroll direction.

Keep all times legible when unlit. Allow long entries to wrap.
Remove unnecessary connectors for one event. Hide empty schedule
space while preserving the editor target.

20. EXCLUSIVE GALLERY — THE MOON FERRY

Create a small wooden ferry with an upright photographic mount
under a shallow canopy. Keep the hull low and the photograph large.
At the viewing position the boat is broadside, the print level
and the entire picture clear. The silver moon path runs behind it.

For each change, an outgoing ferry moves toward the far bank as
the next slides into the foreground on a separate depth plane.
A narrow wake links the two. Keep at least one print visible.
Use the lanterns as scenery. Select photos through the visible
numbered controls, never by guessing which distant light to tap.

Keep faces upright and undistorted. No mirrored photo reveal,
turning book, rotating medallion or sliding strip of thumbnails.
Use one steady hero print on phones. On wide screens give the
river space at both sides without shrinking the main portrait.

21. AUTOMATIC PHOTO PLAYBACK

With two or more usable photographs start one automatic pass
after the stage is 75% visible for 1.2 seconds with the page
stationary. Measure against the smaller of stage and usable
viewport. Disable autoplay in editor previews and reduced motion.

Hold each photograph clear for 4.5 seconds. Over about 850 ms
move the next ferry into its berth. Decode the next photo first.
If slow, keep the current print clear. Stop on the final image
and offer Replay. Never move the page, change audio or steal focus.

Provide localized Play, Pause, Previous, Next, Replay, a current
position and direct selection. Pause on manual scrolling, hover,
focus, touch, dialog opening, hidden tab and leaving the stage.
After interruption resume only on explicit Play. Honor Play even
while the button retains focus. Use one playback clock and avoid
repeated automated screen reader announcements.

22. MANUAL TAKEOVER AND VIEWER

Separate the camera from the selected item. Scrolling controls
how the camera approaches the berth and pulls away. Playback
controls the photo change. On interruption freeze the handoff
and let manual selection work immediately. Make each visible
print open its correct image even during the handoff. Preserve
selection across upward scrolling and viewer close.

Use galleryPhotos, photoAlt, stable IDs and host order. Preserve
full-size viewing, next, previous, Escape, focus return and scroll
position. Vertical drags must scroll naturally. Never require
autoplay to reach a photo. Keep decorative copies out of the
accessibility tree. Provide an accessible static grid fallback.

Test zero through six photos and longer lists if provided. Zero
removes the gallery and Photos destination. One gets a single
moored ferry without playback controls. Test odd counts, mixed
ratios, missing images and decode errors.

23. THE VENUE

Keep VenueDetails, real address, map, pin, directions and copy
actions. Give the location pin a small silver crescent. Allow
long Khmer addresses to wrap. Leave touch space beside the map
for scrolling. Hide unavailable actions without losing the guide.
Never substitute river scenery for an actual location or map.

24. GOOD TO KNOW — ព័ត៌មានគួរជ្រាប

Add a bilingual in-page guide after the venue and before closing.
Use the project's shared sheets and a current design's guest guide
as behavior references. Place two entries on ivory with a single
silver divider and small leaf and envelope artwork.

Stack on phones. Use columns on wide screens only when both fit.
Keep the guide independent of gallery, map and programme. Reuse
openGuestSheet from modules/guest/lib/open-sheet. Keep the sticky
bar. Never duplicate forms, dialogs or payment flows.

25. YOUR REPLY — ការឆ្លើយតប

Use GuestPageContext.rsvpsOpen. Explain that guests can accept
or decline, include party size and add a wish. Prefer existing
approved translations. Suggested wording follows.

សូមប្រាប់យើងថាតើអ្នកអាចចូលរួមបានឬអត់។
Please let us know whether you can attend.
ឆ្លើយតបឥឡូវនេះ / Reply now

Call openGuestSheet("rsvp"). Preserve personal-link prefills,
guest association, validation, retry, demo mode and confirmation.
Only after success, let one small lantern drift across the sheet
margin. Keep confirmation visible. When closed, replace the
in-page action with the localized notice. Keep gifts independent.

26. OPTIONAL GIFT — ចំណងដៃ

Match GuestShell's Boolean(inv.giftQrUrl) condition. With no QR
remove the gift entry, divider, icon and unused space. Give the
reply the full width. With a QR allow direct access before RSVP.

ប្រសិនបើអ្នកចង់ផ្ញើចំណងដៃ អ្នកអាចស្កេន KHQR បាន។
If you would like to send a gift, you can scan the KHQR.
មើល KHQR / View KHQR

Call openGuestSheet("gift"). Keep the real QR static on white
with its full quiet zone. Leave reflections and leaf trim outside
the scan area. Preserve recipient details, copy and save actions.
Explain saving the QR for a banking app that can scan photos on
one phone. Never imply a payment succeeded from opening or saving.

27. PREMIUM BOTTOM TAB BAR

Use chrome.Bar with GuestBarProps inside GuestShell's existing
fixed wrapper. Reveal one indigo bar with silver icons and an
amber current marker after the doors open.

Home    Crescent, return to the settled portrait.
Photos  Ferry, jump to the gallery.
Venue   Pin, jump to the real location.
RSVP    Envelope, invoke onRsvp and honor closed status.
Gift    Leaf parcel, invoke onGift only when supplied.

Use real links for sections and buttons for sheets. Apply
aria-current for the active section. Omit unavailable destinations
and redistribute items. Keep Khmer and English labels readable
at 320 px and 200% text. Use a compact More menu if necessary.

Reserve bar height and bottom safe area. Provide visible focus
and touch targets of at least 44 × 44 CSS pixels. Restore focus
to the invoking action after a sheet closes. Keep language and
music controls, host audio preferences and existing gesture rules.
No automatic sound effects on scroll.

28. CLOSING — TWO LIGHTS DOWNRIVER

Return to the original river from a higher viewpoint. Two nearby
leaf lanterns approach the same current, drift beside one another
and become small amber lights in the distant procession. Give
each a separate reflection. The egret lifts from the far bank.

Keep the localized thank-you and couple's names in clear indigo
sky. Hold the final composition at the bottom. On upward scroll
the camera approaches the lanterns again. Preserve MadeWith and
footer actions. Keep motion subtle enough for unhurried reading.

29. REGISTRATION AND MIGRATION

Create modules/designs/water-moon/ with index.ts, Layout.tsx,
Thumb.tsx, cover, doors, bar, artwork, gallery and local styles.
Register water-moon in TEMPLATE_LAYOUTS, registry.ts, layouts.tsx
and the shared design README. Add matching Premium mock rows for
Wedding and Engagement using theme.layout water-moon.

Review supabase/migrations/20261230130000_template_first_snow.sql
and newer migrations. Check existing IDs and free positions.
Planning number 23 is not a database position. Prepare a new
timestamped repeatable data migration for the two template rows
if absent. Preserve other rows, overrides and visibility. No event
enum changes. Do not apply SQL. Document release order, rollback
considerations and outstanding checks.

30. EDITOR, PREVIEWS AND CREDITS

Preserve data-preview-section markers card, schedule, gallery
and venue. Preview jumps must land on readable content. Verify
sm, md and lg thumbnails in the picker, landing page and editor.

Capture the real closed 390 × 720 opening at 640 px wide as WebP
under public/templates/openings/ for water-moon-km, water-moon-en,
water-moon-engagement-km and water-moon-engagement-en. Register
the base ID in PICTURES in shared/OpeningThumb.tsx as required.

Store optimized assets in public/templates/water-moon/. Document
sources, creators, licenses, edits, generated imagery, wildlife
clips and fallbacks in the design README. Update the flower
inventory and photoCredits in modules/legal/content.ts as needed.

31. LOCAL VERIFICATION

Follow AGENTS.md and its working-tree rules. Use webapp-testing
only on the local app with synthetic data. After UI changes use
unslop-anything in review mode only. Do not run treat, impeccable,
fast-anything or shrink-anything. For the migration run
safe-anything . --offline and report High findings.

Run lint, relevant tests and production build. Verify both events,
both languages, long names, keyboard, personal-link demos, editor,
one Lenis instance and one unrelated design. Test photo counts,
Pause, Replay, interrupted handoffs and viewer indices. Check
all four combinations of open or closed replies and gift QR
present or absent. Test both entry points, decline, retry, demo
mode, synthetic QR saving, focus and conditional bar destinations.

32. PERFORMANCE AND FILM REVIEW

Inspect widths 320, 360, 390, 430, 768, 1024, 1440 and 1920 px
plus 667 × 375 and 844 × 390 landscape. Batch distant lantern
lights, reserve image dimensions and avoid full-screen live blur.
Measure transfer, memory, input latency and dropped frames on a
throttled phone profile. Reduce secondary glints first. Do not
block opening on wildlife. With reduced motion show still water,
settled doors, clear photos and a manual gallery without autoplay.

Record continuous 390 px Khmer Wedding and 1920 px English
Engagement walkthroughs. Capture the doors, fish, two automatic
photo changes, Pause, a mid-transition takeover, viewer, guide,
bar, egret, closing and two returns. Check opposite languages too.
Inspect frame by frame for floating candles, mismatched reflections,
jumping portraits, clipped marks and blank frames. Fix and
recapture. If recording fails, provide ordered frames both ways
and disclose the limitation.

33. FINAL DELIVERY

Return both local preview routes, changed files, artwork sources,
credits, four opening images, recordings, actual performance
measurements, tests, High findings, remaining Khmer review and
unverified behavior. Include the unapplied migration path and
release instructions. Identify wildlife shots using stills.
Compare the final diff with the initial working tree.

Begin by checking for existing Water Moon work. Implement, verify
and refine the complete invitation within this scope.
```
