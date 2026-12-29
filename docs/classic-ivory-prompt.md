# Classic Ivory — A Letter Bound in Maroon

**Improvement only.** Preserve the Basic wedding invitation and isolate the redesign from Rumduol. A maroon thread joins the letter to a folded photographic insert. Scroll down to unfold it and up to follow the same creases back.

**Copy the entire prompt below into Claude Code or Codex.**

```text
PROJECT: Chongdai
TASK: Improve the existing Classic Ivory invitation in place
TEMPLATE NAME: Classic Ivory
KHMER NAME: ភ្លុកបុរាណ
TEMPLATE ID: ivory
CURRENT SHARED LAYOUT: palm-scroll
PROPOSED DEDICATED LAYOUT: classic-ivory
PLAN: Basic
EVENT TYPE: Wedding
CREATIVE THEME: A Letter Bound in Maroon
SIGNATURE FLOWER: Ivory freesia
OPENING: The First Line
PORTRAIT: The Corner Mount
GALLERY: The Concertina
GUEST GUIDE: Good to Know
CLOSING: The Last Stitch

01. CREATIVE MISSION

Build and verify a wedding invitation that reads as one long
personal letter. A maroon thread passes through two small binding
holes, runs down the margin and holds a folded strip of wedding
photographs. At the foot of the letter the thread makes one last
stitch beside the couple's thanks.

Preserve the warmth of the existing palm-leaf design. Give the
family names, date and ceremony details the clearest place on the
page. Scene titles are production directions. Keep the guest's
view personal and free of invented copy.

02. MOTION PRIORITY — ONE LETTER IN BOTH DIRECTIONS

Scrolling down draws the thread along the margin and unfolds
the photographic insert. Scrolling up folds it back along the
same creases. Stop halfway and hold a beautiful still. Reverse
a few pixels and see the paper edge and shadow retrace their path.

After the Basic tap, every detail and photo must be reachable
through ordinary vertical scrolling. Keep text visible, allow
quick reading and avoid scroll trapping or forced pauses.

03. PRESERVE CLASSIC IVORY AND RUMDUOL

Classic Ivory and Rumduol share palm-scroll. Keep the existing
ivory template ID, Basic Wedding plan, URLs, theme values,
guest records and host settings. Create an isolated classic-ivory
design. Leave rumduol on palm-scroll with its existing engagement
wording, roller artwork, opening and thumbnail unchanged.

No duplicate template row, template-ID branches in shared UI,
pricing edits or changes to other invitations. Respect the actual
plan passed by the server. The current Basic plan allows three
photos and 150 replies. Keep premium doors, personal links, custom
music uploads and gift bookkeeping subject to existing rules.

04. INSPECT AND RECORD THE BASELINE

Read AGENTS.md, git status, the relevant installed guides under
node_modules/next/dist/docs/, modules/designs/README.md and types.ts.
Inspect palm-scroll/Layout.tsx, art.tsx, Thumb.tsx and index.ts.
Trace animate-unroll, GuestShell, DoorsOpenContext, the plain
cover, guest sheets, gallery helpers, registry and editor.

Capture before views of both Classic Ivory and Rumduol using
synthetic local data. Wait at least five seconds on the closed
cover before tapping to reproduce the missed paper reveal.
Keep unrelated edits intact. Do not commit, push, deploy or apply SQL.

05. REALISTIC ARTWORK REVIEW

Inspect PALM_PAPER, PALM_FIBRES, ScrollRoller, LeafHoles, LeafRule
and the shared Lotus mark. Decide what to keep, refine or replace
in the new design. Preserve simple vector lines where they stay
sharp. Use believable material textures for wood, paper and cord.

Check edges on ivory and dark maroon at 1x and 2x. Reject halos,
blurry cutouts, obvious texture seams and deep shadows that make
the letter look detached. Never regenerate or overwrite host photos.

06. SIGNATURE FLOWER — IVORY FREESIA

Source a verified, licensed photographic cutout of ivory freesia.
Check the design flower inventory before committing the choice.
Look for a gently arched stem with a few ivory blooms, visible
pale centers and unopened buds. Preserve fine stem junctions.

Use a small spray beside the upper binding, one cropped bud by
the date and a single flower near the final stitch. Give white
petals a faint natural shadow against ivory. Avoid flower borders
around every section. If suitable photography is unavailable,
keep a finished paper-and-thread fallback and report the gap.

07. ART BRIEF — THE PAPER AND ROLLERS

Prepare a warm ivory fibrous paper study under soft light from
the upper left. Fine irregular fibers run horizontally. Keep
the center nearly smooth for Khmer body text. Use a quiet edge
texture and a slight contact shadow beneath the paper lip.

Create slim turned wooden rollers with dark maroon end caps.
Separate the end pieces from the repeatable shaft so wide layouts
do not stretch the knobs. Keep all wording and controls live.
Treat the composition as a contemporary palm-leaf-inspired design.
Make no unsupported claims about historical or sacred manuscripts.

08. ART BRIEF — THE BINDING

A fine twisted maroon cotton thread enters two small holes and
casts a narrow shadow on the paper. Use a photographed fiber
sample or original textured stroke, a separate recess shadow and
a fine highlight. Align the visible thread to the hole centers.

For long pages draw the margin path in section-sized segments
with matching endpoints. Avoid one enormous bitmap. Keep the
thread away from text, portraits and interactive controls.

09. COLOR AND TYPOGRAPHY

Preserve the stored theme values
#F4ECDD  Ivory background
#2B2B2B  Charcoal ink
#7A1F2B  Maroon accent
#FFFFFF  Action foreground

Keep the paper slightly lighter than the surrounding ivory.
Use maroon for headings, thread and key actions. Test contrast
on actual textured surfaces. Let the host's theme continue to
work. Reserve decorative lettering for short headings and names.

10. FIRST VIEW AT 390 × 844

Show a quiet static cover with the binding detail, flower and
localized tap action. Preserve the Basic cover contract. After
opening, place the top roller, wedding heading, portrait and
names in a natural reading order. Avoid excessive empty margins.

At 320 px protect the text width first. Keep the action above
the safe area and let long names wrap. With no cover photograph,
bring the names and wedding date up beneath the heading.

11. OPENING — THE FIRST LINE

Fix the current timing issue locally. The mounted sheet's
animate-unroll can finish behind the cover. Inspect the shared
open state and gate a short post-tap paper reveal on the actual
cover dismissal. Never start a timer from initial page mount.

0.00–0.25  The upper paper edge clears the roller.
0.25–0.65  The first binding stitch and heading appear.
0.65–0.95  The portrait margin settles into its final position.

Animate only the upper decorative layers. Keep the article's
layout stable and usable from the first frame. Do not scale or
clip the full invitation. Complete immediately on early scroll,
reduced motion or a static editor preview. No premium door sequence.

12. PORTRAIT — THE CORNER MOUNT

Replace the fixed sepia-treated presentation locally with a
natural-color print held by two slim diagonal paper corners.
Use the current 4:3 shape only when it suits the photograph.
Preserve the focal point and accommodate portraits, landscapes
and groups without cutting through faces.

Keep any warm tint on the paper surround. With no image omit
the mount and its height. Keep the live couple names prominent
with or without photographs.

13. THE CONTINUOUS READING SURFACE

The original article stops at 360 px wide. Retain its intimate
proportions on phones. On tablets and desktops widen the physical
sheet while keeping the reading measure comfortable. Give wide
photographs room to extend into the inner margins.

Use one article between two rollers. Separate the invitation,
date, programme, gallery, venue and guide with leaf rules and
whitespace. Avoid repeated floating panels. Keep the binding
continuous when optional sections disappear.

14. LENIS AND SCROLL OWNERSHIP

Reuse GuestShell and useSmoothScroll. Leave scroll.native unset
or false. Start with the shared wheel defaults of lerp 0.085 and
wheelMultiplier 0.9. Retain native touch momentum and the shell's
existing pause while a sheet or cover is active.

Use one Lenis instance. Avoid wheel interception, forced snapping,
duplicate smoothing and nested scrolling inside the paper.
No guest should need to drag a roller to reach the next section.

15. REVERSIBLE MOTION ENGINEERING

Measure progress in the actual scrolling container. Drive each
crease angle, edge and shadow from one clamped value. Keep a faint
thread visible and move a small highlight along it in either
direction. Preserve fully readable sections on re-entry.

Recalculate after fonts, image sizing, language changes, resize
and rotation. Avoid per-frame React state or layout reads. Clean
up observers and listeners. Provide complete static content if
timeline support or animation initialization is unavailable.

16. RETURN TO TOP — THE THREAD SETTLES

After the final stitch has been reached, arm one brief glint
on the top binding. On returning to the top let it travel between
the two holes in about 500 ms. Rearm only after a full trip.
Disable the accent under reduced motion.

Never replay the cover, reset music, lose an RSVP or change
photo selection. Test Home and small movements near the top.

17. THE BILINGUAL LETTER

Reuse eventType, GuestGreeting where supplied, InviteText and
CoupleSides. Preserve host order, actual family names and custom
wording. Keep project lang="km", lang="en", lang-sep and lang-both
conventions. Use the project Khmer and English fonts.

Give Khmer body text at least 1.6 line height and generous space
around stacked marks. Never animate individual Khmer characters.
Check long names, incomplete optional fields, language switches
and 200% text. Let the paper grow with the letter.

18. DATE AND CALENDAR

Set the day between two short maroon leaf strokes. Keep EventDate,
the real event date and time, localized numerals, time zone,
calendar action and past-event behavior. Avoid repeating the
full date where the same line is already visible.

Use one small freesia bud in the margin. Never invent a time,
countdown, date or additional ceremony.

19. THE PROGRAMME

Preserve ScheduleList order, day groups, descriptions, locations
and links. Give each time a small stitch along the margin.
A light on the nearest stitch follows the guest both ways.
Keep all times legible without highlights.

Use stacked rows when a time and its description cannot fit.
Remove unused connector space for a single event and hide an
empty schedule without breaking editor navigation.

20. EXCLUSIVE GALLERY — THE CONCERTINA

Create one folded photo strip stitched into the letter. Each
print occupies a separate flat panel joined to the next by a
narrow ivory hinge. Scrolling down opens the pleats in alternating
directions. Scrolling up folds them along the same seams.

Keep the first print fully visible on arrival. The next print
emerges from underneath. The hinge belongs to the white space
between prints. Never put a crease across a face. Preserve the
guest's normal vertical reading direction.

21. FOLD GEOMETRY IN BOTH DIRECTIONS

Use a shared hinge line for neighboring panels. Keep each photo
flat on its mount. Put any small perspective movement on the
mount and most of the motion on the paper gutter.

0–20%    The next paper edge appears beneath the current print.
20–40%   The folded gutter opens and its shadow shortens.
40–85%   The next photograph rests level and unobstructed.
85–100%  The following seam becomes visible if another print exists.

Reverse at any point without a jump. Avoid mirrored back faces,
gaps at the join, opacity flashes or stretching images. Hold the
last photo level. Use ordinary page flow and no long pinned track.

22. PHOTO COUNTS AND FULL-SIZE VIEWER

Use galleryPhotos, photoAlt and stable IDs. Respect server order
and the existing cover behavior. Do not slice the list again.
Zero photos removes the insert. One photo gets a single corner
mount. Two get one fold. Three get two alternating folds.
Handle longer lists gracefully if a host upgrades.

Preserve full-resolution access, previous, next, close, Escape,
focus return and exact scroll restoration. A vertical drag must
never open a photo. Retain PhotoGrid as a simple fallback. Keep
decorative copies out of keyboard and screen reader navigation.

23. THE VENUE

Let the last fold return to flat paper above the venue heading.
Keep VenueDetails, actual address, map, directions, copy actions
and optional-field behavior. Use a small maroon pin with a leaf
cutout. Leave a touch margin beside the map for vertical scrolling.

Allow long Khmer addresses to wrap. Keep the venue readable
without a map and remove absent actions. Preserve the editor target.

24. GOOD TO KNOW — ព័ត៌មានគួរជ្រាប

Add one in-page guide after the venue and before the last stitch.
Use modules/designs/golden-lotus/Know.tsx as a behavioral reference.
Create a Classic Ivory treatment with two small ink illustrations,
an envelope for reply and a tied parcel for the optional gift.

Stack the entries on phones. Use two columns only where the real
copy fits. Keep a single entry at the natural reading width.
Preserve GuestShell's sticky controls. Open the existing sheets
using openGuestSheet from modules/guest/lib/open-sheet. No duplicate
forms, dialogs, gift ledger or payment flow.

25. YOUR REPLY — ការឆ្លើយតប

Read GuestPageContext.rsvpsOpen. When open, explain that guests
can accept or decline, enter the number attending and add a wish.
Prefer the project's approved localized strings.

Suggested copy
សូមប្រាប់យើងថាតើអ្នកអាចចូលរួមបានឬអត់។
Please let us know whether you can attend.
ឆ្លើយតបឥឡូវនេះ / Reply now

Call openGuestSheet("rsvp"). Preserve demo mode, party-size rules,
validation, retry and actual success handling. When closed, show
a localized notice and ask guests to tell the couple directly.
Omit the in-page reply button and never invent contact details.
Keep gift availability independent of reply status.

26. OPTIONAL WEDDING GIFT — ចំណងដៃ

Match GuestShell's Boolean(inv.giftQrUrl) condition. Without a QR
remove the entire gift entry, icon, button, separator and unused
space. The Basic gift-ledger restriction applies to host bookkeeping.
Keep the guest's configured QR behavior intact.

Suggested copy
ប្រសិនបើអ្នកចង់ផ្ញើចំណងដៃ អ្នកអាចស្កេន KHQR បាន។
If you would like to send a gift, you can scan the KHQR.
មើល KHQR / View KHQR

Call openGuestSheet("gift"). Keep the real QR still on white
with its full quiet zone. Preserve recipient details and save
and copy actions. Explain how to save the image and select it
in a banking app that supports photo scanning on the same phone.
Never treat opening or saving a QR as proof of a payment.

27. GUEST CONTROLS AND ACCESSIBILITY

Keep the language toggle, configured audio, mute state and
shared action bar. Use clear localized labels, visible focus
and touch targets at least 44 × 44 CSS pixels. Respect safe areas.
Do not attach sound effects to scrolling.

On sheet close restore focus to the invoking control and the
same reading position. Ensure the keyboard and bottom bar do
not cover the last action. Test both guide and sticky entry points.

28. CLOSING — THE LAST STITCH

The margin thread passes through two final holes just above the
lower roller. A short loop settles beside one freesia blossom.
Keep the localized thanks and actual couple names in quiet space.
Preserve MadeWith and existing footer actions.

Hold the complete ending at the bottom. On upward scroll let
the decorative loop retrace its path. Keep the lower roller
attached to the sheet and the text readable throughout.

29. REGISTRATION AND MIGRATION

Create modules/designs/classic-ivory/ with its own manifest,
Layout.tsx, Thumb.tsx, artwork and scoped motion. Register the
layout in TEMPLATE_LAYOUTS, registry.ts, layouts.tsx and the
design README. Set only the ivory mock row to classic-ivory.
Keep palm-scroll registered and rumduol unchanged.

Review 20261206110000_template_layout_palm_scroll.sql and the
20261228100000_template_layout_golden_lotus.sql precedent.
Prepare a new timestamped, repeatable migration changing only
public.templates.theme.layout for id ivory when the current layout
is palm-scroll or missing. Preserve every other theme field and
deliberate custom layout. Do not edit old migrations or apply SQL.

Document app-first rollout and a guarded rollback to the prior
layout. Record the original value before any future rollout.
Report what remains unverified without database execution.

30. EDITOR, THUMBNAILS AND ARTWORK CREDITS

Preserve data-preview-section markers card, schedule, gallery
and venue. Test direct preview jumps. Give the dedicated thumb
a maroon stitch, one ivory blossom and a recognizable top roller.
Check sm, md and lg on the picker, preview and editor.

Store optimized art under public/templates/classic-ivory/.
Document sources, creators, licenses, edits, generated components
and fallback assets in the new README. Update the shared flower
inventory once verified. Add required credits to photoCredits
in modules/legal/content.ts. Keep documentation for Rumduol accurate.

31. LOCAL TESTS

Follow AGENTS.md and its working-tree restrictions. Use webapp-testing
only on the local app with fictional data. After UI changes use
unslop-anything in review mode only. Do not run treat, impeccable,
fast-anything or shrink-anything. For the migration run
safe-anything . --offline and report High findings.

Run lint, relevant tests and the production build. Check both
languages, keyboard, reduced motion, one Lenis instance, zero
through three photos, editor jumps and the delayed tap test.
Compare Rumduol before and after in both languages.

Test all four combinations of replies open or closed and QR
present or absent. Verify accept, decline, retry, demo behavior,
one-phone saving with synthetic QR data and focus return.

32. RESPONSIVE REVIEW AND RECORDINGS

Inspect widths 320, 360, 390, 430, 768, 1024, 1440 and 1920 px,
plus 667 × 375 and 844 × 390 landscape. Preserve image dimensions
and defer later artwork. Measure image transfer, layout shifts
and dropped frames on the same phone profile before and after.

Record a 390 px Khmer and a 1920 px English walkthrough. Wait on
the cover, tap, pause mid-fold, reverse, flick forward, open and
close a photo, inspect the guide and return to the top twice.
Under reduced motion show the fully readable letter and flat
photo strip immediately. Inspect seam alignment, Khmer marks,
roll ends, focus and final actions. Fix and recapture. If recording
fails, provide ordered frames both ways and state the limitation.

33. FINAL DELIVERY

Report preview routes, changed files, artwork choices, credits,
before and after screenshots of Classic Ivory and Rumduol, films,
performance measurements, checks, High findings and limitations.
Include the unapplied migration path, release order and rollback.
Confirm ivory remains the template ID and rumduol stays on palm-scroll.
Compare the final diff with the starting working tree.

Begin by inspecting the existing shared design. Complete the
implementation, refinement and local verification within this scope.
```
