# Silk & Stone — A Wedding in a Sunlit Courtyard

Two marble walls slide apart to reveal a portrait inside a sculptural arch. Guests later use a bronze grip to uncover photographs along a rail. On their return to the top, sunlight crosses the silk and catches the stone.

**Copy the entire prompt below into Claude Code or Codex.**

```text
PROJECT: Chongdai
TEMPLATE NAME: Silk & Stone
SUGGESTED KHMER NAME: សូត្រ និង សិលា
DESIGN ID: silk-and-stone
PLAN: Premium
EVENT TYPES: Wedding and Engagement
SIGNATURE FLOWER: White anthurium
OPENING: The Sliding Walls
PORTRAIT FRAME: A sculptural marble arch
GALLERY: The Sliding Screen
RETURN TO TOP: A Fold of Light
CLOSING: The Empty Courtyard
SCROLLING: Shared Lenis for wheel input, native touch momentum

============================================================
01. CREATIVE MISSION
============================================================

Build and verify a complete bilingual invitation for Chongdai.
A guest steps into a sunlit courtyard. Two marble panels slide
into pockets in the walls. Beyond them, a single length of silk
hangs beside the couple's portrait. Later, guests move a screen
along a brass rail to reveal wedding photographs.

Use three recurring details throughout the invitation. A seam
opens the cover, becomes the gallery handle and ends as a fine
line between two signatures. Keep scene titles internal. Give
guests practical labels in their selected language.

============================================================
02. PROJECT SCOPE
============================================================

Read AGENTS.md, modules/designs/README.md, modules/designs/types.ts
and relevant installed guides in node_modules/next/dist/docs/
before coding. Check git status, worktrees, existing artwork,
registrations and migrations. Preserve identifiers and complete
partial work if present. Create the design once if absent.

Keep changes focused on Silk & Stone and necessary integrations.
Protect unrelated edits, customer data and existing templates.
Do not commit, push, deploy or apply remote migrations.

============================================================
03. ARCHITECTURAL DIRECTION
============================================================

Use a contemporary courtyard with honed cream marble, pale lime
plaster, one recessed arch and a narrow bronze track. Let strong
side light reveal the depth of each surface. Silk softens the
straight lines. One long-stemmed anthurium gives the room scale.

Make the opening almost symmetrical. Shift the portrait slightly
off center after the walls move. Use generous blank space around
formal text. Avoid repeated arch cards, gold flourishes, busy
veining, ornamental wreaths and full-screen particle effects.

============================================================
04. COLOR AND MATERIALS
============================================================

Chalk white       #FAF8F3
Ivory silk        #F2EDE3
Honed marble      #E3DBCE
Warm limestone    #CCBBA7
Mushroom taupe    #918272
Aged bronze       #8C694A
Terracotta        #914B3B
Deep olive        #38483D
Charcoal ink      #282723

Use charcoal on chalk for reading and white on deep olive for
actions. Reserve bronze for hardware and terracotta for a small
selection accent. Check contrast against moving light and images.
Keep customer skin tones natural throughout the invitation.

============================================================
05. FIRST SCREEN AT 390PX
============================================================

Use the top quarter for the event heading and names on calm
stone. Continue one marble vein across the center seam. Place
a small bronze pull near the middle, with the date, personalized
greeting and localized opening instruction beneath it.

Keep the pull and instruction inside one accessible action.
Keep music and KH/EN separate. Never split names across panels.
On short screens reduce architectural margins before type size.
Let the greeting wrap and the cover scroll when necessary.

============================================================
06. THE ANTHURIUM
============================================================

Confirm availability in the design flower inventory. Source a
licensed real photographic white anthurium cutout for the opening
and project flower effects. Preserve the heart-shaped spathe,
upright pale spadix, waxy surface and long curved stem.

Prepare one tall stem, a side bloom, a leaf and a small detached
detail for restrained movement. Anchor the main stem in a narrow
stone vase. Keep it outside the portrait aperture. Use the flower
again as a blind impression on the reply card.

============================================================
07. IMAGE BRIEFS FOR THE COURTYARD
============================================================

Create separate original layers with available image tools or
licensed material. Keep customer photos and typography dynamic.

THE COURTYARD
Vertical 9:16 editorial architectural photograph, intimate modern
wedding courtyard, chalk plaster, honed limestone floor, single
deep rounded arch, morning sun entering high from the left,
long diagonal shadow, quiet central area for a portrait, straight
verticals, no people, curtains, lettering or floral arrangements.

THE MARBLE
Front-facing single slab of honed ivory marble, subtle warm grey
vein crossing the center, fine natural pores, even diffuse light,
no seams, lettering, fixtures or baked shadows. Use one texture
across both closed panels so the vein lines up exactly.

============================================================
08. IMAGE BRIEFS FOR SILK AND HARDWARE
============================================================

THE SILK
A single length of warm ivory silk suspended beside a limestone
opening, loose gravity-led folds and translucent edges, light
passing through from upper left, natural textile detail, isolated
transparent background, complete hem visible, no knots or bows.

THE PULL
Small vertical cast-bronze finger pull, shallow oval recess,
satin finish, fine brushed edges, straight front elevation,
soft contact shadow, isolated transparent background, no logo.

For complex fabric movement use suitable footage or convincing
cloth geometry. A still silk layer with a passing light shadow
is preferable when realistic fabric motion is unavailable.

============================================================
09. IMAGE BRIEFS FOR PORTRAIT AND PAPER
============================================================

THE ARCH
Sculptural cream stone portrait surround, broad radius at the
top, a narrow inner bevel, subtle light on the left reveal,
slightly deeper shadow on the right, transparent central opening
and exterior, front elevation, no portrait or ornament.

THE LETTER
Heavy warm-white rag paper with one shallow vertical debossed
line, fine fibres, flat even illumination, broad empty writing
area, no printed text, border or artificial stains.

THE CLOSING VIEW
Repeat the opening courtyard at dusk. A long angled shadow now
reaches the bronze track. One ivory silk hem catches warm light.
Leave the lower middle quiet for the final message.

============================================================
10. ASSET PRODUCTION AND RIGHTS
============================================================

Inspect cutouts on pale and dark surfaces. Remove halos and
excess transparent padding. Match light direction and keep the
arch opening clear. Check marble alignment on narrow and wide
screens. Optimize responsive WebP or AVIF assets.

Document sources, creators, licences and generation methods in
the design README. Add required photographic attribution to
photoCredits in modules/legal/content.ts. Identify generated
supporting art and any unresolved usage rights honestly.

============================================================
11. THE SLIDING WALLS
============================================================

Begin with one tap or keyboard activation.

0.00–0.25s  Light catches the bronze pull. Its shadow recedes.
0.25–0.65s  A thin line of daylight opens along the seam.
0.65–1.65s  Both panels glide sideways into the wall pockets.
            The arch stays fixed while the shadows travel.
1.65–2.30s  Light passes across the silk. The portrait settles
            into view and names appear as complete lines.

Allow immediate skip. Reduced motion reveals the final portrait
directly. Never wait for music or decorative images to load.

============================================================
12. OPENING ENGINEERING
============================================================

Inspect the shared Premium sliding doors and timing hooks.
Use doors.Panel for the two surfaces and the appropriate shared
Content or Overlay hook for the continuous greeting and pull.
Keep the portrait, stationary arch and moving panels independent.

Align texture coordinates at the seam. Move each slab rigidly.
Never scale the marble to fake movement. Keep the portrait crop
identical at the end of the opening and start of the live hero.
Test rapid taps, skipping halfway and reopening the preview.

============================================================
13. THE SCULPTURAL PORTRAIT
============================================================

Use one geometry for the arch aperture and photograph. Keep
the bevel width consistent across screen sizes. Allow room
for a face near the upper edge. For wide family photographs,
place the complete image in a broad landscape recess.

Without a photograph, show the couple's names inside the arch
with a single anthurium below. Never substitute unrelated people
or fabricate personal details.

============================================================
14. THE FORMAL LETTER
============================================================

Move from the deep arch to a flat sheet of cotton paper. Use
a slim vertical indentation beside the formal greeting. Place
family information, invitation wording, guest name and ceremony
details in the order expected by existing event conventions.

Stack long family names on small screens. Collapse absent fields
and their separators. Let the sheet grow naturally. Keep silk,
shadows and marble veins out of the text area.

============================================================
15. THE DATE AND COUNTDOWN
============================================================

Set the day large on one side of the original seam and the month,
year and time on the other. Stack on narrow screens. Use real
localized text and existing event timezone helpers.

Place the countdown beneath a fine bronze rule. Allow three-digit
day counts and long labels. Check immediately before, at and
after the event. Avoid hydration shifts and per-second screen
reader announcements. Keep the event date visible after expiry.

============================================================
16. THE CEREMONY PROGRAMME
============================================================

Treat the schedule like an engraved directory. Align the time
to a narrow left column and let event titles wrap on the right.
On small screens stack time above title. Use a fine inset mark
for each supplied event. Preserve the customer's order and words.

A light accent may travel along the rule as the section returns.
Keep all information visible without animation. Never invent
ceremonies or assume what an unfamiliar title means.

============================================================
17. EXCLUSIVE GALLERY — THE SLIDING SCREEN
============================================================

Build a working architectural screen on a horizontal brass rail.
Guests slide the screen to uncover the next photograph behind it.
One image stays still on the back wall while the foreground print
moves like a rigid panel. The changing seam is the interaction.

AT REST
Show one large photograph with a narrow preview of the next
print behind the right edge. Give the seam a visible bronze grip
and a localized instruction. Use a stable aperture so controls
stay in place across different image proportions.

DRAG TO REVEAL
Let the guest drag the grip left. Move the outgoing panel by
the same horizontal distance and uncover the stationary image.
Keep a thin contact shadow at the moving edge. Once the guest
passes roughly one third of the width, settle to the next image.
Otherwise return to the previous resting position. Reverse the
mechanism for Previous. Never stretch or warp either photograph.

CONTROLS
Provide visible Previous, Next and All Photos buttons. Each
button advances exactly one photo or opens the index. Make
the entire experience usable without dragging. Show localized
position such as 3 / 12 or ៣ / ១២. Disable unavailable actions
at the ends. Never autoplay, loop unexpectedly or advance from
vertical scroll.

DIRECT ACCESS
Open a compact thumbnail index for long collections. Selecting
a photo brings it into the aperture and closes the index.
Keep order stable. Load current and neighboring photos first.
Use an instant change under reduced motion.

FULLSCREEN
Tap the photo away from the grip to enlarge it. Support swipe,
keyboard navigation, visible close, Escape and focus restoration.
Return to the last viewed photograph and the same page position.

EDGE CASES
Omit empty content while retaining the gallery preview anchor.
For one image use a single mounted photograph with no rail.
For two images make both directions obvious. Keep every photo
reachable if an image fails. Preserve the active index on resize,
language changes, scroll re-entry and sheet dismissal.

============================================================
18. TOUCH AND DESKTOP BEHAVIOR
============================================================

Use a grip with at least a 44px hit area. Begin dragging only
after horizontal intent is clear. Allow native vertical panning
and pinch zoom. Prefer scrolling for ambiguous diagonal movement.
Handle pointer cancellation and suppress taps after a drag.

Vertical swipes over the photograph must reach the venue. Never
capture the mouse wheel or pin the gallery. On desktop give the
track more width and keep controls reachable with the keyboard.
A short drag should preview the next image without committing.

============================================================
19. VENUE AND ARRIVAL
============================================================

Use the actual venue name, address, time and supplied photograph.
Borrow the brass rail as a divider above the directions action.
Give the map pin a simple recessed oval reminiscent of the pull.

Keep decorative courtyard scenery separate from venue information.
Use existing map handlers and omit unavailable actions. Verify
long Khmer addresses and one-handed access on a phone.

============================================================
20. RSVP — THE FOLDED PLACE CARD
============================================================

Style the existing RSVP sheet like a folded ivory place card
with an embossed anthurium. Use deep olive for active selections.
Keep labels visible, errors beside inputs and the submit action
reachable with the mobile keyboard open.

Preserve attendance and guest count behavior. Prevent repeat
submission and retain valid input after recoverable errors.
After confirmed success, show a localized message beside a fine
bronze checkmark. Verify focus containment and focus return.

============================================================
21. THE GIFT ENCLOSURE
============================================================

Place a square white QR field inside a pale stone mount. Keep
the complete quiet zone, sharp edges and original proportions.
A silk strip may sit outside the mount. Never draw veins, shadows,
fabric, flowers or animation across the code.

Preserve bank details, payment methods and copy feedback. Test
long names, tab switching and copy failure. Verify scanning with
safe local fixtures. Never initiate a payment.

============================================================
22. THE EMPTY COURTYARD
============================================================

Return to the opening view at dusk with the panels fully open.
The portrait gives way to a quiet view through the arch. Place
the couple's names on either side of a fine line, stacking them
if needed. Add a localized thank-you and one white anthurium.

Leave all guest actions accessible. Never automatically close
the invitation. Let guests return to the selected photograph.

============================================================
23. CUSTOM ICONS AND CONTROLS
============================================================

Draw coordinated SVG icons for rings, calendar, time, location,
directions, gallery grip, index, music, language, RSVP, gift,
copy, confirmation, error, navigation and close. Borrow the
arched top and straight baseline for selected silhouettes.
Check clarity at 20–24px and use generous touch targets.

Use a deep olive bottom bar with ivory labels and safe-area
padding. Keep play and pause recognizable. Reflect actual playback
and failed starts. Preserve customer-selected music. Begin audio
only through permitted guest interaction. Keep KH/EN accessible
without restarting the opening or resetting the gallery.

============================================================
24. KHMER AND ENGLISH TYPESETTING
============================================================

Verify the suggested Khmer name and flag uncertainty for native
review. Follow lib/event-types.ts and existing lang="km",
lang="en", lang-both and lang-sep conventions. Localize every
heading, control, time, date, numeral and photograph position.

Use established Khmer fonts with line height at least 1.6.
Preserve stacked marks and avoid forced tracking or individual
letter animation. Reveal complete lines. Test long names and
mixed scripts. Use a restrained serif for English names and
a clear sans serif for supporting information.

============================================================
25. LENIS AND REPEATABLE REVEALS
============================================================

Use the existing GuestShell and useSmoothScroll integration.
Leave scroll.native unset or false. Start with lerp 0.085 and
wheelMultiplier 0.9. Preserve the shared Motion frame loop,
native touch momentum, reduced-motion bypass and modal pauses.
Never start a second Lenis instance or animation loop.

Inspect components/motion/Motion.tsx. The shared useShow helper
currently uses once: true. Create a design-local repeatable
reveal gated by DoorsOpenContext. Observe stable wrappers, animate
inner details and re-arm only after a complete exit. Keep the
shared defaults unchanged.

On downward entry a line of light travels down the bevel. On
upward entry it travels back. Let the gallery grip catch light
without changing photos. Keep essential text visible. Never
remount forms or the gallery to replay an animation.

============================================================
26. RETURN TO TOP — A FOLD OF LIGHT
============================================================

After the opened portrait fully leaves view, arm a single return
accent. On upward re-entry or a fast jump to the top, a diagonal
band of light moves from the silk hem across the inner edge of
the arch and fades over about 850ms. Keep faces unobstructed.

Disarm after playback. Ignore small reversals, rubber-band bounce,
layout shifts and sheet dismissal. Cancel stale motion on rapid
changes. Never close the panels, move focus, restart music or
reset the photo. Use a still hero with reduced motion.

============================================================
27. FILES AND REGISTRATION
============================================================

Place design code in modules/designs/silk-and-stone/ and artwork
in public/templates/silk-and-stone/. Follow index.ts, Layout.tsx,
Thumb.tsx, Doors.tsx and README.md conventions. Isolate browser
motion and the sliding screen in client files. Keep the manifest
server-readable. Use existing doors, CoverCard, chrome.Bar and
GiftQrFrame hooks. Avoid design-ID checks in shared components
and imports from other designs' private folders.

Update TEMPLATE_LAYOUTS and matching rows in lib/mock-data.ts,
modules/designs/registry.ts, modules/designs/layouts.tsx and
the design README table. Follow the current model for Wedding
and Engagement. Check IDs and migration timestamps. Keep mock
and database rows aligned.

Theme: bg #FAF8F3, fg #282723, accent #38483D, ctaFg #FFFFFF,
layout silk-and-stone.

Preserve data-preview-section markers for card, schedule,
gallery and venue. Verify editor jumps and template switching.

============================================================
28. THUMBNAIL AND RESPONSIVE PERFORMANCE
============================================================

Compose the thumbnail with the panels partially open, a clear
portrait inside the arch, one silk fold and a white anthurium.
Check sm, md and lg in the picker, landing page, preview dialog
and editor. Keep static covers still where required.

Test 320, 360, 390, 430 and 768px plus desktop and landscape.
Check enlarged text, short screens and safe areas. Extend the
courtyard around a readable central column on desktop. Prioritize
the opening and portrait. Defer later art, reserve dimensions,
pause offscreen motion and clean up timers, listeners and frames.

============================================================
29. PROJECT REVIEW AND TESTS
============================================================

Follow AGENTS.md. Never run file-editing or deleting skills on a
dirty tree without approval. Use webapp-testing only on a local
app with synthetic data. After UI changes use unslop-anything
in review mode only. Never use treat, impeccable, fast-anything
or shrink-anything for this task.

Run npm run build and relevant lint, type and project tests.
For backend or security changes including a migration, run
safe-anything . --offline and report High findings.

Test both languages and event types, long names, missing data,
past events, failed images, keyboard use, RSVP errors and success,
QR scanning, music, editor markers and console errors. Test the
rail with 0, 1, 2, 3 and 12 images. Verify cancelled drags, rapid
button presses, direct indexing and fullscreen return.

============================================================
30. SCREENSHOTS AND MOTION VERIFICATION
============================================================

Capture real local browser evidence at 390px.

01  Picker thumbnail and personalized cover
02  Closed marble seam and bronze pull
03  Sliding panels halfway open
04  Settled arch portrait and silk
05  Formal Khmer invitation with long names
06  English engagement invitation
07  Date, countdown and ceremony programme
08  Gallery at rest and halfway through a drag
09  Selected photo, index and fullscreen viewer
10  Venue, RSVP validation and confirmed reply
11  Gift QR and closing message
12  Upward section entry and return-to-top light

Select photo three. Scroll to the venue and return to the top
twice. Check one light pass per trip, repeated section reveals,
unchanged music state and photo three still selected. Test Home,
short reversals, vertical swipes starting on the grip and reduced
motion. Verify one shared Lenis instance per active guest surface
under normal motion. Include desktop and narrow-screen views.
Record the experience when available. Fix and retest issues.

============================================================
31. FINAL DELIVERY
============================================================

Return the local preview route, changed files, artwork sources
and credits, migration status, screenshots, recording if available,
build and test results, applicable High findings and limitations.
Review the final diff against the starting Git status. Preserve
unrelated work. Identify anything unverified.

Complete implementation and refinement within the authorized
scope. Begin by checking for existing Silk & Stone work.
```
