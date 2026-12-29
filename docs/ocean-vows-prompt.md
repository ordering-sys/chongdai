# Ocean Vows — From First Light to Sunset

**Improvement only.** Keep the Silk Tide opening and pearl arch. The gallery holds the screen and plays by itself, one large photograph at a time, forward or back. The guest can take over at any moment. Refine the existing reply and optional gift section for both weddings and engagements.

**Copy the entire prompt below into Claude Code or Codex.**

```text
PROJECT: Chongdai
TASK: Improve the existing Ocean Vows invitation in place
TEMPLATE NAME: Ocean Vows
KHMER NAME: សច្ចាស្នេហ៍មាត់សមុទ្រ
DESIGN ID: ocean-vows
EXISTING TEMPLATE IDS: ocean, ocean-engagement
PLAN: Premium
EVENT TYPES: Wedding and Engagement
CREATIVE THEME: From First Light to Sunset
SIGNATURE FLOWER: White hibiscus
OPENING: The Silk Tide
PORTRAIT: The Pearl Arch
GALLERY: The Tide Reel
GUEST GUIDE: Good to Know
CLOSING: The Last Wave
SCROLLING: Shared Lenis, lerp 0.06, wheel 0.8, native touch

01. THE ASSIGNMENT

Implement and verify a complete upgrade to Ocean Vows. Keep its
recognizable white silk, pearl seal, lagoon water and sunset.
A guest opens the invitation on a quiet morning beach. As they
scroll, the light warms, photographs glide past one at a time
above the shore, and the day ends with the couple's monogram
above the last line of foam.

Use one continuous coastline to connect the scenes. Keep the
horizon stable, the couple prominent and the details easy to read.
Scene names are internal directions. Guests see the host's words.

02. MOTION PRIORITY — A FILM THAT RUNS BOTH WAYS

Scroll down to follow the retreating tide. Scroll up to bring
the water back along the exact same shoreline. Pause mid-wave.
The foam, wet sand, photographs and shadows hold a composed still.
Reverse a few pixels and see each layer retrace its path without
a flash, delayed restart or jump to a new animation.

The opening plays once. All subsequent storytelling follows
ordinary vertical scrolling. Only the gallery plays by itself, by
moving the page's own scroll. The guest's hand always comes first:
no swipe requirement, forced snapping or trap. Returning guests
must see the motion again without losing their place or replies.

03. PRESERVE BOTH LIVE TEMPLATES

Keep ocean as Premium Wedding and ocean-engagement as Premium
Engagement, both on ocean-vows. Preserve catalog IDs, design ID,
URLs, themes, host photographs, guest links, audio, event data,
preview behavior and public component contracts. No new catalog
entry, database migration or plan changes.

Keep work scoped to Ocean Vows, its assets and documentation.
Respect the starting git status. Do not commit, push, deploy,
apply SQL or access real guest accounts.

04. INSPECT THE REAL IMPLEMENTATION

Read AGENTS.md, modules/designs/README.md, types.ts, the Ocean
Vows README and relevant installed node_modules/next/dist/docs/
guides before coding. Trace modules/designs/ocean-vows/ from
index.ts and Layout.tsx through Doors.tsx, SilkTide.tsx, Hero.tsx,
Ocean.tsx, art.tsx, sections.tsx, Gallery.tsx, Celebrate.tsx,
Closing.tsx, Countdown.tsx, Petals.tsx and PauseOffscreen.tsx.

Inspect palette.ts, icons.tsx, Bar.tsx, sheet.tsx, Thumb.tsx,
cover.tsx, local CSS, GuestShell and editor scroll containers.
Capture baseline screens and a short down-and-up recording for
both event types using synthetic local invitations.

05. MANDATORY REALISTIC ARTWORK AUDIT

Inventory the existing Canva-generated shore, sunset, white
hibiscus and silk images, their responsive variants and cutout
petals in public/templates/ocean-vows/. Compare them at actual
display size on a phone and wide desktop. List keep, refine or
replace decisions with a visible reason for each asset family.

Look for teal spill on white petals, hard silk edges, identical
foam shapes, doubled horizons, oversized grain and blurry crops.
Replace weak physical details with licensed photography or
credible original renders. Keep strong artwork. Never overwrite,
regenerate or retouch the couple's uploaded photos.

06. ART BRIEF — ONE SHORE AT TWO TIMES

Choose or create a matched pair of coastal views. A low, quiet
tropical shoreline with warm pale sand. Morning turquoise shallows
and long soft clouds. At sunset, retain the camera height, horizon
and beach angle while the sea deepens and the sky warms to peach.
Reserve a clean area for live type. No strangers or lettering.

Prepare true wide and portrait crops. Inspect ocean-720/1080/1440
and sunset-720/1080/1440 variants and their actual dimensions.
On desktop use coherent side views in OceanBackdrop. Avoid
stretching a tall source or adding a second sun. Keep the scenery
decorative. Never imply it is the host's venue without evidence.

07. ART BRIEF — WHITE HIBISCUS

Retain the white hibiscus identity. Prioritize a verified licensed
botanical photograph for any replacement. Preserve the projecting
staminal column, delicate filaments, folded petals and leaf veins.
Check hibiscus.webp and hibiscus-360.webp against lagoon blue,
ivory and peach. Remove edge halos without eating into fine details.

Use one bloom beside the portrait and a different crop at sunset.
Derive detached petals from the matching flower where possible.
Keep them away from faces, map pins, text, QR codes and controls.
Keep existing particle limits or reduce them if performance suffers.

08. ART BRIEF — SILK, PEARLS AND SHELL

Inspect silk.webp over light and dark surfaces. Preserve a
translucent hem and plausible folds. When replacing it, prepare
separate left and right drapes, tie, edge highlights and shadows.
Use distinct folds with believable tension at the tie point.

Review the code-drawn seal, pearl strands, arch and shell in
art.tsx. Use high-quality cutouts or original material renders
where surface detail is weak. Give pearls subtle variations,
one consistent highlight and soft reflected lagoon light.
Retain precise SVG for functional icons, fine lines and masks.
Keep initials and all personalized content as live text.

09. PALETTE AND LIGHT

Preserve the stored theme values
#FCFBF7  Pearl paper
#123F4B  Deep sea ink
#247C80  Lagoon accent
#FFFFFF  Action foreground

Keep champagne details narrow. Carry the existing gradual shift
from pearl through sea mist to warm peach. Test contrast on actual
shore photographs. Place text on a quiet local backing if needed.
Respect host theme choices. Keep photo colors natural as the sky
changes. Never tint guest portraits to simulate sunset.

10. FIRST SCREEN AT 390 × 844

Compose the closed Silk Tide cover with a calm field for the
greeting, event heading and guest name. Make the pearl seal easy
to recognize and activate with a localized label. Show enough
of the shoreline to establish the scene before opening.

Keep the primary action above safe areas. At 320 px reduce
decorative spacing before shrinking type. Allow long names to
wrap. Inspect fitWords with Khmer and English, enlarged text,
short landscape phones, missing names and no cover image.

11. OPENING — THE SILK TIDE

Preserve the current door lifecycle and roughly three-second
sequence. Compare the timing in Doors, SilkTide and Hero before
adjusting any one piece.

0.00–0.60  The seal catches light and presses into the silk.
0.60–1.20  The ribbon loosens as the seal lifts.
1.20–2.00  The drapes draw outward from the tied edges.
2.00–2.65  Shoreline light opens and the pearl arch settles.
2.65–3.10  Names become clear and guest controls are available.

Keep the same horizon and portrait position across the handoff.
Avoid rubbery silk stretching. Support skip, repeat taps, keyboard
activation and delayed images. Reduced motion opens immediately.
Never leave a transparent overlay intercepting input.

12. THE PEARL ARCH

Keep the existing arch as the principal frame. Give it a fine
nacre rim and a restrained pearl strand. Preserve the open center
and leave the couple's faces unobstructed. Put the flower at one
lower corner with believable contact shadows.

Respect cover focal points. Test close portraits, groups and
landscapes. Use an inset mat for difficult ratios and live names
in the arch without a photo. Keep full-size viewer indexing intact.
Match the settled portrait to OceanCoverCard and still previews.

13. FROM SEA TO STATIONERY

On the first scroll let the lowest curve of the pearl arch align
with the edge of the invitation paper. Move the foreground silk a
little faster than the horizon. A thin strip of pale foam gives
way to the fibrous edge of the stationery.

Keep the letter on a stable reading surface. On upward scroll
restore the shoreline along the same curve. Preserve joins when
optional content is absent. Avoid long transitions between short
pieces of information.

14. LENIS AND SCROLL OWNERSHIP

Preserve the Ocean Vows manifest's custom scroll settings: lerp
0.06 and wheelMultiplier 0.8, a longer, softer glide. Change these
values only when measurement supports it. Use GuestShell and
useSmoothScroll as the single scroll owner. Preserve native touch
momentum, shell pauses behind doors and sheets, and the viewer's
scroll restoration.

Avoid a second Lenis instance, nested wheel handlers, extra
smoothing, forced horizontal gestures and duplicate frame loops.
Test page scroll, nested editor previews and direct anchor jumps.

15. REVERSIBLE MOTION ENGINEERING

Inspect the once:true gallery entrances in Gallery.tsx alongside
the existing position-driven PushIn. Preserve working two-way
motion. Replace one-time storytelling reveals with clamped local
progress. Never hide a readable section on re-entry.

Use one progress value for the foam boundary, water mask and
wet-sand highlight. Keep important geometry independent of idle
animations. Preserve PauseOffscreen and hidden-tab behavior.
Avoid overlapping ambient waves that obscure the scroll cue.

Refresh geometry after image sizing, fonts, rotation, locale
changes and editor resizing. Avoid React state updates per pixel.
Release observers and animation work when unmounted.

16. RETURN TO TOP — THE PEARL GLINT

After reaching the closing, arm one 600 ms highlight along the
upper pearl strand. Play it once on arrival at the top, including
Home key return. Rearm only after another full journey. Skip for
reduced motion. Never replay the seal, restart music, lose typed
replies, change the selected photo or steal focus.

17. THE BILINGUAL LETTER

Preserve guest greeting, family order, custom message and event
wording from project helpers. Check Wedding and Engagement in
every section including the cover, calendar, RSVP, gift and closing.
Avoid wedding-specific copy on engagement invitations.

Use the existing Khmer and English fonts and conventions for
lang="km", lang="en", lang-sep and lang-both. Allow at least 1.6
line height for Khmer body copy. Check stacked marks, long names
and missing optional translations at 200% text. Never split Khmer
characters for animation.

18. DATE AND COUNTDOWN

Retain the pearl-ring date, calendar action, time zone and actual
countdown behavior. Let a moving glint touch only the rim. Keep
the date and countdown steady. Reserve digit widths and avoid
screen reader announcements every second.

Respect past events and incomplete time data. Preserve the current
offscreen pause and resynchronize to real time when visible again.

19. THE SHORELINE PROGRAMME

Keep the curved schedule line and existing scheduleIcon choices.
Provide a neutral fallback for Khmer-only titles or unknown events.
Let one small pearl track the nearest schedule entry in both
directions. Keep every time legible at rest.

Preserve day grouping, actual order, descriptions and links.
Let entries grow naturally. Hide unused schedule space and omit
connectors when only one entry exists.

20. EXCLUSIVE GALLERY — THE TIDE REEL

The gallery holds the screen while one large photograph at a time
glides past above the shore. Each has a plain paper frame and is
shown whole, never cropped. Its neighbours wait at the edges. The
sea behind drifts and warms slowly from the first to the last.

A thin wave rises between two photographs and draws back as the
next one settles. Keep foam off a photograph at rest. The people
stay upright and true to color. Never invert, distort or simulate
water over them. Keep the effect distinct from Neang Neak Legend's
mirrored pool.

21. AUTO SCROLL IN BOTH DIRECTIONS

Play the gallery by moving the page's own scroll in the same frame
loop as Lenis. No second Lenis and no separate slideshow timer.
Playing and scrolling by hand must show the same picture at the
same place.

- About 3.6 seconds per photograph: it rests, then glides on.
- Go the way the guest was going, down or up.
- A wheel, key or finger takes over at once. Go on about 1.3
  seconds after they let go, and wait while a finger is down.
- Set off gently and slow down before the last photograph. Stop
  there and never carry the guest out of the gallery.
- Tapping the Photos tab from above or below starts it forward.
- Wait while a photograph, reply or gift sheet is open.
- Do not play by itself inside the editor preview.

Show one small bar above the tab bar: previous, pause or play,
next and a count in the guest's language. Keep targets 44 px and
the two bars apart, on phones held sideways too. Swiping sideways
is an extra, never required.

22. GALLERY DATA AND VIEWER

Preserve galleryPhotos, photoAlt, stable IDs, host order and the
existing OvViewer and OvPhotoButton contracts. Verify that every
photograph and the opening portrait open the correct full-size photo.
Keep previous, next, Escape, close, focus return and exact scroll
restoration. A vertical touch drag must scroll without opening.

Test zero through six photos, mixed aspect ratios, failed images
and any longer list passed by the server. Remove empty gallery
space. Let one photograph stand still, complete, with no bar. Keep nearby images
ready without eagerly decoding the whole gallery. Preserve an
accessible plain layout if enhanced motion is unavailable.

23. COMPOSITION AND VENUE

Keep the invitation in its 480 px column on every screen and let
the surrounding coastline fill wider windows. Show each photograph
as large as the column and height allow, above the controls. Give
landscapes more of the width than portraits. Keep faces and captions clear at short heights.

Let the final foam curve become a thin rule above the venue.
Keep real address, map, directions, pin and copy actions. Allow
Khmer addresses to wrap. Leave a touch margin beside the map.
Hide absent actions and use the real location supplied by the host.

24. GOOD TO KNOW — ព័ត៌មានគួរជ្រាប

Upgrade the existing OvCelebrate in Celebrate.tsx after the venue.
Inspect its surrounding heading in Layout.tsx and use one coherent
heading. Preserve OceanBar and the shared sheets. Never duplicate
the reply form, gift dialog or in-page action block.

Use one pearl stationery section with a fine tide line dividing
the entries. Place OvLetterIcon beside the primary lagoon reply
action and OvGiftIcon beside the optional outlined gift action.
Stack on phones. Use two columns on wide screens when copy fits.
A single entry should occupy the natural text width. Keep the
guide available with no gallery, map or schedule.

25. YOUR REPLY — ការឆ្លើយតប

Read GuestPageContext.rsvpsOpen. When open, explain that guests
can accept or decline, say how many are attending and add a wish.
Prefer approved shared localized wording.

Suggested copy
សូមប្រាប់យើងថាតើអ្នកអាចចូលរួមបានឬអត់។
Please let us know whether you can attend.
ឆ្លើយតបឥឡូវនេះ / Reply now

Keep openGuestSheet("rsvp"). Preserve personal-link prefills,
party-size validation, demo mode, retry, focus and actual success
handling. When closed, replace the in-page button with a localized
closed notice and advise guests to tell the couple directly.
Do not invent contact details. Keep any available gift independent.

26. OPTIONAL GIFT — ចំណងដៃ

Keep the existing hasGift flag aligned with Boolean(inv.giftQrUrl).
Without a QR remove gift copy, button, icon, divider and unused
space. Guests with a valid QR can open it without first replying.

Suggested copy for either event
ប្រសិនបើអ្នកចង់ផ្ញើចំណងដៃ អ្នកអាចស្កេន KHQR បាន។
If you would like to send a gift, you can scan the KHQR.
មើល KHQR / View KHQR

Use openGuestSheet("gift"). Preserve OvGiftQrFrame, recipient
details, copy and save actions. Explain that guests on one phone
can save the QR and select it in a banking app supporting image
scans. Keep the QR static on white with its entire quiet zone.
No foam, silk, shimmer or pearl may cross it. Opening or saving
a QR never confirms payment.

27. ICONS, MUSIC AND SHEETS

Preserve OceanBar, OvMusicIcon, OvSheetDecor, OvSheetClose and
the existing line icons. Refine weak details consistently. Keep
clear play and pause states, localized accessible names, visible
focus, 44 × 44 CSS pixel targets and safe-area spacing.

Respect host audio selection, mute and user gesture. No new audio
on scroll. Restore focus to the invoking button and the same
reading position after closing sheets. Test the mobile keyboard
and prevent the sticky bar from hiding the final guide action.

28. CLOSING — THE LAST WAVE

Keep OvClosing, the sunset scene, shell monogram and localized
thank-you. At the bottom a narrow wave reaches its farthest point
on the sand below the names. Its edge briefly catches sunset light.
Keep the sky clear for the couple and the sun away from lettering.

Hold the finished scene. Scroll up to draw the same waterline
back and cool the paper from peach to pearl. Preserve MadeWith.
Test missing English names, long Khmer names and both event types.

29. THUMBNAILS AND EDITOR

Preserve OceanCoverCard, oceanVowsThumb and the manifest hooks.
Make the seal, pearl arch and lagoon recognizable at sm, md and lg.
Simplify small details at sm. Check picker, landing page, preview
dialog, editor and invitation for both existing template IDs.

Keep data-preview-section targets card, schedule, gallery and
venue. Editor jumps must show finished content immediately.
Static covers should work without opening gestures or running
an animation. Prevent layout shifts when images load.

30. ASSET DELIVERY AND PERFORMANCE

Keep optimized files in public/templates/ocean-vows/. Preserve
existing source records and update the design README with new
creators, URLs, licenses, edits, generation methods and placement.
Add required credits to photoCredits in modules/legal/content.ts.
Disclose generated art and missing sources honestly.

Reserve dimensions, prioritize opening and portrait assets, and
defer sunset and distant gallery images. Avoid full-screen live
blur and unnecessary decoding of duplicate shore layers. Compare
initial transfer, layout shifts and dropped frames before and
after using the same throttled phone profile.

31. LOCAL VERIFICATION

Follow AGENTS.md and its working-tree rules. Use webapp-testing
only on the local app with fictional data. After UI work use
unslop-anything in review mode only. Do not run treat, impeccable,
fast-anything or shrink-anything.

Run lint, relevant tests and the production build. Verify both
event types, both languages, guest links, keyboard, reduced motion,
viewer, audio, one Lenis instance and one unrelated design.
Reduced motion shows settled silk, the photographs as a plain list
and a still sunset immediately, with no moving petals or sticky travel.

Test all four RSVP and QR availability combinations from the
guide and bar. Include decline, accept, retry, closed replies,
demo mode, synthetic QR saving and restored focus. Verify no
duplicate controls and no gift prompt without a configured QR.

32. RECORD AND REFINE

Inspect widths 320, 360, 390, 430, 768, 1024, 1440 and 1920 px
plus 667 × 375 and 844 × 390 landscape. Record continuous 390 px
Khmer Wedding and 1920 px English Engagement walkthroughs. Open,
scroll, let the gallery play, pause it, reverse slowly, flick forward,
open and close a portrait, inspect Good to Know, reach sunset
and return to the top twice. Test the opposite languages too.

Compare before and after views of the seal, silk edges, portrait,
letter, programme, mid-wave, full photograph, viewer, venue, guide,
sheets, sunset and thumbnail. Fix halos, moving faces, mismatched
horizons, clipped Khmer marks and blank frames. Recapture after
fixes. If recording fails, provide ordered frames both ways and
explain the limitation.

33. FINAL DELIVERY

Report preview routes for ocean and ocean-engagement, changed
files, asset decisions, credits, screenshots, recordings, actual
performance measurements, test results and outstanding issues.
Confirm that both existing IDs still resolve to ocean-vows, no
migration is needed and unrelated work is intact.

Begin with the existing Ocean Vows audit. Implement, test and
refine the complete upgrade within this scope.
```
