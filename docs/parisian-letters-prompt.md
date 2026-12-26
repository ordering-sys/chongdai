# Parisian Letters — A Cinematic French Stationery Wedding Invitation

For **Parisian Letters**, imagine finding a blue hydrangea tucked into a cream envelope. A claret wax seal lifts, the flap reveals a printed floral lining, and the couple’s first postcard slides into view.

**Copy the entire prompt below into Claude Code or Codex.**

```text
PROJECT: Chongdai
TEMPLATE NAME: Parisian Letters
SUGGESTED KHMER NAME: សំបុត្រពីប៉ារីស
DESIGN ID: parisian-letters
PLAN: Premium
EVENT TYPES: Wedding and Engagement
SIGNATURE FLOWER: Powder-blue hydrangea
SIGNATURE OPENING: The Letter Arrives
SIGNATURE FRAME: Vintage French postcard
SIGNATURE GALLERY: The Postcard Album
SIGNATURE CLOSING: The Final Signature

============================================================
01. CREATIVE MISSION
============================================================

Build and verify Parisian Letters for Chongdai. Give the guest
the pleasure of opening a handwritten letter, finding a couple's
photograph inside and unfolding the invitation beneath it.

Design the entire experience around one physical detail. A faded
blue line on the envelope lining becomes the border of the first
postcard, the rule beside the ceremony times and the underline
beneath the final signature. Let the guest recognize it without
explaining it in the interface.

Work through artwork, implementation, registration, testing and
refinement. Make routine creative decisions independently.

============================================================
02. CHECK THE PROJECT FIRST
============================================================

Read AGENTS.md, modules/designs/README.md, modules/designs/types.ts
and the relevant installed guides in node_modules/next/dist/docs/
before coding. Check git status, worktrees, local history, assets,
registrations and migrations.

The planning note marks Parisian Letters done. Verify what exists.
Preserve existing IDs and complete partial work. Create the design
once if absent. Protect unrelated changes in shared files. Leave
other templates and worktrees untouched. Keep modifications to
the picker, editor and guest shell limited to required integration.
Do not commit, push, deploy or apply remote migrations.

============================================================
03. ART DIRECTION
============================================================

Set the opening beside a tall apartment window in Paris after a
spring shower. Cool daylight falls from the upper left onto a
writing desk. The flowers are slightly out of focus at the edge.
Paper, a handwritten name and a wax seal occupy the foreground.

Use the textures of French correspondence, fine bookbinding,
vintage photographic prints and blue transferware. Keep the
paper clean enough for formal Khmer text. Express the Parisian
setting through small details like a zinc roofline on the stamp
and curved balcony shadows. Preserve the customer's actual venue.

============================================================
04. COLOR AND MATERIALS
============================================================

Porcelain paper       #FBF8F1
Cotton envelope       #EFE9DC
Hydrangea blue        #9BB3CC
French blue           #426587
Fountain pen ink      #20364C
Dusty rose            #C79091
Claret sealing wax    #86394A
Antique brass         #AC895D

Use fountain pen ink on ivory for reading. Reserve claret for the
seal and selected details. Give the primary action a dark blue
surface and white label. Keep brass on the nib, clasp or a fine
rule. Verify contrast over the actual textures and photography.

============================================================
05. FIRST SCREEN AT 390PX
============================================================

Compose a portrait still life. In the top quarter, reserve clean
paper for the event heading, couple's names and date. Place the
envelope seam near the middle. Let the seal meet the tip of the
flap. Give the lower half to a generous handwritten address area
with the guest name and a localized opening instruction.

Use one clear opening action. Keep the music and language controls
separate. On short screens reduce flowers and desk margins first.
Allow the greeting to wrap and the cover to scroll when necessary.
An anonymous preview should still look intentional.

============================================================
06. SIGNATURE FLOWER
============================================================

Check the current flower inventory. Use a dedicated real photo
cutout of powder-blue bigleaf hydrangea for the opening and falling
florets. Confirm the source allows the intended use. Preserve the
delicate four-lobed silhouette and pale centers of the florets.

Prepare a full flower head, a side cluster, a leaf and two loose
florets. Keep them at different scales. Place the main cluster
off the upper left edge. Let one loose floret sit on the postcard.
Keep the guest name and faces clear.

============================================================
07. IMAGE BRIEFS FOR THE SETTING
============================================================

Create separate original layers using available image tools or
licensed material. Use the following art directions.

THE WRITING DESK
Vertical 9:16 overhead editorial still life, pale limestone desk,
soft Paris apartment window light from upper left, faint curved
balcony shadow at the outside edge, subtle rain reflections,
quiet center with room for stationery, no paper, hands or text.

THE WINDOW
Vertical fine-art photograph of Paris zinc rooftops beyond an
open apartment window after spring rain, pale blue sky, delicate
iron balcony detail, soft distance, calm light, no people,
landmark logos, readable signs or typography.

THE CLOSING DESK
Return to the same desk and camera angle in late afternoon.
Longer soft shadows, honey-colored light touching the edge of
a porcelain saucer, clear central area for a letter, no text.

============================================================
08. IMAGE BRIEFS FOR THE ENVELOPE
============================================================

COTTON PAPER
Warm white uncoated laid paper, fine parallel fibres, subtle
natural grain, even lighting, seamless texture study, no folds,
no marks, no baked shadows or typography.

THE LINING
A repeating two-color pattern of miniature hydrangea sprigs
printed in faded French blue ink on pale cotton paper. Fine
botanical engraving, generous spacing, no text or signatures.

THE WAX SEAL
Macro studio photograph of an irregular claret wax seal bearing
a single embossed hydrangea blossom. Satin highlights along the
raised edge, natural pressure marks, light from upper left,
isolated transparent background, no letters or official insignia.

Match flap and pocket geometry in code. Keep the lining, paper
texture, seal and contact shadows independently controllable.

============================================================
09. IMAGE BRIEFS FOR POSTCARDS AND ORNAMENTS
============================================================

PHOTO MOUNT
Vintage ivory photographic print border, subtle scalloped edges,
narrow side margins and a deeper bottom margin, transparent
center, straight overhead perspective, no image or text.

COLLECTOR'S STAMP
Original decorative vignette of Paris rooftops and a hydrangea
sprig in two shades of blue, fine engraved linework, perforated
cream edge, transparent exterior. Omit postage values, official
marks, national insignia, addresses and imitation handwriting.

FOUNTAIN PEN
Dark midnight-blue lacquer fountain pen with a small brushed
brass nib, realistic reflection, clean alpha, overhead view,
no branding. Use beside the final signature if space permits.

============================================================
10. ARTWORK ACCEPTANCE AND CREDITS
============================================================

Inspect each cutout on dark blue and ivory. Check petal edges,
transparent openings, light direction and paper grain at phone
size. Remove unused transparent padding. Keep all names, dates
and customer photographs dynamic. Optimize assets for delivery.

Record source URLs, creators, licences, required attribution and
generation methods in the design README. For photos requiring
credit, follow the project's photoCredits convention in
modules/legal/content.ts. Report missing permissions or artwork
honestly. Never present generated flowers as sourced photographs.

============================================================
11. THE OPENING SEQUENCE
============================================================

Call the opening The Letter Arrives. Use a single guest action.

0.00–0.25s  A narrow highlight passes over the wax relief.
0.25–0.55s  The seal lifts with the flap as its shadow separates.
0.55–1.10s  The flap rotates around the upper fold. Its printed
            blue lining becomes visible on the reverse.
1.10–1.85s  A postcard slides upward from behind the front pocket.
            One loose hydrangea floret slips off the paper.
1.85–2.50s  The envelope descends. The portrait settles into the
            first gallery frame and the couple's names appear.

Keep the opening skippable. Reduced motion should reveal the
portrait directly. Never delay access while waiting for artwork.

============================================================
12. BUILD A BELIEVABLE PAPER MECHANISM
============================================================

Inspect the shared Premium opening lifecycle first. Use the
manifest's doors.Content or Overlay and opening timings as
appropriate. Keep the ordinary sliding panels visually quiet.
Check pointer events and avoid nested interactive controls.

Use one coordinate system for the envelope back, insert, pocket,
flap, reverse lining and seal. Clip the card only while it is
behind the front pocket. Hide reverse faces correctly. Move the
flap behind the insert after it crosses its fold. Keep the seal
attached to the paper. Avoid stretching a flat envelope image.

Match the last animated postcard to the real hero dimensions.
Check at quarter, half and full progress for mirrored text,
clipping, duplicate portraits and flashes of blank background.

============================================================
13. THE FIRST POSTCARD
============================================================

Give the customer's photograph the largest uninterrupted area.
Use a scalloped ivory print with a blue hairline and a small
handwritten-style date in the lower margin. Keep names as real
type outside the photograph. The frame settles level for reading.

For wide groups, preserve the full width and reduce the decorative
margin. For missing photographs, use the rooftop engraving and
typeset names. Never invent replacement customers or a love story.

============================================================
14. THE FORMAL LETTER
============================================================

Unfold a sheet of ivory correspondence paper. Begin with family
information and formal invitation wording. Give the guest name
its own line with optional fine blue rules. Place the couple and
ceremony details according to existing event conventions.

A faint horizontal crease can divide the letter where there is
enough space. Keep it away from glyphs. Avoid fixed-height text
areas. Stack long family names naturally. Remove empty labels,
connectors and blank columns when optional fields are absent.

============================================================
15. THE DATE AND COUNTDOWN
============================================================

Use a round illustrated postmark beside a large date. Draw the
outer rings and place the localized date as ordinary live text.
Keep long months outside the circle when space is limited. Use
the real event date only. Never invent a mailing date.

Place the countdown on a slim strip of ruled paper. Allow long
day counts and localized unit labels. Use the established event
timezone. Verify immediately before, at and after the start.
Keep per-second updates silent for assistive technology.

============================================================
16. THE CEREMONY ITINERARY
============================================================

Set times down the left margin of a correspondence sheet with
a thin French-blue vertical rule. Place each ceremony title to
the right. On small screens stack time above title as needed.

Use the actual schedule in its intended order. Choose understated
line illustrations for known events and a small ink dot for
unrecognized entries. Let long schedules scroll naturally.
Never invent ceremonies, locations or family relationships.

============================================================
17. THE POSTCARD ALBUM
============================================================

Arrange postcards in a shallow stack on the writing desk. Let
the guest flick the top print sideways or use visible controls
to move through the stack. A separate Flip button reveals its
reverse with a decorative stamp, image number and any existing
caption. Never fabricate a caption or private correspondence.

Keep the front and reverse as separate faces with readable text.
Reset to the front on card change. Show a counter and a direct
index for long albums. Restrict gestures to horizontal intent.
Use instant front and reverse swaps for reduced motion.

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
18. THE ADDRESS SIDE
============================================================

Borrow the reverse of a postcard for the venue. Place the actual
address and event time on clean paper with an illustrated stamp
in the opposite corner. Move the stamp above the address when
text wraps. Make directions easy to reach with one hand.

Use the supplied venue image and existing map handler. Omit
missing actions gracefully. Never substitute a Paris address,
decorative map or generated venue for real customer information.

============================================================
19. REPLY BY LETTER
============================================================

Style the RSVP sheet as a matching reply card. Use an open
envelope icon, visible labels, dark blue attendance selection
and a clear submit action. Support guest count when available.

Keep entered values after a recoverable error. Prevent repeated
submissions while pending. After confirmed success, apply a
small ink impression beside the localized thank-you. Keep the
state clear without motion. Verify keyboard visibility, focus
containment and return focus after dismissal.

============================================================
20. THE GIFT ENCLOSURE
============================================================

Frame the existing payment QR as a small ivory enclosure. Keep
the exact QR square and sharp, surrounded by its complete white
quiet zone. Add a thin blue rule outside the clear area and a
single floret at the outer corner. Never place a cancellation
mark or texture across the QR.

Keep all existing bank details and payment methods. Test copy
success and failure, long account text and payment tab changes.
Verify scanning with safe local fixtures. Never initiate payment.

============================================================
21. THE FINAL SIGNATURE
============================================================

Return to the desk in afternoon light. Place a short localized
thank-you above the couple's names. Draw the same blue underline
from the envelope lining beneath the names. Place the pen just
outside the writing area. Keep names readable during the reveal.

Respect real customer names. Avoid invented signatures, vows or
personal anecdotes. Keep the last line above the action bar.
Let guests return to the photos without replaying the opening.

============================================================
22. FRAMES AND ICONS
============================================================

Give each frame a specific job. Use an envelope for the greeting,
a scalloped print for the portrait, a folded sheet for formal
wording, a postmark for the date and the back of a postcard for
directions. Keep the payment enclosure plain and high contrast.

Draw a family of rounded SVG icons on a common grid for envelope,
calendar, clock, pin, music, gallery, gift, copy, success, error,
back, next and close. Check silhouettes at 20–24px. Keep touch
areas generous and supply accessible localized labels. Reserve
photographic imagery for stationery and botanical details.

============================================================
23. MUSIC, LANGUAGE AND GUEST CONTROLS
============================================================

Use a small blue enamel music button with a fine brass edge and
a clearly differentiated play or pause symbol. Reflect actual
playback, including blocked starts. Preserve the customer's track.
Start music only through permitted interaction.

Use a compact KH/EN control and a deep blue bottom action bar
with ivory RSVP and gift labels. Account for safe areas. Switching
languages must preserve the scene, music state and scroll position
as closely as possible. Never restart the envelope animation.

============================================================
24. KHMER AND ENGLISH TYPESETTING
============================================================

Verify the proposed Khmer title. Flag any remaining uncertainty
for native review. Follow lib/event-types.ts and existing date
formatters. Render both language variants with lang="km" and
lang="en". Follow lang-both and lang-sep conventions. Include
localized headings, dates, numerals, times and functional labels.

Keep Khmer line height at least 1.6. Preserve stacked marks and
avoid forced tracking. Test long Khmer names and mixed scripts.
Use a readable editorial serif for English and project Khmer
fonts. Reserve script lettering for short legible accents. Avoid
splitting Khmer clusters when making initials. A flower emblem
is a safe fallback.

============================================================
25. PROJECT ARCHITECTURE
============================================================

Place code under modules/designs/parisian-letters/ and artwork
under public/templates/parisian-letters/. Follow the current
manifest, Layout, Thumb, Doors and README conventions. Separate
client animation from server-readable files. Use local scoped
styles and shared guest blocks. Keep other designs independent.

Use manifest hooks for doors, CoverCard, chrome.Bar and
GiftQrFrame as appropriate. Avoid design-ID branches in shared
files. Preserve GuestShell state, music, forms and sheet behavior.
Keep the full animation out of the thumbnail import path.

============================================================
26. TEMPLATE REGISTRATION
============================================================

Update TEMPLATE_LAYOUTS and matching template data in
lib/mock-data.ts, modules/designs/registry.ts, layouts.tsx and
the table in modules/designs/README.md. Follow the existing model
for Wedding and Engagement. Check duplicate identifiers and
migration timestamps. Add a new migration only where needed.
Ensure mock and database values agree.

Suggested theme values
bg       #FBF8F1
fg       #20364C
accent   #426587
ctaFg    #FFFFFF
layout   parisian-letters

Keep data-preview-section markers for card, schedule, gallery
and venue. Verify editor jumps, preview reopening and switching
between designs without leftover styles or animation.

============================================================
27. THE PICKER THUMBNAIL
============================================================

At small size show an ivory envelope, claret seal, hydrangea
cluster and the upper edge of a couple's postcard. Preserve the
recognizable silhouette without miniature paragraphs. At medium
and large sizes add the blue lining and clear couple names where
the existing API supports them.

Review the thumbnail in the picker, landing page, preview dialog
and editor. Match the actual cover. Keep static covers still
where the project reserves animation for Premium guest opening.

============================================================
28. RESPONSIVENESS AND PERFORMANCE
============================================================

Test at 320, 360, 390, 430, 768px and desktop. Check short phones,
landscape, safe areas, larger text and mobile keyboards. Allow
the desk to expand around a readable central letter on desktop.

Prioritize the seal, envelope and first portrait. Defer the album
and closing art. Reserve dimensions, pause offscreen effects,
clean up timers and respect reduced motion. Keep paper and ink
readable on image failure. Avoid forced scroll locking, constant
floating objects, expensive blur and unnecessary dependencies.

============================================================
29. PROJECT REVIEW AND TESTING
============================================================

Follow AGENTS.md. Never run file-editing or deleting skills on a
dirty tree without approval. Use webapp-testing only on a local
app with synthetic data. After UI changes use unslop-anything
in review mode only. Never use treat, impeccable, fast-anything
or shrink-anything for this task.

Run npm run build and relevant lint, type and project tests.
For backend or security changes including a database migration,
run safe-anything . --offline and report High findings.

Test both event types and languages, long names, missing fields,
zero/one/many photos, slow loading, failed photos, past events,
keyboard navigation, music, RSVP errors and success, gift QR and
preview markers. Inspect console and hydration errors.

============================================================
30. SCREENSHOTS AND REFINEMENT
============================================================

Capture actual local browser evidence at 390px.

01  Picker thumbnail and closed envelope
02  Personalized guest greeting and wax seal
03  Flap halfway open with blue lining visible
04  Postcard emerging from the pocket
05  Settled couple portrait
06  Formal Khmer invitation with long names
07  English engagement invitation
08  Postmark date and countdown
09  Multi-line ceremony itinerary
10  Postcard album and fullscreen viewer
11  Address and directions
12  RSVP form, error and confirmation
13  Gift QR and copy feedback
14  Final signature and action bar

Add narrow-screen, desktop and reduced-motion checks. Record
the opening when available. Inspect for mirrored text, envelope
seams, covered faces, clipped Khmer marks and hidden controls.
Fix issues and recapture affected views. Keep real customer data
out of evidence. Never substitute concept art for browser output.

============================================================
31. FINAL DELIVERY
============================================================

Return the working local preview route, changed files, artwork
inventory and credits, migration status, screenshots, recording
when available, build and test results, High findings where
applicable and remaining limitations.

Review the final diff against the initial Git status. Preserve
unrelated work. Clearly identify anything unverified. Complete
implementation and refinement within the authorized scope.

Begin by checking whether Parisian Letters already exists.
```
