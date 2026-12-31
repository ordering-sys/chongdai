# First Snow — A Light in the Pines

**Motion priority.** A breath clears a frosted cabin window. Each photograph thaws as guests scroll down, then frost grows back along the same branches on the way up. The journey ends with a single warm window among the pines.

**Copy the entire prompt below into Claude Code or Codex.**

```text
PROJECT: Chongdai
TASK: Create a new Premium invitation
PLAN: Premium
REQUIRED: Animated cabin doors, wildlife, reversible cinematic
scrolling, automatic photo playback and a custom bottom tab bar
TEMPLATE NAME: First Snow
KHMER NAME: ព្រិលដំបូង
DESIGN ID: first-snow
PROPOSED TEMPLATE IDS: first-snow, first-snow-engagement
EVENT TYPES: Wedding and Engagement
CREATIVE THEME: A Light in the Pines
SIGNATURE FLOWER: Red amaryllis
MATERIALS: Frosted glass, pine timber, wool and cotton paper
OPENING: The First Breath — twin frosted cabin doors
WILDLIFE: A perched winter bird and a doe at dusk
AUTO GALLERY: The Fireside Reel inside The Thawing Panes
BOTTOM BAR: Home, Photos, Venue, RSVP and Gift
PORTRAIT: The Cabin Window
GALLERY: The Thawing Panes
GUEST GUIDE: Good to Know
CLOSING: The Last Warm Window

01. CREATIVE MISSION

Build and verify a complete bilingual invitation. The guest stands
outside a warm cabin as the first snow settles on dark pines.
A touch clears a breath-sized patch of frost. Through the glass
the couple comes into view. Inside, a letter rests on a wool
blanket beside a red amaryllis. At the end the camera steps back
into the blue evening. One window still glows among the trees.

Make the contrast between cold glass and warm window light carry
the design. Keep the occasion personal. No holiday slogans,
seasonal clip art or invented details about the couple. Scene
titles are internal direction only.

02. HIGHEST PRIORITY — A FILM THAT PLAYS BOTH WAYS

Scroll down to enter the cabin and thaw the photographs. Scroll
up to retrace the camera path and let the frost grow back along
the very same branches. Stop halfway through a reveal and hold
a composed still. Reverse a few pixels and respond immediately.

Use one continuous visual journey. No required taps after opening
to see the full invitation. Keep the scroll route complete.
Allow automatic playback only inside the dedicated gallery pane.
Never move the page for playback or require a horizontal gesture.
Manual input takes priority immediately.
Protect reading time and make the return journey equally detailed.

03. INSPECT AND PROTECT THE PROJECT

Read AGENTS.md, git status, modules/designs/README.md, types.ts
and the relevant installed guides in node_modules/next/dist/docs/
before coding. Search the repo for both proposed IDs, existing
artwork and migrations. Extend any partial First Snow work.

Trace GuestShell, the design registry, picker, editor and guest
sheets. Study one existing Premium design with two event types.
Keep motion, artwork and styles local to first-snow. No design-ID
branches in shared components. Preserve unrelated work. Do not
commit, push, deploy or apply SQL.

04. VISUAL IDENTITY

Use a recognizable silhouette at every size. A pine-green window
frame, one clear oval in the frost, a narrow strip of amber light
and one asymmetrical red flower. On wide screens include the
forest and roofline. On phones keep the window large enough to
feel like the guest could touch it.

Let blank snow and paper give text room. Reserve berry red for
the flower, key actions and one woven line. Avoid candy stripes,
glitter showers, snowflake borders and endless frosted cards.

05. PALETTE AND LIGHT

Suggested stored theme
layout  first-snow
bg      #F9F8F3  Snow white
fg      #153B32  Pine green
accent  #972C3C  Berry red
ctaFg   #FFFFFF  Action lettering

Use blue-grey snow shadows outdoors and warm amber inside. Keep
light sources consistent between portrait and wide crops. Keep
small type on quiet opaque surfaces. Check actual contrast under
host color overrides. Never tint guest faces blue or orange.

06. ART BRIEF — THE FOREST AND CABIN

Create or source an original matched pair of winter landscapes.
A modest timber cabin among tall pines, fresh powder on the sill,
soft late-afternoon sky, one warm window with narrow mullions,
no people, vehicles, signs, lettering or holiday decorations.
Repeat the same camera at blue hour for the closing.

Prepare separate near branches, midground cabin, distant forest
and sky where movement needs depth. Match the roofline and window
placement in both versions. Preserve scale at 390 and 1920 px.
Use the cabin as scenery. Never suggest it is the actual venue.

07. ART BRIEF — REAL FROST AND GLASS

Use a high-resolution frost texture with crystalline branches,
fine feathered edges, broad clear gaps and denser corners. Source
several distinct specimens. Prepare transparent edge details
and a grayscale reveal mask for each. Inspect the masks in motion.

Separate opaque ice, clear glass, thin condensation and reflected
window light. Frost should thin irregularly from the center toward
the edges. Avoid a perfectly round blur or uniformly fading layer.
Keep clean alpha edges on both charcoal and warm ivory.

08. SIGNATURE FLOWER — RED AMARYLLIS

Source a verified licensed photograph of a red amaryllis with
a large trumpet-shaped flower, visible stamens, one bud and a
natural stem. Check the shared flower inventory before use.
Preserve fine edges and delicate highlights at phone scale.

Set the main bloom inside the window, a cropped bud beside the
date and a final bloom near the closing letter. Keep it away from
faces, Khmer marks and buttons. Use supporting pine needles and
wool sparingly. If the photograph is unavailable, document the
gap and use the pine-only fallback until it is sourced.

09. MATERIALS AND ASSET QUALITY

Use real photographic textures or original material renders for
brushed pine, narrow brass hinges and cream wool with a single
berry-red stitch. Prepare separate rails, seams and contact
shadows. Preserve grain direction and fiber size as widths change.
Use SVG for thin rules, controls and precise mask outlines.

Review cutouts at 1x and 2x. Reject white halos, repeated clone
patterns, floating hinges and mismatched shadows. Keep text and
QR codes live. Never regenerate or overwrite host photographs.

10. FIRST SCREEN AT 390 × 844

Place the localized event heading and personal greeting above
a broad center pane. Give the closed cover a small patch of
amber light and the silhouette of a flower behind the frost.
Place an obvious localized opening button beneath it. The pane
may share the same accessible action.

Allow long names to wrap. Protect the bottom safe area and reduce
ornamental margins before text at 320 px. Keep the closed cover
finished indefinitely. Do not reveal the portrait on a timer.

11. OPENING — THE FIRST BREATH

Use the existing Premium doors lifecycle and a single tap, click
or keyboard activation. Simulate a breath visually. Never request
microphone, camera or sensor permission.

Build two pine cabin doors with frosted glass, a central brass
latch, believable edge thickness and contact shadows. Use the
manifest's DoorsSpec with hinged enabled, custom Panel, Content
and Overlay as appropriate. Match opening.start, end and total
to the shell. Let the shell own the swing to avoid double rotation.

0.00–0.40  A warm mist clears a patch around the brass latch.
0.40–0.85  The latch releases. Amber light appears at the seam.
0.85–2.35  Both doors swing from their outer vertical hinges.
           Near edges foreshorten and moving shadows sweep the
           sill as the wedge of light widens over the snow.
2.35–3.10  The camera settles on the inner portrait window.
           Align the live names and the arch to the settled hero.

Match the horizon, exposure and portrait position across the
handoff. Keep the door seam away from faces. Test skip during
each phase, rapid double tap, rotation and a delayed first tap.

Provide skip and immediate reduced-motion completion. Handle slow
images and repeated activation. Match the last pose to the first
page frame. No overlay may block controls after dismissal.

12. PORTRAIT — THE CABIN WINDOW

Build a single uninterrupted central pane with smaller side panes.
Keep all horizontal rails and mullions outside the photograph.
Place the amaryllis at one lower corner with believable depth.
Leave only a narrow rim of frost after opening.

Use the real selected cover, focal point and natural proportions.
Check close-ups, groups, portraits and landscapes. With no photo
show the couple's names and date on a softly lit inner curtain.
Reuse this geometry in the cover preview and thumbnail.

13. THE CAMERA JOURNEY

Window to letter — The lower sill crosses the foreground. Its
warm highlight meets the top edge of a cotton-paper invitation.

Letter to date — One woven red line leads to the day and follows
the programme down the margin. Keep long copy in normal flow.

Programme to gallery — Cool daylight returns beside the letter.
The last woven line aligns with the first frosted window frame.

Gallery to venue — A clear pane edge becomes a thin rule above
the actual location. Preserve readable transitions if photos,
schedule or venue data are missing.

Guide to closing — The camera pulls away from the lit window
until the cabin is small among the trees.

14. SHARED LENIS AND SCROLL OWNERSHIP

Use GuestShell and useSmoothScroll. Leave scroll.native unset or
false. Start with the shared wheel defaults of lerp 0.085 and
wheelMultiplier 0.9. Preserve native touch momentum and shell
pauses behind doors and sheets. Use one Lenis instance.

Avoid extra wheel handlers, nested scroll locks, forced snapping
and duplicate smoothing. Measure against the true scroll owner
in the page, editor and scaled picker. Do not mix transformed
bounding rectangles with unscaled offset or scroll dimensions.

15. REVERSIBLE MOTION ENGINEERING

Gate opening-related motion through the project's doors-open
state. Derive camera depth, light and frost from clamped scene
progress. Use the same deterministic mask in each direction.
Cache any random seed. Never regenerate the ice on reversal.

Keep essential text readable without animation. Avoid once-only
reveals for returning scenes. Refresh after font loads, image
sizing, language changes, resize and rotation. Remove listeners,
observers and animation work on unmount. Avoid React state per pixel.

16. ANIMATED WILDLIFE, SNOW AND RETURN TO TOP

Give the forest two short, realistic wildlife scenes. Use original
rigged 3D animation rendered to lightweight transparent sequences
or appropriately licensed moving footage matched to the scene.
Avoid sliding a rigid animal cutout or warping a generated still.
Match light, scale, ground contact, depth and natural occlusion.

Opening — A small bird perches on a snowy pine bough near the
upper edge. After the tap it turns its head, shifts its weight,
pushes off and exits with two or three convincing wingbeats.
Its toes release the branch as it lifts. The unloaded twig springs
back, shedding a little powder. Keep the flight clear of names.

Closing — A doe takes two measured steps into the clearing,
pauses, turns an ear toward the lit cabin and exhales a faint
cloud in the cold. Plant each hoof and transfer weight before
lifting the next. Let a near pine briefly hide part of its body.
Finish in a calm, grounded pose beside the trees.

Scrub the camera, snow and frost in both directions. Play short
animal gestures forward once per encounter. If the guest reverses,
hold a planted pose or settle behind a tree so the doe never
walks backward and the bird never flies in reverse. Keep stable
rest frames between gestures. Pause offscreen, behind overlays
and in hidden tabs. Use still poses under reduced motion. Document
clip sources and rights. If only stills are available, disclose
that the requested animal animation remains incomplete.

Use sparse snow at two or three depths, visible outdoors only.
The nearest flakes move farther than distant ones. Keep them off
faces, lettering and QR codes. Let scroll control the principal
movement. Pause decorative work off screen and in hidden tabs.

After reaching the closing, arm one brief return detail. At the
top, a small bead of meltwater travels down the outer glass edge
for about 650 ms. Rearm after the next complete trip. Test Home.
Never refreeze the hero over the names, replay the doors, reset
audio, clear replies or change the viewer selection.

17. THE BILINGUAL LETTER

Use eventType, InviteText, GuestGreeting, CoupleSides and actual
host wording. Respect family order, missing fields and custom
messages. Keep Wedding and Engagement wording distinct in the
cover, body, calendar, guide and closing.

Use the project fonts and lang="km", lang="en", lang-sep and
lang-both conventions. Allow at least 1.6 line height for Khmer
body text. Check stacked marks and 200% text. Never animate Khmer
characters individually. Keep the paper clear of moving snow.

18. DATE AND COUNTDOWN

Set the day in pine-green ink next to a short red wool stitch.
Use the project's date, time zone, calendar and countdown helpers.
Preserve localized numerals, real times and past-event behavior.
Reserve digit widths and keep seconds quiet for screen readers.

Display the host's actual date throughout the year. Never invent
a winter month, snow forecast or geographic location. The snow
is a visual theme independent of the event date.

19. THE PROGRAMME

Reuse schedule data in actual order with day groups, times,
descriptions and links. A short warm highlight travels along
the stitched margin to the nearest time in either direction.
Keep every time at full contrast when unlit.

Stack long entries on phones. Omit the joining line for a single
event. Remove unused schedule space for an empty programme.
Keep editor targets and guest navigation functional.

20. EXCLUSIVE GALLERY — THE THAWING PANES

Each photograph waits behind a different frosted pane along the
cabin wall. A small area of clear glass opens from inside as the
guest scrolls. It spreads along fine ice branches until the full
photograph is clear. A bead of water gathers at the lower rim.

The direction of travel controls the thaw. Scroll up to see the
same crystalline edges grow back as the print leaves the reading
area. One pane opens automatically after another. A guest never
needs to rub the screen, drag a handle or tap each photograph.

21. ONE PANE IN BOTH DIRECTIONS

Use local viewport progress, adapting thresholds to usable height.
0–15%    A small clear area gives a glimpse of the arriving print.
15–38%   Ice retreats toward the frame. Reveal the main subject
         early, using the host focal point when available.
38–85%   Hold the full image clear, level and unobstructed.
85–100%  Keep it clear as it exits and the next pane arrives.

On upward scroll, bring the complete photo into view first. Only
restore frost as it leaves the reading area toward the bottom.
Ensure the last photo reaches a full reveal before the venue.
Test halfway reversal with no popping or waiting for a timer.

AUTOMATIC GALLERY — THE FIRESIDE REEL

Use the first pane as a fixed-size playback surface within the
page. Keep the remaining scroll sequence accessible below. When
at least two usable images exist, start one automatic pass after
the pane is at least 75% visible and scrolling has settled for
1.2 seconds. Measure against the smaller of pane and usable
viewport height. Disable autoplay in previews and reduced motion.

Give each image 0.8 seconds of thaw, 4.5 seconds completely clear
and 0.7 seconds of frost at the rim to introduce the next print.
Decode the next photo before switching. Never flash a blank frame.
Stop on the final clear photo and offer Replay. Never scroll the
document, steal focus, start audio or change the host's music.

Provide localized Play, Pause, Previous, Next, Replay and a photo
counter. Pause on hover, focus, touch, wheel, manual navigation,
viewer or sheet opening, visibility loss and leaving the pane.
Respect deliberate Play even when the button retains focus.
After interruption resume only on explicit Play. Avoid announcing
every automated change. Hide playback controls for zero or one photo.

Use one clock. Suspend scroll-driven frost on the lead pane while
autoplay owns it. On manual scroll freeze the visible photo and
hand the current mask back to scroll control without jumping.
Blend only the decorative ice over the first small travel.
Keep the selected photo until the pane leaves view. Reset the
lead source offscreen. Tapping opens the actual visible image in
the viewer. Keep a single accessible photo list and clear timers.

22. GALLERY IMPLEMENTATION AND VIEWER

Use galleryPhotos, photoAlt, stable IDs and host ordering. Draw
the ice as a decorative overlay, never into the original file.
Use one threshold for the ice edge and its thin wet highlight.
Prefer bounded masks or prerendered textures to live full-screen
blur. Keep frost and condensation outside the viewer.

Use the existing full-size viewer contract. Support tap, Enter,
previous, next, Escape, close, focus return and exact page
restoration. A vertical drag scrolls naturally. Keep decorative
copies out of accessibility and keyboard navigation.

23. EVERY PHOTO COUNT AND SCREEN

Test zero through six photos and preserve longer lists if supplied.
Zero removes the gallery and travel. One gets a complete window.
Two can share a timber surround on wide screens. For odd counts
give the final photograph its own balanced composition.

Use one generous pane per row on phones. At desktop sizes allow
pairs of compatible portraits and full-width landscapes. Keep
faces clear of rails. For short screens, nested preview contexts
or unsupported masks show fully clear images in normal flow.
Provide PhotoGrid as a simple fallback where appropriate.

24. VENUE

Use VenueDetails, the real address, venue name, map, directions
and copy actions. Use a pine-green pin with a small warm center.
Allow long Khmer addresses to wrap. Leave space beside a touch
map for scrolling. Hide absent actions without losing the guide.
Keep the cabin artwork visually separate from the real map.

25. GOOD TO KNOW — YOUR REPLY

After the venue add a bilingual guide, ព័ត៌មានគួរជ្រាប / Good to
Know. Reference modules/designs/classic-ivory/Know.tsx for behavior.
Use two entries on one cream sheet with a red stitch divider.
Stack them on mobile. Keep the guide independent of photos and maps.

Read GuestPageContext.rsvpsOpen. Explain that guests can accept
or decline, include the party size and add a wish. Prefer shared
localized strings. Suggested wording for the action follows.

ការឆ្លើយតប / Your reply
សូមប្រាប់យើងថាតើអ្នកអាចចូលរួមបានឬអត់។
Please let us know whether you can attend.
ឆ្លើយតបឥឡូវនេះ / Reply now

Call openGuestSheet("rsvp"). Preserve prefilled guest details,
validation, retry, demo mode and actual success handling. If closed,
replace the in-page action with a localized closed notice and ask
guests to tell the couple directly. Keep any gift independent.

26. OPTIONAL GIFT — ចំណងដៃ

Match GuestShell's Boolean(inv.giftQrUrl) condition. With no QR
remove gift copy, icon, button, divider and unused space. Center
the remaining reply entry. With a QR make the gift accessible
without requiring a reply.

Suggested bilingual copy
ប្រសិនបើអ្នកចង់ផ្ញើចំណងដៃ អ្នកអាចស្កេន KHQR បាន។
If you would like to send a gift, you can scan the KHQR.
មើល KHQR / View KHQR

Call openGuestSheet("gift"). Keep the shared recipient details,
copy and save actions. Explain that guests on one phone can save
the QR and select it in a banking app supporting photo scans.
Keep the real QR static on white with its full quiet zone. Keep
snow, frost and fabric outside it. Saving never confirms payment.

27. PREMIUM BOTTOM TAB BAR AND SOUND

Implement First Snow's chrome.Bar with GuestBarProps. Reuse
GuestShell's fixed wrapper and entrance timing. Reveal one custom
pine-green bottom bar when the doors finish opening. Give it an
ivory edge, amber active marker and original, readable line icons.
Keep the bar available while scrolling in both directions.

Home    Cabin outline, return to the settled portrait.
Photos  Frosted panes, jump to the first gallery pane.
Venue   Pine pin, jump to actual location details.
RSVP    Envelope, invoke the supplied onRsvp callback.
Gift    Wool-tied parcel, invoke onGift only when supplied.

Omit unavailable destinations and rebalance the remaining items.
Closed RSVP should lead to the closed notice. Keep gift access
independent. Use links for destinations, buttons for dialogs and
aria-current for the active section. Avoid ARIA tab roles on
unrelated actions. Keep Khmer and English labels readable at
320 px and 200% zoom. Use a compact More menu if necessary.

Reserve the measured bar height and bottom safe area in page
spacing. Do not cover captions, gallery controls or input fields.
Preserve the shell's music and language controls. Keep sheet and
viewer focus above the bar. Never add a second fixed navigation.

Keep GuestShell's sticky controls and shared sheets. Use the
manifest's chrome hooks for a pine-green bar, localized labels,
an envelope for RSVP and a wool-tied parcel for gifts. Add clear
play and pause symbols. Preserve host audio and user-gesture
rules. Never attach sound effects to scrolling.

Keep safe areas, visible focus and 44 × 44 CSS pixel targets.
Restore focus to the invoking control and the same reading
position after closing a sheet. Do not duplicate forms, dialogs
or payment flows. Check the keyboard with long Khmer replies.

28. CLOSING — THE LAST WARM WINDOW

Place the couple's names and localized thanks above the forest.
The camera draws back from the cabin. A warm rectangle of light
stays visible long after the timber details disappear. Let one
small flake settle on a foreground branch as the guest reaches
the bottom. Hold that last picture. Preserve MadeWith.

On upward scroll the flake lifts along the same path and the
window grows closer. Keep the final actions readable throughout.
Do not restart the entrance or open a new screen.

29. REGISTRATION AND MIGRATION

Create modules/designs/first-snow/ with index.ts, Layout.tsx,
Thumb.tsx, doors, cover, artwork, scoped styles and local motion.
Register first-snow in TEMPLATE_LAYOUTS, registry.ts, layouts.tsx
and the shared design table. Add matching Premium rows for both
event types to lib/mock-data.ts with theme.layout first-snow.

Check current template IDs, sort positions, event categories and
migration history. Reuse any existing matching rows. If absent,
prepare a new timestamped repeatable migration after the latest
migration for the two rows. Verify free positions rather than
deriving them from planning number 32. Preserve unrelated rows,
visibility and overrides. Do not change the event enum.

Leave SQL unapplied. Document deployment order, the migration
path, rollback considerations and any checks requiring database
execution. Keep mock and SQL IDs, names, plans and themes aligned.

30. EDITOR, THUMBNAILS AND ARTWORK DELIVERY

Keep data-preview-section markers card, schedule, gallery and
venue. Direct editor jumps should show usable content immediately.
Provide sm, md and lg thumbnails and a still cover matching the
actual entrance. Test the scaled picker, landing page and editor.

Follow modules/designs/README.md for opening pictures. Capture
the 390 × 720 opening and export 640 px wide WebP images under
public/templates/openings/ for first-snow-km, first-snow-en,
first-snow-engagement-km and first-snow-engagement-en. Register
the base ID in PICTURES in shared/OpeningThumb.tsx as required.

Store design assets in public/templates/first-snow/. Document
creators, licenses, source links, generation methods, edits and
fallbacks in the design README. Update the flower inventory and
photoCredits in modules/legal/content.ts where required.

31. LOCAL VERIFICATION

Follow AGENTS.md and the working-tree rules. Use webapp-testing
only on the local app with fictional data. After UI work use
unslop-anything in review mode only. Do not run treat, impeccable,
fast-anything or shrink-anything. For the migration run
safe-anything . --offline and report High findings.

Run lint, relevant tests and the production build. Verify both
event types, both languages, long names, personal-link demos,
zero through six photos, keyboard use, editor jumps, one Lenis
instance and an unrelated design. Test all four combinations of
open or closed replies and QR present or absent. Include synthetic
QR saving, decline, retry, demo mode and focus return.

Test automatic start, Pause, manual takeover mid-thaw, Replay,
hidden tabs, slow image loads and correct viewer index. Test all
five bar items, omitted photos, absent venue and unavailable gift.
Check that playback never moves the page and Home never replays
the bird or doors.

32. PERFORMANCE, RECORDINGS AND REFINEMENT

Check widths 320, 360, 390, 430, 768, 1024, 1440 and 1920 px
plus 667 × 375 and 844 × 390 landscape. Reserve image dimensions,
prioritize the cover, lazy-load later photos and measure transfer,
layout shifts and frame performance on a throttled phone profile.
With reduced motion show clear panes, still snow and the complete
letter immediately. No sticky travel, autoplay or hidden photos.
Load the doe near the closing. Use a small bird poster while
frames decode. Never block opening on wildlife. Measure dropped
frames and input lag during the door swing and gallery handoff.

Record a 390 px Khmer Wedding and 1920 px English Engagement
walkthrough. Open, pause mid-thaw, reverse, flick forward, open a
photo, close it, visit the guide and return to the top twice.
Test the opposite languages too. Capture the closed cover, half
clear window, portrait, letter, gallery, guide states, sheets,
closing and picker. Fix seams, clipped text, hidden faces and
blank frames. If recording fails, save ordered frames both ways
and disclose the limitation.

Record the bird taking off, both doors swinging, two automatic
photo transitions, a mid-thaw reversal, bottom bar navigation
and the doe's hoof placement. Inspect at normal speed and frame
by frame. Fix clipping, sliding feet, flicker and jumps. Report
any missing motion and which scenes use still fallbacks.

33. FINAL DELIVERY

Report local preview routes for both templates, changed files,
artwork decisions, credits, opening images, recordings, measured
performance, test results, High findings and unresolved issues.
Include the unapplied migration path and release instructions.
Compare the final diff with the initial git status.

Begin by checking for existing First Snow work. Implement, verify
and refine the complete invitation within this scope.
```
