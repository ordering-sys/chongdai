# Velvet Romance — Burgundy Theatre Cinematic Wedding Invitation

For **Velvet Romance**, I recommend opening with a pair of burgundy velvet curtains tied with a peony brooch. When the guest taps the brooch, the curtains part to reveal the couple inside an antique oval mirror.

Carry that theatre setting into the invitation with an ivory ceremony programme, a cinematic photo gallery and a final portrait under warm stage lights.

**Copy the entire prompt below into Claude Code or Codex.**

```text
PROJECT: Chongdai
TEMPLATE NAME: Velvet Romance
SUGGESTED KHMER NAME: ស្នេហ៍ក្រណាត់កាម្ញី
DESIGN ID: velvet-romance
PLAN: Premium
EVENT TYPES: Wedding and Engagement
CREATIVE THEME: A private evening at the theatre
SIGNATURE FLOWER: Deep red peony
SIGNATURE FRAME: Antique oval mirror
SIGNATURE OPENING: The First Curtain
SIGNATURE GALLERY: A Film in Photographs
SIGNATURE CLOSING: The Last Portrait

============================================================
01. MISSION AND SCOPE
============================================================

Build and verify Velvet Romance as a complete Premium invitation
for Chongdai. Give it the intimacy of a private theatre screening.
Make the couple, guest name and ceremony details easy to read
in Khmer and English.

Read AGENTS.md, modules/designs/README.md and the relevant
installed guides under node_modules/next/dist/docs/ before coding.
Check git status, worktrees, local history, assets, registrations
and migrations. The planning note marks Velvet Romance done.
Confirm what exists before creating files or database rows.

Improve existing work in place and preserve identifiers. Complete
partial work. If absent, create the design once. Keep edits scoped
to Velvet Romance and required integrations. Preserve unrelated
changes, especially in shared registration files. Leave other
designs, the dashboard, editor and landing page intact.

Do not commit, push, deploy or apply remote migrations.

============================================================
02. ART DIRECTION
============================================================

Design the first composition at 390px wide. Use light from the
upper left to bring out the velvet pile. Place the brooch at the
curtain seam, with the guest name on an ivory ribbon beneath it.
Keep the couple's names and date legible before interaction.

Use these colors as a starting point.

Oxblood velvet     #511322
Burgundy highlight #872C43
Black cherry ink   #30151D
Warm ivory         #FBF4E8
Antique brass      #B48A53
Champagne light    #E9D4AE
Petal blush        #EAC5BF

Use ivory text on velvet and dark cherry ink on paper. Reserve
brass for edges, fittings and highlights. Alternate immersive
dark photography with generous light reading sections. Keep the
oval mirror special by using it only for the opening portrait
and a small closing motif.

============================================================
03. ORIGINAL ARTWORK AND IMAGE PROMPTS
============================================================

Check the flower inventory first. Source a licensed photographic
cutout of a deep red peony for the curtains and falling petals.
If already assigned, choose an unused flower and document why.
Use available artwork tools for original supporting layers.

Use these prompts for separate assets. Keep names, dates,
customer photos and interface text out of all generated artwork.

CURTAIN PAIR
Front-facing portrait photograph of closed burgundy theatre
curtains, rich matte velvet pile, natural heavy vertical folds,
precise central seam, warm light grazing the fabric from upper
left, quiet central area, dramatic but readable shadow detail,
full fabric width visible, no lettering or people. Prepare
matching left and right leaves from one aligned composition.

ANTIQUE OVAL MIRROR
Straight-on oval portrait frame, aged brass with fine engraved
peony leaves, restrained crest at twelve o'clock, soft highlights
on the left edge, realistic shallow relief, transparent interior
and exterior, no reflection, no portrait, no lettering.

PEONY BROOCH
Small antique brass clasp with a sculpted peony and garnet
center, warm directional light, fine metalwork, distinctive
silhouette readable at button size, transparent background.

CEREMONY PROGRAMME
Warm ivory cotton paper with fine grain, subtle blind-embossed
peony in one corner, even light, clear central writing area,
no typography, no printed lines, no artificial vignette.

EMPTY STAGE
Vertical 9:16 private theatre interior seen from the stage,
soft amber balcony lights in the distance, deep cherry shadows,
subtle light across dark wooden floorboards, quiet center for
a portrait, no people, signs or text.

Inspect cutouts against dark and light surfaces. Optimize assets
for mobile. Record sources, generation methods and usage rights
in the design README. Disclose unavailable or unverified assets.

============================================================
04. THE FIRST CURTAIN
============================================================

Make opening a single accessible action with a localized label.
Keep the name, date and opening control usable during loading.

0.00–0.30s   The brooch catches a brief highlight and releases.
0.30–1.50s   Two velvet leaves draw sideways from the center.
             Collect folds at the wings and keep the rail fixed.
1.50–2.30s   Warm light reveals the couple in the oval mirror.
2.30–2.80s   Names and date settle below the frame.

Use the shared opening lifecycle. Prefer the existing sliding
panels for lateral movement. Use real cloth footage or suitable
cloth geometry for complex gathering. A simple smooth draw is
enough when those assets are unavailable. Avoid stretching flat
fabric photos or rotating curtains like hinged doors.

Allow immediate skip and reduced motion. Prevent duplicate taps
and restore focus appropriately. Start the customer's music only
through permitted user interaction. Keep scrolling responsive.

============================================================
05. FRAMES AND INVITATION SEQUENCE
============================================================

THE PORTRAIT
Fit a portrait inside the oval with room around faces. For a wide
group photo, use the full image in a landscape mount. With no
photo, place the couple's typeset names inside the mirror.

THE INVITATION
Present family names and formal wording on an ivory theatre
programme. Use a burgundy spine, a fine brass rule and one
photographic peony at the lower edge. Give the guest name its
own ribbon that grows with the text. Omit missing fields cleanly.

THE DATE
Set the day large with the month and year alongside. Echo a
theatre ticket with a subtle perforated divider. Keep every date
and time dynamic. Use the existing event timezone and past-event
behavior. Keep countdown ticks silent for screen readers.

THE CEREMONY
Use a programme layout with times in a narrow column and event
names wrapping alongside. Stack entries on small screens when
needed. Use the actual schedule. Never invent ceremonies.

A FILM IN PHOTOGRAPHS
Give guests a private screening with an optional Play action
and a filmstrip for direct selection. Follow section 20.

THE VENUE
Show the actual venue, address, time and directions. Keep theatre
scenery separate from customer venue photography.

THE LAST PORTRAIT
Return to the warm stage with the couple's photograph or names,
a small oval monogram and a localized thank-you. Let the light
soften. Keep RSVP and gift actions reachable after the ending.

============================================================
06. CUSTOM ICONS, RSVP AND GIFTS
============================================================

Create a coordinated family of fine rounded SVG icons for music,
language, calendar, location, gallery, RSVP, gift, copy and close.
Use a small engraved record motif for music, a reply envelope
for RSVP and a tied parcel for gifts. Keep functional controls
recognizable with localized names and visible focus.

Style the action bar in black cherry with ivory labels. Respect
mobile safe areas and provide comfortable touch targets.

Make RSVP feel like signing the evening guest book. Use ivory
paper, burgundy selection states, clear labels, inline errors
and a small peony beside the confirmation. Preserve submission
logic and test the mobile keyboard.

Frame the gift QR with a fine brass line and one peony outside
the white quiet zone. Preserve exact QR content, sharp square
rendering, payment methods, bank information and copy feedback.
Verify scanning with safe local test data.

============================================================
07. KHMER AND ENGLISH
============================================================

Check the proposed Khmer title against project naming conventions.
Flag uncertainty for native-language review. Use the existing
fonts and event wording from lib/event-types.ts. Follow lang="km",
lang="en", lang-both and lang-sep conventions. Localize headings,
controls, dates, times and numerals in both event types.

Keep Khmer line height at least 1.6. Preserve stacked marks.
Avoid forced tracking and fixed-height name boxes. Test long
couple, parent and guest names. If initials cannot be extracted
without splitting Khmer character clusters, use a floral emblem.

============================================================
08. CHONGDAI INTEGRATION
============================================================

Follow modules/designs/types.ts. Keep design code under
modules/designs/velvet-romance/ and assets under
public/templates/velvet-romance/.

Implement index.ts, Layout.tsx, Thumb.tsx, Doors.tsx and the
design README. Use the manifest's doors, chrome and CoverCard
extension points where appropriate. Keep the manifest, Thumb
and Doors server-compatible. Isolate browser behavior in client
components. Use shared guest blocks and local design files only.

Update the necessary entries in lib/mock-data.ts,
modules/designs/registry.ts, modules/designs/layouts.tsx and
modules/designs/README.md. Match the current database model for
both event types. Keep mock rows and any new migration aligned.
Check migration names and existing IDs before adding rows.

Preserve data-preview-section markers for card, schedule,
gallery and venue. Verify editor scrolling and guest preview.
Keep design-ID checks out of shared components.

Design the thumbnail around one oval portrait, burgundy curtains
and one peony. Check sm, md and lg sizes in the picker and preview.
Keep fine detail subordinate to the silhouette at small sizes.

============================================================
09. PERFORMANCE AND REVIEW
============================================================

Prioritize the cover and first portrait. Defer later imagery,
reserve dimensions and handle failed images gracefully. Pause
offscreen motion and clean up timers. Keep content accessible
with motion disabled. Avoid continuous blur and scroll locking.

Follow AGENTS.md. Never run file-editing or deleting skills on
a dirty tree without approval. Use webapp-testing on local
previews with synthetic data only. After UI changes, use
unslop-anything in review mode only. Never use treat, impeccable,
fast-anything or shrink-anything for this task.

Test 320, 390, 430 and 768px plus desktop. Check both languages
and event types, missing data, long names, zero/one/many photos,
past events, slow loading, keyboard navigation, reduced motion,
RSVP validation and success, QR scanning and music controls.

Capture real 390px screenshots of the cover, half-open curtains,
portrait, invitation, schedule, gallery, venue, RSVP, gift and
closing. Include Khmer and English examples, an engagement view
and desktop evidence. Record the opening when available.

Inspect the captures for curtain seams, obscured faces, clipped
Khmer marks, illegible text and content beneath the action bar.
Fix issues and repeat affected checks.

Run npm run build and relevant lint, type and test commands.
For backend or security changes, including a database migration,
run safe-anything . --offline and report High findings.

============================================================
10. THE FIRST SCREEN AT 390PX
============================================================

Compose the cover as a theatre poster that already feels complete
while motion is paused. Give the upper third to the event heading
and names. Use the central curtain seam as the alignment axis.
Bring the date close to the names. Place the brooch near the
lower middle, followed by the personalized greeting and an
explicit localized invitation to open.

Keep the brooch and action label inside one button. Keep music
and language outside it. Leave room for mobile browser controls.
On short screens, shrink decorative space first. Permit vertical
scrolling for long names. Never shrink essential copy into
illegibility to force everything into one screen.

============================================================
11. THE VISUAL THREAD
============================================================

Carry one recognizable shape through the evening. The small
oval brooch on the curtains becomes the silhouette of the
portrait mirror. Repeat its fine engraved edge on the programme
and echo the same oval in the final monogram.

Move from oxblood velvet to ivory paper, through a dark photo
sequence, back to a bright venue and RSVP surface, then end on
a softly lit stage. Use that change of light to tell the story.
Keep all working ceremony information readable in a still frame.

============================================================
12. PHOTOGRAPHIC FLOWER KIT
============================================================

Prepare a full blossom, side-facing bloom, two buds, a short
leafy stem, one irregular cluster and two real petal shapes.
These can come from separate licensed photos or careful cutouts
from a single original shoot. Preserve the texture of dark red
petals. Use softer edge lighting to separate them from velvet.

For supporting artwork, use this image direction.

A deep carmine garden peony in three-quarter view, loose
irregular petals unfolding around a warm shadowed center,
two small green leaves, soft window light from upper left,
museum-quality botanical still life, natural fine detail,
isolated transparent background, no lettering or vase.

Keep generated supporting florals clearly documented. Use the
project-required photographic flower for the opening and petals.

============================================================
13. ADDITIONAL ART GENERATION BRIEFS
============================================================

SATIN TIE
A narrow wine-red satin ribbon crossing a velvet curtain seam,
one natural loop on each side, thin champagne piping, realistic
tension at the clasp, warm specular highlights, isolated alpha,
separate loose ends suitable for layering, no text.

PROGRAMME CORNER
A single pressed dark peony, two narrow leaves and a fine
antique brass corner fitting, arranged down the outside edge
of a theatre programme. Leave the entire interior clear.
Photographic paper craft, no typography, transparent background.

THEATRE TICKET
An unprinted ivory cotton admission ticket, subtle burgundy
edge, shallow semicircular side notches, believable fine paper
fibres, flat front view, no barcode, no serials, no typography.
Use as a material study. Build the dynamic ticket responsively.

CLOSING LIGHT
An empty intimate theatre after the performance, stage-level
camera looking toward distant amber balcony lights, two dark
velvet wings at the extreme sides, an oval pool of warm light
centered on the floor, clean upper middle, no figures or signs.

============================================================
14. ARTWORK PRODUCTION AND ACCEPTANCE
============================================================

Start with the most important three compositions together.
Compare the closed curtain, revealed portrait and first page of
the invitation at phone size. Match the direction of light and
the warmth of the metal before generating secondary details.

Keep separate assets for surfaces, ornaments and portraits.
Check transparency on ivory, black cherry and a contrasting
background. Remove halos, rough edges and transparent padding.
Check that the mirror opening is actually transparent and that
its ornamental crest has room inside the image bounds.

Keep large editable source material out of the public delivery
path unless the project has an established reason to ship it.

============================================================
15. THE CURTAIN IN MOTION
============================================================

Inspect the shared opening timings and how the shell decides
when to mount the invitation. Map the visual beats to that
lifecycle. Keep the real portrait ready behind the panels.
Use one animation clock for the seam, clasp and reveal.

Anchor the outside edges to the wings. Let the center edges
travel apart. Leave a thin gathered return of velvet at either
side of the first portrait if it improves the composition.
End the curtain layer's hit testing as soon as it is dismissed.

Check three intermediate frames. At one quarter, the clasp must
be clear of the seam. Halfway through, both panels should expose
the same portrait without a blank flash. At the end, the hero
should stay in place as the opening layer disappears.

============================================================
16. PORTRAIT AND FRAME COMPOSITION
============================================================

Use a single coordinate system for the mirror aperture, image
crop and brass rim. Keep a safe inner area away from engraved
edges. Use existing image positioning metadata if available.
Inspect portraits where faces sit near opposite edges.

If both faces cannot fit naturally, show the full image in a
softly lit mount and move the oval into a small monogram.
Never invent a couple or replace a missing customer photo with
unrelated people. Give the no-photo design its own intentional
typographic composition.

============================================================
17. FORMAL FAMILY INVITATION
============================================================

Lay the invitation out like the first spread of an evening
programme. Begin with the event heading. Place family names in
balanced columns where space permits and stack them naturally on
narrow screens. Follow with the invitation sentence, guest name,
couple and ceremony details using existing event conventions.

Use a single brass hairline to separate sections. Keep the
pressed peony in the margin. Avoid repeated decorative frames
around every name. Collapse empty parent or guest fields without
leaving dangling punctuation, connectors or blank columns.

============================================================
18. THE DATE AND COUNTDOWN
============================================================

Build a responsive ticket with a wide date area and a narrow
time area. Keep the perforation clear of all letters. On small
screens, turn the perforation horizontal and place time below
the date. Keep the date visible even if the countdown expires.

Use aligned numerals for the countdown. Allow three-digit day
counts and localized unit labels. Test one minute before the
start, at zero and after the event. Avoid hydration differences
and cancel timers when the component unmounts.

============================================================
19. THE CEREMONY PROGRAMME
============================================================

Group schedule entries only when the existing data supports it.
Keep each time associated with its event when titles wrap.
Choose a neutral engraved dot for unknown ceremonies. Use custom
illustrations for recognized events only when their meaning is
clear. Never guess the ceremony from a customer's name.

Include the complete provided schedule without requiring a
carousel. On phones, a guest should be able to scan times quickly
while standing outside the venue. Avoid decorative overlays
between the time and title.

============================================================
20. THE PHOTOGRAPHIC SEQUENCE
============================================================

Present a private screening in a fixed-aspect theatre aperture.
Begin on a still poster with a localized Play action. On request,
run a short sequence of dissolves in place. A numbered filmstrip
below the screen lets guests cut straight to any photograph.

Provide pause, previous, next and replay. Pause when offscreen,
when a sheet opens or when the guest opens a full image. Resume
only on request. End on the last frame. Keep music independent.
Use still cuts for reduced motion.

NATIVE SCROLLING AND GALLERY CHECKS

Use native browser scrolling throughout this invitation. No Lenis,
replacement smooth-scroll engine, pinned gallery, wheel capture
or scroll-driven photo changes. Vertical swipes must always move
the page outside a modal. Guests can pass the gallery immediately.

GuestShell currently calls useSmoothScroll by default. Reuse an
existing native mode if available. Otherwise add a backward-compatible
scroll.native flag to the design manifest and honor it in the hook
before creating the scroller. Keep hook calls unconditional. Clean
up when switching designs. Preserve existing behavior elsewhere,
including cover, sheet and dialog scroll containment. Keep shared
code free of design-ID checks. Setting lerp to zero is insufficient.

Keep the gallery preview marker. Hide empty content, simplify for
one photo and keep every supplied image reachable in source order.
Provide labeled controls, keyboard access, full-image viewing,
Escape, focus and scroll restoration, and reduced-motion states.
Test zero, one, two and many photos, long albums, failed images,
touch and wheel scrolling through the gallery to the venue, and
editor jumps. Verify no Lenis instance starts for this design.
Capture the resting gallery and its distinct interaction at 390px.

============================================================
21. VENUE AND ARRIVAL
============================================================

Open the venue section on a bright ivory surface so an arriving
guest can read the address in daylight. Put the real venue name
and time above the directions action. Use the existing map URL
and handler. Omit unavailable actions cleanly.

Use a small line illustration of a pin with a scalloped edge.
Keep the customer's venue photo separate from decorative theatre
scenery. Never imply the event takes place at the illustrated
theatre unless the invitation data says so.

============================================================
22. DEDICATED ICON FAMILY
============================================================

Use one optical grid for icons. Aim for readable, rounded strokes
at 20–24px inside comfortable touch targets. Check the smallest
rendered size. Keep the primary silhouette clear before adding
any engraving.

Draw a reply envelope for RSVP, a tied parcel for gifts, a
calendar leaf for date, a clock for time, a map pin for venue,
a pair of offset prints for photos and an engraved disc for
music. Provide distinct play, pause, close, back, next, copy,
success and error states. Use visible words where an icon could
be ambiguous. Hide purely decorative artwork from screen readers.

============================================================
23. MUSIC AND LANGUAGE CONTROLS
============================================================

Show a stationary engraved record with a small play or pause
indicator. Tie its visual state to actual playback, including
failed start attempts and interruptions. Keep the customer's
chosen track. Preserve the player's state across language
changes and sheet transitions.

Place KH and EN in a legible compact selector. Switching language
must keep the guest in the current scene. Check that text growth
does not overlap the record or restart the opening.

============================================================
24. THE GUEST BOOK
============================================================

Keep RSVP labels visible after typing. Use a clear selected
state for attendance, support existing guest counts and preserve
valid entries after a recoverable error. Prevent repeated
submission while a request is pending.

On success, reveal a small pressed peony beside the localized
confirmation. Show it only when the existing submission logic
reports success. Verify focus stays within the open sheet and
returns to the triggering control after dismissal.

============================================================
25. THE GIFT PRESENTATION
============================================================

Build the QR frame as three nested areas. Keep a clean white
field around the exact QR, a fine brass line beyond that field
and an outer area for the flower. Ensure the flower cannot cover
the code when bank names wrap or the viewport changes.

Check each supported payment tab, long account text, copy success
and copy failure. Verify using local fixtures. Do not initiate
payments. If scanning cannot be tested, report it explicitly.

============================================================
26. THE FINAL PORTRAIT
============================================================

Bring back the opening stage under softer amber light. Use the
last suitable customer photo or a typeset couple monogram above
the localized thank-you. Let the velvet edges drift slightly
inward, leaving the portrait visible. Respect reduced motion.

Keep the final message above the action bar and reachable after
keyboard dismissal. Never close the curtains over the guest's
remaining actions or automatically replay the entrance.

============================================================
27. FILE AND COMPONENT PLAN
============================================================

Use the existing design folder conventions. A possible small
structure is index.ts, Layout.tsx, Doors.tsx, Thumb.tsx, art.tsx,
a client motion component, scoped styles and README.md.
Split the gallery or controls only where ownership is clear.

Organize artwork beneath public/templates/velvet-romance/ into
curtains, flowers, frames, paper and stage assets as useful.
Ship only the assets actually used. Keep full-page animation
code out of the thumbnail import path. Avoid global CSS selectors
that affect other designs.

============================================================
28. RESPONSIVE AND LOW-MOTION VARIANTS
============================================================

Test a short 320px phone, a typical 390px phone, a 430px phone,
a tablet and desktop. Check landscape with the browser chrome
visible. Respect dynamic viewport height and bottom safe areas.
On desktop, let the theatre expand around a readable programme.

For reduced motion, show the same opening control, then reveal
the portrait immediately without zoom, particles or sliding.
If a large image fails, keep the text on a solid surface with
sufficient contrast. Keep meaningful content visible without
waiting for animation callbacks.

============================================================
29. THUMBNAIL AND EDITOR
============================================================

At small size, keep the brass oval, red velvet silhouette and
one clear portrait. Remove tiny body copy that becomes visual
noise. At larger sizes bring back the peony clasp and the names
where supported by the thumbnail API.

Compare the picker thumbnail to the actual first two scenes.
Test selection, preview reopening, guest name edits and jumping
to each supported preview section. Confirm changing templates
clears any Velvet Romance styles or effects.

============================================================
30. VISUAL EVIDENCE AND REFINEMENT
============================================================

Capture a short sequence at 390px using synthetic guest data.

01  Picker thumbnail and full cover
02  Guest name and brooch
03  Curtains halfway open
04  Fully revealed oval portrait
05  Khmer invitation with long names
06  English engagement invitation
07  Date ticket and countdown
08  Multi-line ceremony schedule
09  Gallery and fullscreen photo
10  Venue and directions
11  RSVP entry, error and confirmation
12  Gift QR and copy state
13  Last portrait and action bar

Add a desktop capture, a narrow-screen capture and a reduced
motion check. Use actual local browser output. Keep personal
data and credentials out of all evidence.

Review at normal phone size. Correct the most visible issue in
each scene, then recapture affected views. Compare the final
changes against the initial Git status. Report any pre-existing
failures separately when the evidence supports that distinction.

============================================================
31. FINAL DELIVERY
============================================================

Complete implementation and verification. Return the local preview
route, screenshot and recording paths, changed files, artwork
sources, migration status, actual test results and remaining
limitations. Distinguish implemented browser evidence from
concept art. Leave unrelated changes untouched.

Begin by checking for existing Velvet Romance work.
```
