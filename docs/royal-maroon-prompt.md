# Royal Maroon — The Royal Portrait Collection

**Improvement only.** Keep the double kbach border and the single ivory invitation. A pair of lacquer doors opens onto a gilded arch. Scroll down to turn the portraits on brass pivots, then scroll up to retrace the turn.

**Copy the entire prompt below into Claude Code or Codex.**

```text
PROJECT: Chongdai
TASK: Upgrade the existing Royal Maroon invitation in place
TEMPLATE NAME: Royal Maroon
KHMER NAME: ក្រហមរាជ
TEMPLATE ID: royal
DESIGN ID: royal-frame
PLAN: Premium
EVENT TYPE: Wedding
CREATIVE THEME: The Royal Portrait Collection
SIGNATURE FLOWER: Burgundy cymbidium orchid
OPENING: The Lacquer Doors
PORTRAIT: The Gilded Alcove
GALLERY: The Turning Portraits
CLOSING: The Joined Corners

01. CREATIVE MISSION

Implement and verify a complete upgrade to Royal Maroon. Picture
a deep maroon lacquer cabinet with a fine gold line crossing its
doors. It opens to the couple's portrait and one long ivory
invitation. Further down, photographs turn on small brass pivots
inside the same frame.

Keep the symmetrical composition, double kbach border and quiet
reading rhythm. Use scene titles only as internal direction.
Guests should see the couple's own words.

02. PRIORITY — A FILM THAT PLAYS BOTH WAYS

Scrolling down turns each portrait toward the guest. Scrolling up
turns it back. Pause halfway and hold a deliberate composition.
Reverse a few pixels and see the brass rim, photograph and shadow
return along precisely the same path.

A guest must be able to see the entire invitation by scrolling
after opening. No autoplay gallery, scroll trapping or mandatory
horizontal swipe. Let every section look finished on the way up.

03. PRESERVE THE EXISTING TEMPLATE

Keep royal, royal-frame, Premium, Wedding, the current URLs, saved
theme values, host settings, guest data and invitation records.
Royal Maroon already has its own registered layout. No new row,
design ID, database migration or event type is needed.

Scope changes to Royal Frame, its assets and documentation.
Keep shared components compatible. Do not commit, push, deploy
or use production accounts. Preserve unrelated working-tree edits.

04. INSPECT BEFORE CODING

Read AGENTS.md, git status and the relevant installed guides in
node_modules/next/dist/docs/. Inspect modules/designs/README.md,
types.ts and modules/designs/royal-frame/ including Layout.tsx,
Doors.tsx, art.tsx, Thumb.tsx and index.ts.

Trace RoyalFrame, RoyalRule, GuestStagger, GuestReveal, GuestShell,
the doors lifecycle, PhotoGrid, viewer behavior and editor preview.
Capture phone and desktop baselines with synthetic data. Include
an invitation with long Khmer names and one without a cover photo.

05. REALISTIC ARTWORK AUDIT

The existing design uses a ruled door panel, a Lotus mark, a
rounded photo arch, KbachCorners and diamond dividers. Inspect
their appearance in context before deciding what to refine.

Keep crisp linework for rules and functional icons. Give physical
objects real surface detail using licensed photographs or original
material renders. Inspect all cutouts on maroon and ivory at 2x.
Document keep, refine or replace decisions. Never regenerate,
retouch or overwrite the host's original photographs.

06. THE BURGUNDY CYMBIDIUM

Use a verified, licensed photographic cutout of a burgundy
cymbidium orchid with a pale patterned lip and a curved stem.
Check the flower inventory again before production. Reserve this
variety for Royal Maroon and keep it distinct from Orchid Mist's
white moth orchid.

Source an open bloom, a bud and a short spray in compatible light.
Keep petal edges, stem connections and natural color variation.
Use one spray low on the doors, a smaller bloom at the arch and
a final bud beside the thanks. Keep flowers off faces and text.
If suitable photography is unavailable, document the gap and
use a finished ornament-only fallback.

07. ART BRIEF — LACQUER AND INLAY

Create original matching door leaves viewed straight on. Deep
oxblood lacquer over timber, subtle grain below polished varnish,
thin warm gold inlay, softened bevels, a small central pair of
brass fittings, soft light from the upper left, quiet center for
live text, no writing, logos, monograms or baked-in photographs.

Design the pair as one aligned composition before splitting at
the seam. Separate lacquer, gold trim, hardware, flower and shadow.
Prepare tall and wide layouts without stretching carved details.

08. ART BRIEF — THE PORTRAIT MOUNT

Create a slender double-sided brass photograph frame with ivory
matting, a visible narrow edge and aligned pins at top and bottom.
Use restrained polish, dark inner bevels and a small highlight
near the upper pin. Keep the print area completely unobstructed.

Prepare the front rim, back rim, side edge, pivot caps and cast
shadow separately. Use actual 3D transforms for the physical turn.
The photograph itself stays flat on its mount.

09. PALETTE AND LIGHT

Preserve the stored theme
#7A1F2B  Maroon lacquer
#FBF6EE  Warm ivory
#C9A24B  Gold inlay
#2B2B2B  Dark ink and action text

Use deeper maroon recesses and pale glints sparingly. Keep the
reading panel warm and matte. Use dark ink on ivory for small
copy. Verify real contrast in headings, actions and disabled
states. Keep theme customizations working.

10. FIRST SCREEN AT 390 × 844

Place the guest greeting and wedding heading above the central
fittings. Leave open maroon behind the names. Keep the seam away
from thin letters by setting personalized copy on a quiet plaque.
Place the opening action above the safe area with a clear label.

At 320 px reduce ornamental spacing before shrinking text. Let
long names wrap and the cover grow. Check no guest name, 200%
text, short landscape phones and a desktop preview.

11. THE LACQUER DOORS

Extend royalFrameDoors through the current DoorsSpec contract.
Keep the shared guest gesture, focus behavior and audio rules.
Fit the following sequence to the real shell lifecycle.

0.00–0.35  A highlight crosses the two aligned brass fittings.
0.35–0.75  The fittings separate. A narrow ivory seam appears.
0.75–1.85  Each door turns around its outside hinge.
1.85–2.25  Edge shadows clear the portrait and the arch settles.

Match the last opening frame to the first page frame. Handle
skip, repeat taps, slow assets and keyboard activation. For
reduced motion show the settled page immediately. Never replay
the doors on upward scroll.

12. PORTRAIT — THE GILDED ALCOVE

Upgrade the existing fixed 200 × 260 cover to a responsive arch.
Keep its recognizable curved top and two slim gold outlines.
Place a shallow lacquer recess behind the mat and a small orchid
at one lower corner. Leave the face area clear.

Respect the cover focal point, group portraits and wide photos.
Use a wider inset mat where needed. Without a photo center the
couple's live names and date inside the arch. Keep all essential
text readable before the first scroll.

13. THE DOUBLE BORDER BECOMES THE LETTER

Keep RoyalFrame as the outer perimeter of the full invitation.
As the portrait leaves, let the lower line of its arch align
with the top edge of the ivory letter. Carry the other line
down the page as a continuous reading margin.

Retain the single panel for the invitation, programme, gallery
and venue. Use RoyalRule between them. Give the gallery a short
maroon recess within the panel. Avoid a pile of separate cards.
Test joins with missing photos, schedule and venue details.

14. LENIS AND SCROLL OWNERSHIP

Reuse GuestShell and useSmoothScroll. Leave scroll.native unset
or false. Start with the shared wheel defaults of lerp 0.085 and
wheelMultiplier 0.9. Preserve native touch momentum and the
shell's existing pauses behind doors and sheets.

Use one Lenis instance. Keep the layout root free of accidental
scroll containers. Avoid extra wheel handlers, forced snapping,
duplicate smoothing and separate clocks for related layers.

15. REVERSIBLE MOTION ENGINEERING

Check shared reveal components for once-only behavior. Keep
intentional opening effects once. Drive the arch, border, pivot,
reflection and shadow from normalized progress in the actual
scroll container. Gate local accents on the doors-open state.

Use the same position mapping on descent and return. Avoid
spring lag on the rotating frame. Refresh geometry after image
decoding, font loads, rotation, resize and language changes.
Keep per-frame work out of React state and clean up observers.

16. RETURN TO TOP — THE GOLD THREAD

After a guest reaches the closing, arm one short reflection.
On return to the top, two highlights meet above the portrait
and fade into the gold rim over about 650 ms. Rearm only after
another full trip. Skip this accent for reduced motion.

Test Home and small back-and-forth movements near the top.
Preserve audio, viewer selection, reply fields and guest focus.

17. THE KHMER AND ENGLISH LETTER

Reuse GuestGreeting, InviteText, CoupleSides and the project's
wedding wording. Preserve actual host order, family names and
custom copy. Keep lang="km", lang="en", lang-sep and lang-both
conventions. Use project fonts and Khmer line height of at least
1.6 with enough room for stacked marks.

Give the greeting and names distinct ranks. Let long copy flow.
Never split Khmer text into animated characters. Check language
switches with long names and missing translations.

18. DATE AND CALENDAR

Keep EventDate, the localized cover date, project numerals,
calendar action and event time zone. Set the day between the
small diamonds from RoyalRule. Place month and year on lines
that can wrap. Avoid introducing duplicate countdowns or
inventing missing times. Keep the full date readable at rest.

19. THE PROGRAMME

Preserve ScheduleList behavior, day groups, times, descriptions,
links and order. Add a slim gold margin with a small diamond
beside each time. Let the nearest diamond catch the light as the
guest reads in either direction. Keep inactive times legible.

Stack entries on narrow phones. Hide empty schedule space.
A single event should not leave a long unused connector.

20. EXCLUSIVE GALLERY — THE TURNING PORTRAITS

Replace the standard PhotoGrid only in the enhanced Royal Maroon
guest experience. Set two neighboring portrait mounts inside a
shallow maroon cabinet. A still print sits behind the rotating
mount so the frame never reveals an empty recess.

The main mount turns about a vertical brass spindle. A new
photograph appears on its reverse. Keep the surrounding cabinet
and gold pivot caps stationary. The feeling should be a real
two-sided object turning inside a fixed frame.

21. ONE TURN IN BOTH DIRECTIONS

For a transition from photo A to photo B, show A on the front
and B on the back and stationary backing plane. Use identical
crops for both instances of B so they meet at the settled pose.

0–25%    Hold A straight on. A highlight reaches the top pin.
25–50%   Turn from 0 to 90 degrees. B appears behind the rim.
50–75%   Continue to 180 degrees. B settles facing the guest.
75–100%  Hold B still. The shadow returns to the narrow recess.

Pre-rotate the back face 180 degrees and hide reverse faces.
Prevent mirrored photos, flashing edges and a blank midpoint.
Keep captions outside the rotating surface. At segment boundaries
reuse visually identical settled poses. Reverse continuously from
any angle. Give the final photograph a full reading interval.

22. GALLERY ACCESS AND PHOTO COUNTS

Reuse galleryPhotos, photoAlt, stable IDs and host captions.
Expose each real item once to assistive technology. Decorative
backing copies must stay aria-hidden and unfocusable. At any
position the viewer action must correspond to the visible print.
At the exact edge-on pose choose the unobstructed backing photo.

Support tap, Enter, previous, next, Escape, close, focus return
and exact page restoration. A vertical drag should scroll.
Zero photos removes the gallery. One gets a still frame. Test
two, odd and large sets. Keep PhotoGrid as the simple fallback.

23. PHOTO COMPOSITION ON EVERY SCREEN

On phones give the photograph almost the full ivory panel width.
Leave room for pivot caps, captions and guest controls. On wide
screens extend the lacquer surround and give landscape photos
a wide mat. Keep the central portrait large enough to read faces.

Release sticky travel if usable height is too short. Use a
compact collection for long sets with an accessible route to
every image. Load only nearby prints. Fall back to a stable
grid for reduced motion, nested editor previews or missing 3D
support. Avoid hydration jumps.

24. THE VENUE

The horizontal line below the final mount becomes the rule above
the venue. Keep VenueDetails, the actual address, maps, directions
and copy actions. Use a restrained maroon pin with a gold center.
Allow long Khmer addresses to wrap. Preserve a margin beside maps
for vertical touch scrolling. Hide unavailable actions.

25. GOOD TO KNOW — YOUR REPLY

After VenueDetails and before the closing, add an in-page guide
headed “ព័ត៌មានគួរជ្រាប” / “Good to Know”. Use the behavior in
modules/designs/golden-lotus/Know.tsx as a reference. Keep this
implementation local to royal-frame. The existing GuestShell
already supplies the sticky bar, RsvpSheet and optional GiftSheet.
Keep those working. Reuse them from the guide without adding
another form, payment flow or duplicate dialog.

Set two entries within the same ivory panel, separated by
RoyalRule. Stack them on phones. On wide screens use balanced
columns if both fit. Center the reply when it stands alone.
Pair a maroon envelope icon with the reply and a brass-edged
gift box with the gift. Let light trace the divider both ways.
Keep all copy and actions immediately readable without animation.

Use GuestPageContext.rsvpsOpen and the shared localized wording.
When open, explain that guests can accept or decline, enter the
number attending and leave a wish. Copy any limits from the
current form rules. Do not invent deadlines or contact details.

Suggested bilingual copy
ការឆ្លើយតប / Your reply
សូមប្រាប់យើងថាតើអ្នកអាចចូលរួមបានឬអត់។
Please let us know whether you can attend.
ឆ្លើយតបឥឡូវនេះ / Reply now

On activation call openGuestSheet("rsvp") from
modules/guest/lib/open-sheet. When replies are closed, replace
the in-page action with the localized closed notice and ask guests
to tell the couple directly. Keep gift availability independent.

Style the sheet as an ivory insert edged with maroon lacquer.
Preserve personalized prefills, attendance options, validation,
retry behavior, focus return and demo mode. Show confirmation
only after success. Keep the existing optional gift shortcut.

26. GOOD TO KNOW — OPTIONAL GIFT AND GUEST CONTROLS

Match GuestShell's gift condition, Boolean(inv.giftQrUrl).
With no QR, omit the gift heading, icon, instructions, button,
divider and empty space. Never display sample payment details.
With a QR, make the option easy to find without requiring an RSVP.

Suggested bilingual copy
ចំណងដៃ / Wedding gift
ប្រសិនបើអ្នកចង់ផ្ញើចំណងដៃ អ្នកអាចស្កេន KHQR បាន។
If you would like to send a gift, you can scan the KHQR.
មើល KHQR / View KHQR

Open the existing GiftSheet with openGuestSheet("gift"). Explain
that guests on one phone can save the QR image and select it
in a banking app that supports scanning from photos. Preserve
the existing save, copy and recipient details where available.
Never claim a payment succeeded based on opening or saving a QR.

Give the gift sheet a brass-edged ivory mat. Keep the host's
actual QR static and unobstructed with its full quiet zone.
Keep all decorative lighting outside it. Use synthetic QR data
only for testing. On closing either sheet return to the invoking
button at the same page position. Check both languages.

Create a small family of functional line icons for sound,
calendar, gallery, venue, reply and gift. Use localized labels,
visible focus, safe areas and 44 × 44 CSS pixel targets.
Preserve host audio controls. Avoid triggering sounds on scroll.

27. CLOSING — THE JOINED CORNERS

Carry the outer double border to the foot of the page. As the
guest approaches the end, the lower corners extend inward until
their gold lines meet at a small diamond beneath the couple's
names. Place a single orchid bud beside the diamond.

Hold the final localized thank-you in quiet ivory space. On
upward scroll pull the lines back along their original paths.
Keep MadeWith and all existing footer actions accessible.

28. THUMBNAILS AND EDITOR

Update royalFrameThumb within the real ThumbSpec contract.
Make the maroon field, double gold arch and small orchid legible
at sm, md and lg. Simplify the smallest decoration. Check the
picker, landing page, preview dialog and editor.

Keep data-preview-section targets card, schedule, gallery and
venue. Direct editor jumps should show complete usable content.
Static previews should not require a guest opening gesture.

29. ASSETS AND CREDITS

Store optimized assets under public/templates/royal-frame/.
Keep source files and editable masks outside the public delivery
folder. Create modules/designs/royal-frame/README.md describing
the opening, gallery, fallbacks and art sources. Update the shared
flower inventory after the new photography is verified.

Record creators, licenses, source links, generation methods,
edits and placements. Add required attribution to photoCredits
in modules/legal/content.ts. Identify any missing asset honestly.

30. PERFORMANCE AND ACCESSIBILITY

Inspect widths 320, 360, 390, 430, 768, 1024, 1440 and 1920 px
plus 667 × 375 and 844 × 390 landscape. Test zoom, delayed fonts,
missing images, the mobile keyboard and browser toolbar changes.

Prioritize doors and portrait. Reserve image dimensions. Avoid
large live filters and offscreen 3D layers. Compare image transfer,
layout shifts and dropped frames before and after on the same
phone profile. Keep essential content readable if motion fails.

31. LOCAL VERIFICATION

Follow AGENTS.md and its working-tree rules. Use webapp-testing
only on the local app with fictional data. After UI changes use
unslop-anything in review mode only. Do not run treat, impeccable,
fast-anything or shrink-anything.

Run lint, relevant tests and the production build. Check both
languages, keyboard, reduced motion, music, RSVP, gift, navigation,
editor jumps and an unrelated design. Confirm one Lenis instance.
Reverse at 45, 90 and 135 degrees. Use test photos with readable
letters to catch mirroring. Verify one return glint per trip.

Check all four Good to Know combinations with replies open or
closed and a gift QR present or absent. Test both entry points,
accept and decline, failed submission and retry, keyboard focus,
the one-phone save action and returning from the gift sheet.
Capture the full guide and the reply-only state. Check that the
sticky bar never covers the final action or the closed notice.

32. RECORD AND REFINE

Record a continuous 390 px Khmer walkthrough and a 1920 px English
walkthrough. Open, scroll down, pause edge-on, reverse slowly,
flick forward, open and close a photo, reach the final diamond
and return to the top. Repeat the trip.

Capture before and after views of the seam, arch, long letter,
schedule, turn at three angles, full-size viewer, venue, reply,
gift, closing and thumbnail. Inspect halos, detached pivots,
flicker, clipped Khmer marks and controls covering the picture.
Fix and recapture. If recording is unavailable, provide ordered
frames from both directions and state the limitation.

33. FINAL DELIVERY

Report the local preview route, changed files, artwork decisions,
sources, credits, recordings, screenshots, actual measurements,
test results and remaining issues. Confirm royal and royal-frame
are preserved and no migration is required. Compare the final
diff against the starting status.

Begin by inspecting the existing Royal Frame implementation.
Complete the upgrade and visual verification within this scope.
```
