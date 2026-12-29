# Jasmine — A Morning in White

**Improvement only.** Keep the oversized wedding day, offset portrait and Basic tap cover. A jasmine shadow moves between the photographs as guests scroll in either direction. After the venue, guests can reply and view an optional gift QR.

**Copy the entire prompt below into Claude Code or Codex.**

```text
PROJECT: Chongdai
TASK: Improve the existing Jasmine invitation in place
TEMPLATE NAME: Jasmine
KHMER NAME: ផ្កាម្លិះ
TEMPLATE ID: jasmine
DESIGN ID: modern-minimal
PLAN: Basic
EVENT TYPE: Wedding
CREATIVE DIRECTION: A Morning in White
FLOWER: White jasmine
COVER: The Wedding Day
PORTRAIT: The Open Margin
GALLERY: Three Windows of Light
GUEST GUIDE: Good to Know
CLOSING: One Last Blossom

01. CREATIVE MISSION

Build and verify a refreshed Jasmine wedding invitation. Imagine
three photographs laid on white paper beside a sunlit window.
A jasmine stem casts a faint shadow across the margin. The wedding
day is the first thing a guest remembers.

Keep the oversized date, left-aligned names, offset portrait and
fine rules. Give the flowers room to breathe. Use scene titles
only as internal directions. Guests see the host's actual wording.

02. PRIORITY — SCROLL DOWN AND UP LIKE A FILM

Let the guest move a band of morning light across the invitation
by scrolling. Down reveals the next photograph. Up brings back
the previous composition along exactly the same path. Stop halfway
and hold a beautiful still. Reverse a few pixels without a restart.

The text and photographs should remain readable at every position.
Keep interaction light. A guest can read the whole invitation by
scrolling normally after the initial tap.

03. PRESERVE THE BASIC PLAN

Keep jasmine, modern-minimal, Basic, Wedding, URLs, existing
invitation data, theme settings and catalog registration intact.
No migration, new template ID, upgrade prompt or change to pricing.

Inspect PLANS and the server's invitation-page.tsx. Basic currently
allows three photos and 150 replies. Keep the shared tap cover and
respect the actual plan supplied by the server. Never enable premium
doors, custom music uploads, personal links or gift bookkeeping
through this design. Do not hard-code entitlement checks in the UI.

04. REVIEW THE EXISTING DESIGN

Read AGENTS.md, git status and relevant installed guides under
node_modules/next/dist/docs/ before coding. Inspect the design
README, types.ts, modules/designs/modern-minimal/Layout.tsx,
Thumb.tsx and index.ts. Trace GuestShell, the plain cover,
GuestReveal, GuestStagger, PhotoGrid, guest sheets and the editor.

Capture before views for both languages on phone and desktop.
Keep changes local to this design, its assets and documentation.
Preserve unrelated edits. Do not commit, push or deploy.

05. REALISTIC ARTWORK AUDIT

The current composition relies on type, whitespace and the host
portrait. Keep those strengths. Introduce a small photographic
jasmine study to distinguish this invitation at a glance.

Check every decorative asset against white and sage at 1x and 2x.
Reject visible cutout halos, flat plastic petals, repeated clones,
heavy shadows and blurry edges. Preserve original guest photos.
Never generate, retouch or overwrite a couple's photographs.

06. THE SIGNATURE FLOWER

Source a licensed, accurately identified white jasmine photograph,
preferably Jasminum sambac. Check the current flower inventory.
Obtain an open flower, two unopened buds and a slender leafy stem
in compatible light. Keep the green calyx and real stem junctions.

Use the full sprig on the cover, a small bud beside the date and
one open blossom at the end. Keep the flower off faces and Khmer
marks. Never substitute an unrelated white flower. If botanically
verified photography is unavailable, retain the typographic design
and disclose the missing asset.

07. ART BRIEF — THE WINDOW

Prepare a restrained study of warm morning light from the upper
left, white cotton paper, a faint diagonal window edge and the
soft shadow of a jasmine stem. Keep the center free for live type.
No people, letters, logos or fabricated wedding photographs.

Separate the plant, contact shadow and window light. Use lightweight
masks and responsive crops. Keep paper grain nearly invisible.
One coherent light direction should connect all three photographs.

08. COLOR AND TYPE

Preserve the saved theme values
#FFFFFF  White paper
#2B2B2B  Charcoal text
#4C7564  Sage green
#FFFFFF  Action foreground

Use the host's theme where available. Verify actual text contrast.
Reserve muted green for the date, small headings and actions.
Use a hairline and breathing room to separate sections. Avoid
decorative gold borders, heavy shadows and repeated card boxes.

09. FIRST VIEW AT 390 × 844

Keep the Basic cover immediately usable with a clear localized
opening action. Echo the day numeral and a small jasmine sprig in
the still cover where the existing plainCover contract allows.
Keep the layout stable while the first image loads.

After the tap, show the wedding heading, large day, weekday,
month and year, both names and the top of the offset portrait.
At 320 px or with long names, prioritize readability over fitting
everything above the fold. Keep controls clear of the safe area.

10. THE WEDDING DAY IN BOTH LANGUAGES

The current large day is marked lang="km". Give the English view
a matching oversized day numeral with localized weekday, month and
year. Show one date composition at a time. Avoid repeating the day
in the smaller date text alongside the numeral.

Use project date helpers and date-only semantics. Check single-
and double-digit days, long month names, leap day and a missing
date. Never shift the wedding day through a time zone conversion.
Keep the heading and names balanced if the date is absent.

11. NAMES AND PORTRAIT — THE OPEN MARGIN

Retain the left-aligned names and the English serif ampersand.
Keep live Khmer names intact. Allow long names to wrap naturally.
Keep the existing off-center portrait aligned to the right edge
with a deliberate white margin on the left.

Respect the host's chosen cover and focal point. Check close-ups,
groups and landscapes. Let wide photos use their natural shape.
Without a cover image, move directly from the names to the letter
with a single fine rule and no empty photo-sized space.

12. THE FIRST SCROLL

Start with a still, fully readable date. As the guest moves down,
let the tip of a jasmine shadow cross the blank margin. Its stem
aligns briefly with the first section rule. Keep the actual
portrait level and its exposure constant.

On upward scroll let the shadow retrace the same path. Avoid
slow entrance delays after the Basic tap. Never add a second
opening screen or force a guest to wait for decoration.

13. SHARED LENIS

Reuse GuestShell and useSmoothScroll. Leave scroll.native unset
or false. Start with the existing wheel defaults of lerp 0.085
and wheelMultiplier 0.9. Preserve native touch momentum.

Keep a single Lenis instance and shell pauses behind open sheets.
No wheel interception, snapping, nested scroll locks or duplicate
smoothing. Do not hold a guest inside the gallery.

14. REVERSIBLE MOTION

Inspect the existing reveal primitives for one-time behavior.
Keep initial entrances short and use design-local position-linked
effects for the returning light, stem shadow and gallery margins.
Measure the real scroll container in the guest page and editor.

Use one progress value per scene. Avoid timed sequences when the
direction changes. Refresh geometry after image loading, fonts,
locale changes, rotation and editor resizing. Remove observers
on unmount. Avoid React state updates on every scroll pixel.

15. RETURN TO TOP — THE LEAF SHADOW

After the guest reaches the closing, arm a single short return
accent. At the top the shadow of a leaf passes beside the day
numeral for about 550 ms. Rearm only after another full trip.

Test Home and repeated small motions near the top. Never replay
the cover or change music, guest input or viewer selection.
Skip this detail when reduced motion is requested.

16. THE INVITATION LETTER

Reuse GuestGreeting where supplied, InviteText and CoupleSides.
Preserve host order, family names, custom wording and missing-field
behavior. Keep the invitation marker before the readable content.
Use one fine rule and the existing Label hierarchy.

Use project fonts and lang="km", lang="en", lang-sep and lang-both
where appropriate. Give Khmer body text at least 1.6 line height.
Check combining marks at 200% zoom. Allow headings to wrap.
Never animate a Khmer word character by character.

17. WHEN AND CALENDAR

Keep EventDate, the real wedding time, localized numerals, calendar
action and project time zone behavior. The opening introduces the
day. This section provides the practical time and calendar details.

Check incomplete time data and past events. Do not invent a
countdown, additional ceremony, deadline or missing information.

18. PROGRAMME

Retain ScheduleList order, day groups, descriptions and links.
Use a slender sage rule with a small bud mark beside the time
nearest the reading position. Move the accent in both directions.
Keep every time readable even without animation.

Stack entries on short lines. A single item needs no trailing
connector. Omit empty programme space while retaining editor hooks.

19. EXCLUSIVE GALLERY — THREE WINDOWS OF LIGHT

Give Jasmine an editorial photo sequence built for its Basic photo
allowance. Each photograph occupies a different opening in the
white page. A strip of sunlight crosses the paper between pictures
as the guest scrolls. The photos stay still and true to color.

First print — Align a tall portrait right, echoing the cover.
Second print — Offset the next photograph left, with a small
caption in the opposite margin where space permits.
Third print — Open the composition into a wide, quiet final view.

Respect the host's order and actual aspect ratios. Adapt the
windows to the photographs. Never force a portrait into a
landscape crop. Keep the gallery distinct from flipping postcards,
a greenhouse wall, a horizontal reel and a pinned slideshow.

20. THE LIGHT BETWEEN PRINTS

Use ordinary vertical page flow. A narrow strip of white paper
between adjacent prints acts as the moving window edge.

0–20%    The approaching print is already recognizable.
20–40%   A soft diagonal shadow retreats across its outer mat.
40–80%   The photograph is still, clear and fully readable.
80–100%  The shadow enters the next margin as the page advances.

Drive the shadow from the edge's position in the viewport.
Keep lighting outside faces and captions. A guest reversing
midway should see the exact same alignment in reverse.
Avoid blank screens, forced pauses and distance added for effect.

21. PHOTO COUNTS AND VIEWER

Use galleryPhotos, photoAlt, stable IDs and the shared viewer
behavior. Respect the actual list returned by the server. Do not
slice it again or discard images from an upgraded invitation.

Zero images removes the gallery. One gets a generous still print.
Two form a balanced pair. Three complete the sequence. For longer
lists repeat the layout gracefully. Never fill empty slots with
stock wedding photos. Keep PhotoGrid as a simple fallback.

Support tap, Enter, previous, next, Escape, close, focus return and
exact page position. A vertical touch drag must scroll normally.
Keep decorative layers invisible to assistive technology.

22. PHONE AND DESKTOP COMPOSITION

On phones use small alternating margins and full-width photos where
a narrow crop would hide faces. Keep captions below the image.
On wide screens use an editorial spread with aligned baselines
and one dominant photograph. Keep the reading column comfortable.

Check short landscape screens and nested editor previews. For
reduced motion display the finished layout with no traveling shadow.
No gallery control should cover a face or caption.

23. VENUE

Keep VenueDetails, actual venue name, address, map, directions
and copy actions. Add a small sage pin with a leaf-shaped cutout.
Wrap long Khmer addresses and keep a touch margin beside the map.
Omit unavailable actions. Preserve the editor venue target.

24. GOOD TO KNOW — ព័ត៌មានគួរជ្រាប

After the venue and before the thank-you, add one bilingual
in-page guide. Use modules/designs/golden-lotus/Know.tsx as a
behavior reference. Give Jasmine its own white and sage treatment.

Use two entries separated by a fine rule. Stack on phones and
use two columns on wide screens if both are present. A single
entry should fill the natural text width. Use small envelope and
gift icons with clear labels. Keep the entries readable immediately.

Keep GuestShell's sticky controls. Open the same shared sheets
from this guide via openGuestSheet in modules/guest/lib/open-sheet.
No second form, duplicate dialog, payment flow or ledger.

25. YOUR REPLY — ការឆ្លើយតប

Read GuestPageContext.rsvpsOpen. When open, explain that guests
can accept or decline, enter the number attending and leave a wish.
Use shared localized strings where available.

Suggested copy
សូមប្រាប់យើងថាតើអ្នកអាចចូលរួមបានឬអត់។
Please let us know whether you can attend.
ឆ្លើយតបឥឡូវនេះ / Reply now

Call openGuestSheet("rsvp"). Preserve existing form rules, demo
mode, submission, validation, retry and success behavior. Avoid
invented limits. Never show success before confirmation.

When closed, replace the in-page button with a localized notice
that online replies are closed and guests can tell the couple
directly. Keep any available gift action independent of RSVP.

26. OPTIONAL WEDDING GIFT — ចំណងដៃ

Match GuestShell's Boolean(inv.giftQrUrl) condition. With no QR
remove the entire gift entry, divider, button and reserved space.
The Basic gift-ledger restriction concerns host bookkeeping.
Respect the existing guest QR behavior independently.

Suggested copy
ប្រសិនបើអ្នកចង់ផ្ញើចំណងដៃ អ្នកអាចស្កេន KHQR បាន។
If you would like to send a gift, you can scan the KHQR.
មើល KHQR / View KHQR

Call openGuestSheet("gift"). Reuse GiftSheet and preserve the
existing recipient information, copy and save actions. Explain how
a guest using one phone can save the QR and select it in a banking
app that supports scanning from photos. Keep the QR unobstructed
with its full quiet zone. A saved image never confirms a payment.

27. CONTROLS AND SHEETS

Keep the current shell, safe areas, music preferences, language
toggle and localized action labels. Use simple sage line icons
with at least 44 × 44 CSS pixel touch targets. Preserve visible
focus and keyboard navigation. When a sheet closes restore focus
to its trigger and retain the underlying scroll position.

Keep both guide and sticky bar usable without overlap. Avoid
added sound effects, music uploads or custom premium controls.

28. CLOSING — ONE LAST BLOSSOM

Repeat the cover sprig at a different scale. One small jasmine
flower rests beside a fine green rule and the couple's names.
Set a short localized thank-you with space around it. Preserve
MadeWith and footer actions.

The leaf shadow meets the end of the rule on descent. Let the
shadow retreat naturally on ascent. Keep the closing legible at
the very bottom without another scroll gesture.

29. THUMBNAIL AND EDITOR

Keep the oversized localized day in modernMinimalThumb. Pair it
with a restrained jasmine sprig where size permits. Test sm, md
and lg. Check the picker, landing page, editor and plain cover
in both languages. All still previews must work without animation.

Preserve data-preview-section targets card, schedule, gallery
and venue. Confirm direct editor jumps land on readable content
with or without optional data.

30. ASSET DELIVERY AND PERFORMANCE

Store optimized assets in public/templates/modern-minimal/. Create
a design README documenting sources, creators, licenses, edits,
placement and fallbacks. Add required credits to photoCredits in
modules/legal/content.ts. Update the shared flower inventory only
after the photographic source is verified.

Reserve image dimensions, prioritize the first portrait, defer
later photos and keep shadows inexpensive. Compare image transfer,
layout shifts and dropped frames before and after under identical
phone throttling. Report measurements honestly.

31. LOCAL VERIFICATION

Follow AGENTS.md and its working-tree rules. Use webapp-testing
only on the local app with fictional data. After UI changes use
unslop-anything in review mode only. Do not run treat, impeccable,
fast-anything or shrink-anything.

Run lint, relevant tests and the production build. Confirm the
Basic cover, one Lenis instance, both languages, gallery counts,
keyboard, reduced motion, editor jumps and one unrelated template.

Test all four combinations of RSVP open or closed and gift QR
present or absent. Check both entry points, accept, decline,
submission errors, retry, demo behavior and one-phone QR saving
using synthetic data. Verify no overlap and correct focus return.

32. RECORD AND REFINE

Check widths 320, 360, 390, 430, 768, 1024, 1440 and 1920 px,
plus 667 × 375 and 844 × 390 landscape. Record a 390 px Khmer
and a 1920 px English walkthrough. Open, pause between prints,
reverse, flick forward, open a photo, close it, inspect the guide
and return to the top twice.

Compare before and after views of both date treatments, long
names, no photo, gallery, venue, reply-only guide, full guide,
closed replies, sheets, closing and thumbnail. Fix clipped marks,
cutout halos, disappearing photos or jumps. If recording fails,
provide ordered frames both ways and explain the limitation.

33. FINAL DELIVERY

Report the local preview route, changed files, assets, credits,
screenshots, recordings, performance measurements, checks and
remaining issues. Confirm that jasmine and modern-minimal remain
unchanged as IDs, Basic behavior is preserved and no migration is
required. Compare the final diff with the starting status.

Begin with the existing design inspection. Implement, verify and
refine the complete Jasmine invitation within this scope.
```
