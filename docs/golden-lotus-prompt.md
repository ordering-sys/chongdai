# Golden Lotus — The First Bloom

**Improvement only.** Preserve the existing Golden Lotus invitation and give it a dedicated layout so Silk Rose stays unchanged. A pale yellow lotus opens around the couple. Guests unfold a silk fan of photographs by scrolling down and fold it back by scrolling up.

**Copy the entire prompt below into Claude Code or Codex.**

```text
PROJECT: Chongdai
TASK: Upgrade the existing Golden Lotus invitation
TEMPLATE NAME: Golden Lotus
KHMER NAME: ផ្កាឈូកមាស
EXISTING TEMPLATE ID: lotus
CURRENT SHARED LAYOUT: classic
PROPOSED DEDICATED LAYOUT: golden-lotus
PLAN: Premium
EVENT TYPE: Wedding
CREATIVE THEME: The First Bloom
SIGNATURE FLOWER: A pale yellow lotus with a golden center
OPENING: The Folded Bud
PORTRAIT: The Petal Pavilion
GALLERY: The Lotus Fan
CLOSING: A Drop of Morning Light

01. THE ASSIGNMENT

Implement and verify an upgrade to the existing Golden Lotus.
Keep the calm of the classic invitation. In the first light of
morning, a closed lotus opens around the couple's portrait.
A single line of warm gold leads down the invitation. At the
gallery, the line bends into the ribs of a folding fan carrying
the couple's photographs.

Use open space, soft shadows and real botanical detail. Let the
couple's names carry the design even without a cover photograph.
Keep scene names out of guest-facing copy.

02. TOP PRIORITY — A FILM THAT PLAYS BOTH WAYS

Scrolling down opens the fan. Scrolling up folds it along the
same path. Stop halfway and hold a complete still. Reverse by a
few pixels and see the same edges, light and shadows move back
immediately. Give the return journey as much care as the descent.

After opening, every photo and section is available by scrolling.
Avoid timed slides, forced snapping and extra taps to continue.
Never replay submissions, reset guest choices or close the cover.

03. PROTECT SILK ROSE AND EXISTING INVITATIONS

Golden Lotus and Silk Rose currently share classic. Preserve the
lotus ID, name, Premium Wedding plan, existing invitations, URLs,
host settings, photos, colors and guest records. Keep rose on
classic with its Basic opening and engagement wording intact.

Create an isolated golden-lotus design using the existing manifest
pattern. Keep classic as the fallback. Avoid template-ID checks in
shared components. Do not insert another catalog row or change
the default layout for other templates.

04. INSPECT BEFORE CODING

Read AGENTS.md, git status and the relevant installed guides under
node_modules/next/dist/docs/. Read modules/designs/README.md,
types.ts, classic/Layout.tsx, Sections.tsx, Thumb.tsx and index.ts.
Trace the layout resolution from lib/mock-data.ts and Supabase
through the registry, picker, editor and GuestShell.

Capture before views of Golden Lotus and Silk Rose using the same
local fixtures and viewport sizes you will use for comparison.
Preserve unrelated edits. Do not commit, push, deploy or apply SQL.

05. REALISTIC ARTWORK AUDIT

The classic layout uses a shared Lotus mark, KbachCorners,
JasmineDivider, a cover photograph and PhotoGrid. Inspect them in
the browser. Decide what belongs in Golden Lotus, what needs new
artwork and what should remain a functional icon.

Use licensed botanical photography for the principal bloom and
leaf. Reserve SVG for precise lines, fan geometry, small controls
and masks. Never replace customer photos or modify shared artwork
to achieve a design-local change.

06. THE SIGNATURE FLOWER

Find a verified pale yellow lotus with cream outer petals, a warm
yellow center and a broad round leaf. Check the source identity.
Keep this flower visually distinct from Angkor Dusk's pink lotus
and Sapphire Night's blue water lily.

Seek bud, partly open and full bloom photographs from compatible
angles. Preserve the seed head, filaments and natural petal edges.
If a matching series is unavailable, reveal one real open flower
behind separate foreground leaves. Do not stretch a flat flower
to imitate blooming or label generated artwork as photography.

07. ART BRIEF — MORNING LIGHT

Prepare a tall composition and a wide one. Soft warm light from
the upper left, pale ivory background, one broad green lotus leaf
entering the lower corner, a single dew bead along a vein, quiet
negative space for text, photographic detail, no baked-in words,
people or interface elements.

Separate the leaf, flower, dew, shadow and background. Keep the
leaf texture true to scale. Use the dew bead sparingly so its
return at the closing feels intentional.

08. ART BRIEF — THE FOLDING FAN

Create an original folding fan from slim satin-finished brass
ribs, translucent ivory silk, a small round pivot and engraved
lotus tips. Prepare separate ribs, silk panels and shadow masks.
Check the fan both closed and fully spread.

Let the fan support rectangular photographic prints. Keep faces
on a flat, unobstructed image surface. Do not cut a photograph
into wedges or bend it with the silk. Treat the fan as an
original design motif without inventing a ceremonial tradition.

09. PALETTE AND CONTRAST

Preserve the saved theme values
#FBF6EE  Warm ivory background
#2B2B2B  Charcoal ink
#8A6A1F  Antique gold
#FFFFFF  Action foreground

Use muted leaf green and pale yellow as decorative accents.
Keep important copy in ink on ivory. Check actual contrast over
photos and controls. Localize any contrast adjustments to the
new design. Use glints only on narrow raised edges.

10. FIRST VIEW AT 390 × 844

Place the personalized greeting and event heading in the upper
third. A closed flower sits in a quiet pool of morning light.
Make the opening action obvious, localized and reachable above
the safe area. The bud and label may share one accessible action.

At 320 px reduce decorative space first. Let long Khmer names
increase the height. Test with no guest name, no photo, a short
landscape screen and enlarged text. Avoid a tiny fixed card
surrounded by empty space on desktop.

11. OPENING — THE FOLDED BUD

Use the existing doors contract and shared user gesture.
0.00–0.35  The dew bead catches the light.
0.35–1.00  Two foreground petal edges separate from the center.
1.00–1.75  The portrait is revealed behind them.
1.75–2.20  The petals settle into the lower portrait border.

Align the last opening pose precisely with the first page frame.
Provide a skip action, keyboard activation and immediate completion
for reduced motion. Handle repeat taps and slow images safely.
Never animate the opening again on a return to the top.

12. PORTRAIT — THE PETAL PAVILION

Keep the generous cover photograph from classic. Add a shallow
scalloped gold arch following three overlapping petal contours.
Place a real flower at its base and one out-of-focus leaf behind
the rim. Keep the middle clear and preserve the photo focal point.

Try close-ups, landscapes and family groups. If there is no
portrait, let the couple's live names and date fill the arch.
Use quiet ivory behind text whenever the image is busy.

13. THE TRANSITION INTO THE LETTER

As the guest scrolls, let the lower rim of the portrait enlarge
slightly and flatten into the top rule of the invitation.
One petal passes along the margin. Its shadow becomes the shallow
shadow of the ivory paper. Keep the names clear until the guest
can read the next heading.

Reverse the same geometry on the way up. Eliminate empty gaps
when optional data is absent. Let long text flow naturally.

14. LENIS AND SCROLL OWNERSHIP

Reuse GuestShell and useSmoothScroll. Leave scroll.native unset
or false. Start with the shared wheel defaults of lerp 0.085 and
wheelMultiplier 0.9. Preserve native touch momentum.

Use one Lenis instance and the shell's existing pauses for doors
and sheets. Avoid nested wheel handling, scroll locks in the story,
forced horizontal gestures, extra smoothing and duplicate clocks.

15. REVERSIBLE MOTION ENGINEERING

Inspect GuestReveal and the shared motion primitives for once-only
entrances. Gate design-local motion on the doors-open state. Tie
the arch, fan ribs, photos, shadows and closing dew to normalized
progress from the actual scroll container. Small accents may
replay on re-entry. Never hide essential text on the way back.

Refresh geometry after fonts, resize, image sizing, rotation and
locale changes. Keep per-frame work out of React state. Clean up
observers on unmount. Test direct jumps as well as slow scrolling.

16. RETURN TO TOP — THE DEW GLINT

After the guest reaches the closing, arm one short highlight.
On reaching the top, a narrow reflection travels across the
flower center for about 600 ms. Rearm after the next full trip.
Disable it for reduced motion. Test Home and small scroll movements.

Keep doors open, music uninterrupted, form data intact and the
last photograph selection available.

17. THE BILINGUAL LETTER

Reuse GuestGreeting, InviteText and CoupleSides with real host
data and family order. Keep the classic invitation's calm reading
width. Use one botanical margin and a fine gold rule instead of
a heavy border around each paragraph.

Use the project Khmer and English fonts, lang="km", lang="en",
lang-sep and lang-both conventions. Allow at least 1.6 Khmer line
height. Check stacked marks, long names and 200% text. Never
animate individual Khmer characters.

18. DATE AND CALENDAR

Retain EventDate, localized numbers, time zone, calendar links
and past-event handling. Frame the day with two small curved
stems. Set month and year on quiet lines that wrap naturally.

If the configured invitation includes a countdown, reuse existing
behavior. Keep seconds updates quiet for screen readers. Never
display invented dates, venue details or countdown values.

19. THE PROGRAMME

Retain ScheduleList behavior, day groups, event order, time,
descriptions and links. Let small gold buds mark the times along
one fine stem. The bud nearest the reading position catches the
light in either scroll direction. Keep every time readable.

Use a stacked layout on narrow screens. For one event omit the
long connector. Remove empty programme space for no events.

20. EXCLUSIVE GALLERY — THE LOTUS FAN

Replace PhotoGrid only in Golden Lotus's enhanced guest view.
At the lower edge of the screen a brass pivot comes into view.
The ivory fan opens behind a single photo. Each new photograph
travels on a shallow arc from the right, settles upright in the
middle, then moves toward the left as the next print appears.

Keep the fan ribs anchored to one pivot. Their tips trace the
same arcs in reverse. Use separate transforms for the print and
its support so the print is level throughout the reading interval.
No page turns, water reflections or filmstrip controls.

21. GALLERY CHOREOGRAPHY

Open the fan once on entry. For each subsequent print use a
shared handoff between neighboring photos.

0–20%    The incoming print rises along the arc. The previous
         print remains visible at the left.
20–30%   The print settles upright and its shadow shortens.
30–80%   Hold the picture completely still with its caption.
80–100%  The next rib advances. The current print eases left.

Use one continuous progress value so neighboring handoffs meet.
Keep the first photo visible on arrival. Hold the final photo
until the venue enters. Scroll upward to reverse every pose.
Test rapid direction changes halfway through a handoff.

22. VIEWER AND PHOTO COUNTS

Use galleryPhotos and photoAlt. Preserve host order, stable IDs,
captions and existing full-size viewing behavior. Provide previous,
next, Escape, close, keyboard focus return and page-position
restoration. A vertical touch drag must never open a photo.

Zero photos removes the fan and its travel. One photo gets a
settled fan. Test two, odd and large sets. For long galleries
use short grouped passages and keep an accessible way to see all
prints. Keep PhotoGrid as the simple fallback. Avoid duplicated
focus targets and repeated screen reader announcements.

23. FAN LAYOUT ACROSS SCREEN SIZES

On a phone, place the pivot below the image with the outer ribs
visible at either side. Leave room for the bottom controls.
On desktop, open the fan across the available width with one
large central print and partial neighboring mats. Respect the
original photo proportions and focal points.

Release sticky travel on short landscape viewports. For reduced
motion, unsupported animation or nested editor scrolling, present
a finished, readable collection immediately.

24. THE VENUE

Let the last fan rib become a rule above the venue heading.
Keep VenueDetails, the real address, map, directions and copy
actions. Use a gold pin with a small petal cutout. Allow long
addresses to wrap. Leave touch space beside the map for scrolling.
Omit unavailable actions and preserve the editor target.

25. RSVP — THE REPLY CARD

Use the shared reply flow and existing form state. Style the
sheet in ivory with one small leaf at its outer edge. Preserve
labels, focus, validation and retry behavior. Keep keyboard and
screen reader feedback clear. Only show a small embossed bloom
after success is confirmed. Keep the confirmation readable.

26. GIFT AND GUEST CONTROLS

Use the design manifest's existing guest chrome contracts. Place
the real QR on a flat white field with its full quiet zone.
Keep lotus shadows and gold trim outside the scan area. Preserve
account options, copy feedback and disabled states.

Use matching thin-line icons for music, calendar, gallery, venue,
reply and gifts. Keep visible focus, localized names, safe areas
and 44 × 44 CSS pixel targets. Respect host audio and mute state.
No automatic sound effects while scrolling.

27. CLOSING — A DROP OF MORNING LIGHT

Return to the broad lotus leaf from the opening. A dew bead moves
a short distance down a real vein and settles at its tip. A small
reflection appears inside it as the couple's names and thanks
come into view. Hold the final composition at the bottom.

Scroll upward to carry the bead back along the same path.
Keep the localized wording and existing MadeWith footer intact.

28. REGISTRATION AND DATABASE SAFETY

Create modules/designs/golden-lotus/ with its manifest, Layout,
Thumb, localized styles and design-local motion. Register the
layout in TEMPLATE_LAYOUTS, registry.ts, layouts.tsx and the
design README. Set only the existing lotus mock row's explicit
layout to golden-lotus. Keep the classic default and rose intact.

Follow the Angkor Dusk layout migration precedent. Check current
schema and migrations first. Prepare a new timestamped, repeatable
migration changing only public.templates.theme.layout for id
lotus where the current layout is absent or classic. Preserve
every other theme field. Leave custom overrides untouched.

Keep old migrations unchanged. Do not apply SQL. Document a
rollback and release order that registers the design before the
database starts returning it. State which checks remain pending.

29. PREVIEWS, ASSETS AND CREDITS

Keep data-preview-section targets card, schedule, gallery and
venue. Test editor jumps. Update the dedicated thumbnail at sm,
md and lg. Make the pale yellow bloom and gold arch recognizable
even at the smallest size. Check picker, preview and guest views.

Store optimized assets in public/templates/golden-lotus/. Record
source, creator, license, edits and usage in the design README.
Add required credits through photoCredits in modules/legal/content.ts.
Distinguish real photography from generated or illustrated assets.

30. RESPONSIVE PERFORMANCE AND ACCESS

Inspect widths 320, 360, 390, 430, 768, 1024, 1440 and 1920 px,
plus 667 × 375 and 844 × 390 landscape. Test late fonts, slow
images, keyboard use, 200% zoom and reduced motion. In reduced
motion show the settled arch, full letter, gallery and closing.

Reserve dimensions, prioritize the first portrait and bloom,
and load later photos near the viewport. Compare initial image
transfer, layout shifts and dropped frames on the same phone
profile before and after. Report actual measurements.

31. LOCAL VERIFICATION

Follow AGENTS.md and its working-tree restrictions. Use
webapp-testing only on a local app with fictional data. After
UI changes use unslop-anything in review mode only. Do not run
treat, impeccable, fast-anything or shrink-anything. For the
migration run safe-anything . --offline and report High findings.

Run lint, relevant tests and the production build. Verify that
lotus resolves to golden-lotus with the updated local fixture,
rose remains classic and other classic fallbacks still work.
Check both languages, forms, QR with synthetic data, music,
editor jumps and viewer focus. Confirm one Lenis instance.

32. RECORD AND REFINE

Record a 390 px Khmer phone walkthrough and a 1920 px English
desktop walkthrough. Open, scroll, pause mid-fan, reverse slowly,
flick forward, open and close a photo, reach the dew bead and
return to the top twice. Count one glint per full trip.

Save before and after views of Golden Lotus and Silk Rose.
Inspect flower edges, face crops, Khmer marks, rib alignment,
blank frames, overlay controls and scroll reversal. Fix and
recapture. If recording is unavailable, save ordered frames in
both directions and disclose the limitation.

33. FINAL DELIVERY

Report the preview route, changed files, asset decisions and
credits, before and after images, recordings, performance results,
test outcomes, High findings and remaining limitations. Include
the unapplied migration path, deployment order and rollback.

Confirm that the existing lotus ID is preserved and Silk Rose
is visually and functionally unchanged. Compare the final diff
with the starting status. Begin with the baseline inspection and
complete implementation and verification within this scope.
```
