# Shadow Theatre — When Two Shadows Meet

**Premium · Wedding and Engagement.** A lamp glows through the holes in two carved doors. On the screen behind them, two bird puppets touch beaks and lift their wings to frame the couple. Later, each wing reveals a new photograph. Guests can watch the sequence, pause it or choose a scene.

**Build for the existing Chongdai screens.** Keep the stage responsive and the puppet rig lightweight. Sections 30–33 cover preview sizes, mobile performance budgets, browser checks and the evidence to return.

**Copy the entire prompt below into Claude Code or Codex.**

```text
PROJECT: Chongdai
TASK: Create a new Premium invitation
TEMPLATE NAME: Shadow Theatre
KHMER NAME: ល្ខោនស្បែក
DESIGN ID: shadow-theatre
PROPOSED TEMPLATE IDS: shadow-theatre, shadow-theatre-engagement
PLAN: Premium
EVENT TYPES: Wedding (wedding) and Engagement (engagement)
SCROLLING: Shared Lenis for wheel input, native touch momentum
DELIVERY: Responsive guest page, editor previews and four opening images
CREATIVE THEME: When Two Shadows Meet
SIGNATURE FLOWER: Flame-tree blossom
MATERIALS: Cut leather, woven screen, dark timber and brass
OPENING: The First Flame
PORTRAIT: The Carved Screen
GALLERY: The Shadow Play
BOTTOM BAR: Home, Photos, Venue, RSVP and Gift
GUEST GUIDE: Good to Know
CLOSING: One Branch, Two Birds

01. CREATIVE MISSION

Build and verify an original bilingual invitation inspired by
Cambodian shadow theatre. Two carved doors stand in darkness.
An amber light comes up behind a woven screen. A small bird
enters from each side. Their shadows meet at the tips of their
beaks. The space between their wings opens onto the couple.

Carry a single flowering branch from the opening into the letter,
across the photographs and back into the final scene. Make the
couple's own words and images the heart of the performance.
Keep production scene titles out of the guest invitation.

02. PRIORITY — A FILM THAT PLAYS BOTH WAYS

Scroll down to move closer to the screen. Scroll up to retrace
the camera path. Stop midway through a shadow crossing and hold
a beautifully composed still. Reverse a few pixels and see the
branch, projected shadow and warm light move back together.

No timed entrance should hide text when the guest returns.
After opening, normal vertical scrolling must reach every section.
Only the photo stage may advance on its own. Never move the page
for playback or require horizontal gestures to continue.

03. PROJECT SCOPE

Read AGENTS.md, git status, relevant installed guides under
node_modules/next/dist/docs/, modules/designs/README.md and types.ts
before coding. Search for both proposed IDs, existing artwork
and database rows. Extend partial work if it exists.

Study peacock-dance for dual-event registration, Bar, Know,
Gallery, timing and previews. Inspect GuestShell, the editor
and viewer contracts. Keep visual effects local to shadow-theatre.
Avoid template-ID branches in shared components. Preserve unrelated
work. Do not commit, push, deploy, apply SQL or use real accounts.

Read docs/template-prompt-workflow.md. Apply the current screen
and performance requirements even when starting from this file.
Use the current guest components and plan configuration as the
source of truth. Keep all unrelated templates working.

04. CULTURAL DIRECTION

Use the planned title ល្ខោនស្បែក. Consult reliable Cambodian
sources and credited practitioners' references before drawing.
Record which sources inform the staging, materials and silhouettes.
Present an original contemporary love story inspired by the art.

Create original birds, branches and geometric perforations. Avoid
copying an existing puppet panel, staging a sacred episode or
claiming an invented gesture is a traditional ceremony. Keep the
two birds equal in scale. Do not assign either bird to a gender.
Flag Khmer wording or cultural details that need native review.

05. COLOR AND LIGHT

Suggested stored theme
layout  shadow-theatre
bg      #17110F  Warm charcoal
fg      #FFF0D2  Lit parchment
accent  #F4B456  Amber
ctaFg   #21140E  Dark ink

Supporting colors
#C64A24  Ember orange
#60351F  Leather edge
#F8E5BE  Reading surface

Use one dominant amber light behind the cloth. Reserve red-orange
for the flower and small details. Keep neutral light on portraits.
Use dark ink on the letter and ivory on charcoal. Check real
contrast at the dimmest and brightest moments and with host colors.

06. ART BRIEF — THE STAGE

Create an original frontal view of a timber stage at night.
A pale taut woven screen hangs between dark uprights. A narrow
amber glow appears below it. Two closed carved panels meet at the
center. Leave calm space for live names. No lettering, logos,
spectators, generic fantasy palace or baked-in controls.

Separate the timber surround, door leaves, warm screen, foreground
branch and cast shadows. Prepare true portrait and wide crops.
At 1920 px keep the stage in the centred 480 px column, with dark
timber and a little lamplight at both sides.

07. SIGNATURE FLOWER — FLAME-TREE BLOSSOM

Source a verified, licensed photograph of a flame-tree blossom,
Delonix regia. Check the shared flower inventory again. Preserve
its asymmetrical petals, fine stamens, buds and leaf structure.
Cut clean transparent edges against charcoal and parchment.

Show one real cluster by the door hinge, a cropped blossom beside
the date and a small spray at the closing. Make a separate original
cut-leather interpretation for the projected branch. When the
light changes, the shadow and real flower should align. If suitable
photography is unavailable, disclose the gap and use the carved
motif alone. Never label generated artwork as a verified photo.

08. ART BRIEF — CUT LEATHER AND PROJECTION

Study real tooling marks, narrow cutouts, tiny punched holes and
burnished edges. Build continuous supports so the fine details
could remain attached to a physical panel. Keep important shapes
recognizable at phone scale. Avoid repeated stamped textures.

Give each puppet its own silhouette, perforation mask, pivot,
control rod and shadow. A cutout passes light. Solid leather
blocks it. A puppet close to the screen casts a crisp edge.
Moving it toward the lamp enlarges and softens the projected
shape. Keep all projections consistent with one light source.

09. ANIMATED ANIMALS — THE TWO BIRDS

Design two original bird puppets with distinct crest and wing
patterns. Use rigid cut-leather pieces, visible brass pins and
rotations about real joints. Animate the operating rods from
below the frame. Preserve attachment points at every angle.

One bird leans forward and opens a wing. The other answers with
a small head tilt. Their beaks meet briefly, then both wings
rise to outline an arch. Include a short settling motion after
each rod stops. Keep the camera still during the beak contact.

Use an articulated 2D rig or original 3D cut-leather models.
No elastic warping of still images or rigid cutouts drifting
without support. Supply a resting pose for reduced motion and
a fallback if the animation cannot load.

LIGHTWEIGHT RIG

Build one shared set of wing, beak, body and rod parts. Reuse
the parts for the entrance, gallery wipe, reply and final bow.
Define each joint in the artwork's own coordinate system. Keep
a single transform hierarchy for each bird so a resize cannot
detach the beak or move the wing pin. Draw shadows from the same
pose. Use a small set of precomputed soft edges on slower devices.

Test the birds at rest, first contact and full wing extension.
The tips should touch once without crossing. Keep the cutouts
legible at thumbnail size. A static poster must be ready if rig
initialization is late. Never block opening on animation assets.

10. FIRST SCREEN AT 390 × 844

Put the event heading and personalized greeting in a clear field
above the central latch. Through the punched holes, show only a
hint of the paired birds. Let one real blossom catch a little
light at the lower edge. Give the action a localized visible
label and keep it above the safe area.

At 320 px reduce ornamental space before shrinking type. Let long
Khmer names wrap naturally. Check short landscape phones, missing
guest names and a long wait before opening. Never start the show
without activation. Keep the whole closed cover ready for a still.

11. PREMIUM DOORS — THE FIRST FLAME

Use the current DoorsSpec with hinged enabled and custom Panel,
Content and Overlay as needed. Let GuestShell own the hinge
transforms. Match opening.start, end and total to its lifecycle.

0.00–0.45  A simulated flame lights the woven screen from below.
0.45–0.95  Light passes through the perforations. The latch parts.
0.95–2.10  The doors turn about their outer hinges. Side shadows
           cross the boards while the screen stays fixed.
2.10–3.10  Two bird shadows approach, pause and touch beaks.
3.10–3.80  Their wings open around the couple's portrait.

Keep the last pose aligned with the first hero frame. Render the
play within the visible stage so it never runs unseen behind
closed doors. Test keyboard opening, skip at every phase, rapid
taps, delayed images and rotation. Reduced motion goes straight
to the settled invitation. No overlay may intercept later taps.

12. PORTRAIT — THE CARVED SCREEN

Use the space under the two wings as a broad arched opening.
Carry the top edge into a stationary carved surround. Keep the
birds and perforations outside the face area. A narrow brass line
separates the real photo from the projected scene.

Respect cover selection, focal point, original color and aspect
ratio. Adapt the mat to groups and wide photographs. Without a
cover image, frame the couple's live names and date on warm cloth.
Never generate, retouch or replace host photographs. Match the
real hero to CoverCard and still previews.

13. CAMERA JOURNEY

Stage to letter — A branch travels along the edge of the screen.
Its shadow aligns with a printed divider on the ivory letter.

Letter to date — The branch curves around the localized day.
One blossom remains at the end of the line.

Programme to photographs — The page opens into a second lit
screen. A carved branch crosses its lower edge.

Gallery to venue — The screen's bottom rail becomes the rule
above the location heading. Keep the map and address stationary.

Guide to closing — Draw back until the stage fits within the
timber surround. Preserve joins when optional sections disappear.

14. LENIS AND SCROLL OWNERSHIP

Use GuestShell and useSmoothScroll. Leave scroll.native unset or
false. Start with the shared wheel defaults of lerp 0.085 and
wheelMultiplier 0.9. Preserve native touch momentum and the shell
pauses behind doors and sheets. Use one Lenis instance.

Avoid wheel interception, forced snapping, duplicate smoothing
and long pinned sections. Measure against the actual scroll owner
in the guest page, editor and scaled picker. Never mix transformed
bounding rectangles with unscaled offsets or scroll heights.

15. REVERSIBLE MOTION ENGINEERING

Derive camera, branch, shadow and trim positions from normalized
scene progress. Keep the motion deterministic in both directions.
Reserve timed animation for the opening, small guest-triggered
gestures. Keep reading surfaces still.

Use limited, soft brightness variation around the simulated wick.
Never pulse the full screen. Pause ambient effects offscreen,
behind overlays and in hidden tabs. Refresh geometry after fonts,
photos, language changes, resize and rotation. Clean up timers,
observers, media and animation work on unmount.

Check three positions on the way down and again on the way up.
At 25%, 50% and 75% of each camera transition, the branch tip,
stage rail and silhouette should line up with their earlier
positions. Pause independent playback for this comparison.
Test a slow drag, fast flick and instant direction change.

16. RETURN TO TOP — A LINE OF LIGHT

After reaching the closing, arm one 650 ms highlight. On returning
to the top, a line of amber travels through the punched holes of
both wings toward the center. Rearm after the next complete trip.
Skip under reduced motion. Test Home and small movements near
the top. Never replay the doors, erase a reply, reset the gallery
selection or interrupt host audio.

17. BILINGUAL LETTER

Use lib/event-types.ts, GuestGreeting, InviteText, CoupleSides
and actual host data. Preserve personal links, family order,
optional messages and correct Wedding and Engagement wording
across the cover, letter, calendar, guide and closing.

Follow lang="km", lang="en", lang-sep and lang-both conventions.
Use project fonts and at least 1.6 Khmer body line height.
Check stacked marks, long names, missing translations and 200%
text. Never animate a Khmer word character by character.

18. DATE AND COUNTDOWN

Set the day inside a shallow carved arc with a real orange blossom
at the edge. Keep project date, time zone and calendar helpers,
localized numerals, actual times and past-event behavior. Keep
digits steady with reserved widths. Avoid screen reader alerts
every second. Resynchronize after the tab becomes visible again.

19. THE PROGRAMME

Retain event order, day groups, times, descriptions and links.
Use a narrow leather rule with small perforated circles. One
amber point follows the nearest entry in either scroll direction.
Keep unlit times readable. Stack long entries on small screens.
Hide empty programme space and omit unused connectors.

20. EXCLUSIVE GALLERY — THE SHADOW PLAY

Stage each photograph as a scene behind a moving cutout. A bird
lifts an articulated wing. Light passes through its perforations
along the outer mat. The wing's trailing edge reveals the next
full-color photograph. The other bird introduces the following
scene from the opposite side.

Create the transition with a shared moving boundary between the
outgoing and incoming prints. Keep at least one image visible
throughout. Keep a broad clear center and move the darkest
shadow around the border. Never convert real faces to silhouettes,
bend photographs or project busy patterns onto a guest's eyes.

Show small numbered scene buttons along the lower stage rail.
Guests may go directly to any image. Give the active one a
distinct raised edge and an accessible selected state.

21. AUTOMATIC PLAYBACK

Decided on 1 January 2027: the gallery scrolls by itself, like
Peacock Dance and Water Moon. The page glides through the photos,
and its place alone decides the wing, the cut and the number.

With two or more usable photos, begin once the gallery is held on
screen and the guest has rested for about 1.3 seconds. Go the way
they were going: down to the last print, or back up to the first.
Give each photo about 5 seconds, most of it fully clear. Wait for
the next image to load. Stop on the last print with Replay.
Never start in previews or under reduced motion. Never steal focus.

Provide localized Play, Pause, Previous, Next, Replay, a photo
counter and direct selection. Any wheel, touch, key, hidden tab,
viewer or sheet takes over at once. It goes on when the guest rests
again, and not at all while Pause is on. Use a single clock and
avoid repeated automatic screen reader announcements.

22. SCROLL HANDOFF AND VIEWER

One scroll position controls the camera, the branch, the selected
photo and the wing wipe. Playback only moves the page through the
shared Lenis loop. Give each transform a single owner.

When interrupted mid-wipe, pause on the current frame. Let the
guest resume, choose another scene or open the dominant photo.
Keep the counter, active button and viewer index consistent at
the midpoint. Scrolling up runs the same changes backward.

Use galleryPhotos, photoAlt, stable IDs and host order. Preserve
full-size viewing, next, previous, Escape, close, focus return
and exact scroll restoration. Keep vertical drags natural.
Hide decorative copies from assistive technology.

Make selection deterministic during the wipe. Before
50% progress the outgoing print owns the viewer action. From
50% onward use the incoming print. Derive the selected button,
photo number, accessible label and viewer index from that same
value. Test at 49%, 50% and 51% in both directions. Skip failed
images without changing the order of surviving photos.

Keep only the current and next large prints decoded where practical.
Use a lightweight preview for the rail. On poor connections hold
the clear current print while the next loads. If the next image
fails, keep manual navigation usable and avoid a retry loop.

23. PHOTO COUNTS AND RESPONSIVE STAGE

Test zero through six photos and longer server-provided lists.
Zero removes the stage and Photos tab. One photo gets a settled
frame without playback controls. Check odd counts, decode errors,
mixed orientations and wide family shots. Keep a PhotoGrid fallback.

On mobile use one generous print above the bottom controls.
On tablets and desktops keep the shared 480 px column (decided on
1 January 2027), with dark timber and lamplight at both sides.
On short landscape screens release unnecessary sticky travel.
Provide a clear, usable stage in scaled editor previews.

24. VENUE

Keep VenueDetails, real addresses, map, pin, directions and copy
actions. Use a small brass pin with an amber center. Let long
addresses wrap and leave a touch margin beside the map. Remove
unavailable actions and omit the Venue destination if there is
no location content. Never present the stage as the actual venue.

25. GOOD TO KNOW — YOUR REPLY

Add a bilingual in-page guide, ព័ត៌មានគួរជ្រាប / Good to Know,
after the venue. Study peacock-dance/Know.tsx. Keep both entries
on one ivory surface with a thin perforated divider. Stack on
phones. Keep the guide independent of gallery and map availability.

Use GuestPageContext.rsvpsOpen. Explain attendance, party size
and optional wishes. Prefer approved localized strings.

ការឆ្លើយតប / Your reply
សូមប្រាប់យើងថាតើអ្នកអាចចូលរួមបានឬអត់។
Please let us know whether you can attend.
ឆ្លើយតបឥឡូវនេះ / Reply now

Call openGuestSheet("rsvp") from modules/guest/lib/open-sheet.
Preserve personal-link prefills, validation, retry, demo mode
and confirmation. After confirmed success let the two birds bow
once in the sheet margin. Keep the confirmation visible. When
closed, replace the in-page button with a localized notice.

26. OPTIONAL GIFT — ចំណងដៃ

Match GuestShell's Boolean(inv.giftQrUrl) condition. Without a QR
remove gift copy, divider, icon and empty space. Give the reply
entry the available width. Keep a configured gift available even
if replies are closed. Never require a reply to see the QR.

ប្រសិនបើអ្នកចង់ផ្ញើចំណងដៃ អ្នកអាចស្កេន KHQR បាន។
If you would like to send a gift, you can scan the KHQR.
មើល KHQR / View KHQR

Call openGuestSheet("gift"). Use the existing recipient, copy
and save actions. Keep the real QR flat and static on white with
its full quiet zone. Leave shadows and ornament outside it.
Explain saving the image for banking apps that support photo
scanning. Never imply a payment succeeded from opening or saving.

27. PREMIUM BOTTOM TAB BAR

Use chrome.Bar with GuestBarProps inside GuestShell's fixed
wrapper. Reveal one charcoal bar after the show opens. Use
ivory icons and a small amber light below the active section.

Home    Stage arch, return to the settled portrait.
Photos  Wing, jump to the photo stage.
Venue   Brass pin, jump to the location.
RSVP    Envelope, invoke onRsvp and honor closed status.
Gift    Parcel, invoke onGift only when supplied.

Use links for destinations and buttons for dialogs. Mark the
current section with aria-current. Omit unavailable items and
redistribute the others. At 320 px and 200% text use a compact
More menu if needed. Provide 44 × 44 CSS pixel targets, visible
focus, safe areas and enough bottom spacing for the measured bar.

Preserve shared sheets, language and music controls. Respect
configured audio and mute. Never add sound effects on scroll.
Restore focus to the invoking action after closing a sheet.

28. CLOSING — ONE BRANCH, TWO BIRDS

Return to the woven screen. Each bird settles on the same
flowering branch, their silhouettes separated by a little light.
The lamp dims at the edges while the couple's names and localized
thanks remain clear. Keep the last flower visible beside them.

On upward scroll the light spreads back across the cloth and
the camera approaches the branch. Preserve MadeWith and footer
actions. Keep reduced motion on a complete static composition.

29. REGISTRATION AND MIGRATION

Create modules/designs/shadow-theatre/ with index.ts, Layout.tsx,
Thumb.tsx, cover, doors, bird rig, gallery, bar and scoped styles.
Register shadow-theatre in TEMPLATE_LAYOUTS, registry.ts,
layouts.tsx and the design README. Add matching Premium Wedding
and Engagement mock rows using theme.layout shadow-theatre.

Review supabase/migrations/20261231120000_template_peacock_dance.sql
and 20270101120000_template_water_moon.sql. Inspect later migrations
and current rows before choosing IDs and free sort positions.
Planning number 24 is not a database position. Prepare a new
timestamped repeatable migration for the two rows if absent.
Preserve other entries, visibility, overrides and the event enum.
Leave SQL unapplied. Document deployment order and rollback.

30. PREVIEWS AND ARTWORK CREDITS

Keep data-preview-section targets card, schedule, gallery and
venue. Verify editor jumps, sm, md and lg thumbnails and the
scaled picker. Static previews must not wait for animation.

Capture the real closed 390 × 720 opening as 640 px wide WebP
under public/templates/openings/ for shadow-theatre-km,
shadow-theatre-en, shadow-theatre-engagement-km and
shadow-theatre-engagement-en. Register the base ID in PICTURES
in shared/OpeningThumb.tsx per the current project guide.

Store optimized assets under public/templates/shadow-theatre/.
Document source links, creators, licensing, original artwork,
editable rig locations, edits and fallbacks in the design README.
Update the shared flower inventory and required photoCredits in
modules/legal/content.ts.

SCREEN AND PERFORMANCE CHECKLIST

- Use Chongdai's existing responsive guest layout, breakpoints and safe areas. Keep live invitations responsive on phones, tablets and desktops in both orientations.
- Preserve the existing picker, preview and editor dimensions and scaling. Fit the design to those containers without resizing the shared interface.
- Use the standard **390 × 720** viewport for opening previews. For Premium opening images, follow the project's 640 px wide WebP export convention. Keep the Basic tap cover.
- Optimize WebP and AVIF artwork at appropriate display sizes. Compare file size and visual quality, preserve transparency and keep original host photos intact.
- Prioritize only the visible opening assets. Lazy-load later photographs and animation assets as they approach the viewport. Reserve dimensions to prevent layout shifts.
- Avoid unnecessarily large videos and animated GIFs. Use lightweight motion or short compressed clips with still fallbacks where appropriate.
- Pause offscreen animations, video, playback timers and render loops. Suspend visual work in hidden tabs. Respect manual pauses and reduced motion when the view returns.
- Target **60 FPS** with adaptive quality. Reduce decorative particles, blur and rendering resolution first on slower devices. Preserve readable text, clear photos and responsive controls.
- Minimize storage, memory and mobile data use. Reuse assets, avoid duplicate downloads, limit decoded frames and release unused resources.

For this Premium design use the hinged entrance in section 11.
The Basic cover instruction protects existing Basic invitations.
The live page must adapt to the actual viewport. Only the opening
preview uses the fixed 390 × 720 capture dimensions.

31. LOCAL VERIFICATION

Follow AGENTS.md and working-tree rules. Use webapp-testing
only on the local app with synthetic data. After UI work use
unslop-anything in review mode only. Do not run treat, impeccable,
fast-anything or shrink-anything. For the migration run
safe-anything . --offline and report High findings.

Run lint, relevant tests and the production build. Check both
event types, both languages, keyboard, guest links, editor, one
Lenis instance, gallery counts, playback controls, interrupted
transitions, viewer indices and an unrelated template.

Test all four combinations of replies open or closed and gift
QR present or absent. Verify both action locations, accept,
decline, retry, demo mode, synthetic QR saving and focus return.

A. PHONE AND BROWSER COVERAGE

Target iPhone and iPad running iOS or iPadOS 16.4+ with Safari,
Android 10+ with a compatible browser, Chrome and Edge 111+,
Safari 16.4+, Firefox 128+ and recent Samsung Internet. Recheck
framework requirements if dependencies change. Try the oldest
available target and a current release. Include a budget Android
phone where available. Record OS, browser version, real device
or emulator and which checks were actually performed.

B. IN-APP BROWSERS

Where the authorized local setup permits, check Telegram, Facebook
Messenger, Facebook, Instagram, TikTok, LINE and WhatsApp on both
Android and iPhone. Record whether links open inside the app or
externally. Verify opening, music after a gesture, scrolling,
viewer, RSVP, KHQR saving, maps and returning to the invitation.
Offer a usable fallback when a download or external action fails.
Never share links externally or use real accounts for testing.
Mark unavailable combinations Untested. Desktop viewport emulation
alone cannot verify a mobile browser or embedded webview.

32. PERFORMANCE AND FILM REVIEW

C. ADAPTIVE ANIMATION

Target 60 FPS on capable devices, 45–60 FPS at mid-range and
30 FPS with simplified motion on slower hardware. Adapt from
observed frame timing and available features. Remove floating
embers, then reduce shadow softness and texture resolution.
Preserve the wing pivot, hinge timing, clear text, face detail
and immediate input response. Use a settled portrait and manual
gallery when motion is disabled or advanced masks are unavailable.

D. ASSET BUDGETS

Treat these as starting targets for template-owned assets.
Thumbnail                        under 100 KB per file
Decorative flower                under 150 KB per file
Mobile background                under 350 KB per file
Desktop background               under 600 KB per file
Initial template transfer        under 1.5 MB on a cold load
Complete Premium artwork         under 8 MB

Count each unique shipped artwork file once, including responsive
variants. Keep editable rig sources outside public delivery.
Exclude customer photos and music from these budgets but include
their network impact in the page-load report. Document overages,
their visual benefit and options to reduce them.

E. SCREEN MATRIX

Check 320 × 568, 360 × 800, 390 × 844, 412 × 915, 430 × 932,
667 × 375, 844 × 390, 768 × 1024, 1366 × 768 and 1920 × 1080.
Include a 1440 px desktop and rotate the tablet. Check dynamic
browser bars, notches, safe areas, onscreen keyboards, both
languages and 200% text. Keep the bird wings inside the stage,
the active photo in view and the bottom bar clear of captions.

F. LOADING AND RECOVERY

Render the closed doors and usable opening action on first paint.
If the guest taps before assets decode, use the settled fallback
and keep the letter accessible. Never leave a black screen or
invisible tap blocker. Test cold load, data saver, slow and
interrupted connections, missing artwork and a failed portrait.
Keep the event information available and typed replies intact
on recoverable errors. Confirm success only after submission.

G. MEASUREMENTS AND RECORDINGS

Target LCP ≤ 2.5 seconds, INP ≤ 200 ms and CLS ≤ 0.1. Record
network and CPU settings. Distinguish local lab observations
from real-user field data. Report unavailable metrics explicitly.
Inspect for horizontal overflow, clipped Khmer and broken assets.
Reserve image dimensions.
Measure transfer, frame performance, memory and input latency
on a throttled phone profile. Use lightweight masks. Avoid
large live blurs, flicker and unnecessary offscreen rendering.
Reduced motion shows the full portrait, resting birds, readable
letter and manually controlled gallery without autoplay.

Record continuous 390 px Khmer Wedding and 1920 px English
Engagement walkthroughs. Include the door swing, bird contact,
two automatic transitions, manual pause, a mid-scroll reversal,
viewer, guide, bar, closing and two full returns. Test opposite
languages too. Inspect pivot alignment, moving shadows, face
crops, seams, Khmer marks and flash frames. Fix and recapture.
If recording fails, provide ordered frames and explain the gap.

33. FINAL DELIVERY

H. REVIEW CHECKLIST

Mark each item Pass, Needs work, Untested or Not applicable.
Attach evidence and a short reason for exceptions.

[ ] Original stage, motion and gallery fit the Premium plan.
[ ] Doors, bird joints, reversible scroll and reduced motion work.
[ ] Both languages fit the full screen matrix without clipping.
[ ] Actual devices, browsers and in-app coverage are recorded.
[ ] Asset totals, memory, adaptive quality and recovery are reviewed.
[ ] Navigation, music, maps, viewer and keyboard focus work.
[ ] All four reply and optional gift states work in both locations.
[ ] Picker, editor, opening images and an unrelated template pass.
[ ] Screenshots, recordings and measured results are attached.
[ ] Untested devices, unavailable metrics and missing art are listed.

Return local preview routes, changed files, art credits, original
rig sources, four opening images, recordings, actual measurements,
test results, High findings and remaining cultural or Khmer review.
Include the unapplied migration path and release instructions.
Disclose missing assets or unverified motion. Compare the final
diff with the starting status.

Begin by checking for existing Shadow Theatre work. Implement,
verify and refine the complete invitation within this scope.
```
