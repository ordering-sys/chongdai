# Golden Harvest — One Day in the Rice Fields

**Motion priority.** Scrolling is the sun. The invitation begins before dawn and ends at sunset, and scrolling up runs the same day backwards from any point. The photo gallery is a palm-leaf mat that unweaves by itself as guests scroll, in both directions. Nothing has to be tapped after the opening, and it must look finished on a phone and on a 1920 px screen.

**Copy the entire prompt below into Claude Code or Codex.**

```text
PROJECT: Chongdai
TEMPLATE NAME: Golden Harvest
SUGGESTED KHMER NAME: រដូវច្រូតកាត់មាស
DESIGN ID: golden-harvest
TEMPLATE IDS: harvest, harvest-engagement
PLAN: Premium
EVENT TYPES: Wedding and Engagement
CREATIVE THEME: One day in a Cambodian rice field, dawn to sunset
SIGNATURE FLOWER: Golden sunflower, with ripe rice stalks
SIGNATURE OPENING: The Sun Comes Up
SIGNATURE FRAME: Hand-woven palm leaf with a rattan-bound edge
SIGNATURE GALLERY: The Unweaving Mat
RETURN TO TOP: The Wind Across the Field
SIGNATURE CLOSING: The Last Sheaf
SCROLLING: Shared Lenis for wheel input, native touch momentum

============================================================
01. CREATIVE MISSION
============================================================

Build and verify a complete bilingual invitation for Chongdai.
It is still dark in the shade of a small field shelter. The
couple's portrait hangs from its bamboo beam in a woven frame.
Outside, a thin line of gold lies on the horizon. The guest
taps it. The sun comes up, light runs across the wet rice
towards them, and the couple's faces come out of the shade.

The rest of the invitation is that one day. The guest walks out
into the rice, reads the letter in the morning, the date near
noon and the programme after it, sees the photographs in the
afternoon, and looks back at the shelter as the sun goes down
behind it.

Scene titles are internal direction. Guests see the couple's
real wording. Never suggest that the couple or their families
are farmers, and never invent a story, ceremony or blessing.

============================================================
02. PRIORITY NOTE — A FILM THAT RUNS BOTH WAYS
============================================================

What the guest sees depends only on where the page is. The same
position must look the same when reached from above and below.
Scrolling down moves the day on. Scrolling up takes it back,
starting from the exact frame on screen, without a jump. A guest
who stops halfway should be looking at a composed picture.

Hold two scenes on screen while they play: the first morning
and the sunset. The gallery is the third. Everything between
them scrolls normally with quieter movement.

The opening plays once, after the first tap. Photographs show
themselves. Tapping is only for the full-screen view and for
the guest's real actions. Never hijack the wheel, snap the page,
restart the music, reset the reply form or change its values.

============================================================
03. PROJECT SCOPE
============================================================

Read CLAUDE.md, AGENTS.md, modules/designs/README.md,
modules/designs/types.ts and the relevant installed guides in
node_modules/next/dist/docs/ before coding. Check git status,
existing designs, artwork, registrations and migrations.
Complete existing Golden Harvest work in place, or create the
design once. Preserve identifiers.

Three finished designs already solve parts of this film. Read
their README files for the method, never import their files:
  lavender-chateau   pinned scenes, camera, full-width desktop
  autumn-serenade    a gallery that plays itself, reversible
  emerald-dynasty    one light travelling through the page

Compare this prompt with docs/golden-harvest-prompt.md at the
start and again before finishing. Follow the saved file if they
differ, and say what changed.

Other designs may still be uncommitted. Leave their files alone,
and take care in shared registration files. Do not commit, push,
deploy or apply migrations.

============================================================
04. WHAT MAKES IT DIFFERENT
============================================================

Khmer Heritage already ends on a sugar palm against a golden
sunset over paddies. Angkor Dusk owns temples at dusk. Autumn
Serenade owns copper leaves and warm brown rooms. Golden Harvest
must not look like any of them.

Its own signs are these:
  - A cool start. The first screen is blue, not gold.
  - A low camera, at the height of the rice, in the field.
  - Over and under. Every made object is woven or bound.
  - Shadows that swing and shorten as the day passes.

Gold is a colour the light brings. It is strongest at sunrise
and sunset, and pale through the middle of the page. Never lay
one orange filter over everything. No glitter, gold foil, bokeh,
burlap, mason jars or rustic wedding stock props.

============================================================
05. A TRUE CAMBODIAN LANDSCAPE
============================================================

The Cambodian lowland is flat. Show level paddies divided by low
earth dikes, a wide sky, a far line of trees and a few sugar
palms at uneven distances. The main rice harvest falls around
the end of the year, when many weddings are held.

Image tools often return Bali or northern Vietnam for "rice
field". Reject terraces, karst hills, conical hats and volcanoes.
Leave out people, animals, temples, monks and any sacred object.

Useful Khmer search words: ត្នោត (sugar palm), ខ្ទម (field hut),
ចង្អេរ (winnowing tray), កន្ទេល (woven mat), ក្រមា (krama).

Treat rice with respect. Never scatter it as litter, and never
show it trodden on. Show no sickle, knife or cut stubble in
close-up: a blade does not belong on a wedding invitation.

============================================================
06. PALETTE AND THE COLOUR OF EACH HOUR
============================================================

Before dawn blue    #26344A
Mist                #C9D2D2
Rice paper          #FBF2DC   template background
Straw               #EBD6A3
Ripe rice           #E2AE3C
Sunflower           #F4B51E
Harvest bronze      #875410   template accent
Palm leaf           #6B6A3A
Deep palm green     #3E4B2A
Bamboo brown        #5B3A22
Bark ink            #3B2A14   template text
Last light          #D98659

Text pairs that pass: ink on rice paper (12.3), bronze on rice
paper (5.7), white on bronze (6.4), ink on straw (9.6), rice
paper on dawn blue (11.3), rice paper on palm green (8.4).
Ripe rice and sunflower yellow fail on paper (1.8): use them
for light, petals and grain, never for text or thin icons there.
Bronze on straw is 4.4: large text only.

Check contrast at the brightest and darkest moment of each
scene. Never tint, darken or warm the couple's photographs once
the opening has finished.

============================================================
07. FIRST SCREEN AT 390PX
============================================================

From top to bottom:
  - The shelter's bamboo beam and the edge of its palm-leaf
    roof, dark and close, like the frame of a stage.
  - The woven frame on two palm-fibre cords, in shade. The
    portrait is only just visible.
  - The horizon with its thin gold line, sugar palms in
    silhouette, mist over still water.
  - Names, event title and date in rice paper on the blue, then
    the guest's personal greeting and the opening label.

The whole lower scene is one accessible button with a visible
label. Reuse the shared wording ចុចដើម្បីបើក / "Tap to open".
Keep language and music buttons separate from it.

Let long names wrap. On short screens give up roof and sky
first, never the names, the label or the tap area. A phone on
its side needs its own arrangement.

============================================================
08. THE SUNFLOWER AND THE RICE
============================================================

Check the list of taken flowers in modules/designs/README.md.
Sunflower (Helianthus annuus) was free when this was written.
Add it to the list. Use licensed real photographs, cut out:
one open flower from the front, one from three-quarters, one
bud with its leaf, and three separate petals.

Rice (Oryza sativa) needs real photographs too: three ripe
panicles with different curves and one leaf blade. The weight
of the grain bends the stalk. Keep that curve.

One sunflower is tucked into the lower left of the portrait
frame. Two rice stalks cross at the lower right. Neither may
touch a face. Falling petals are sunflower petals, six at most.
Do not repeat flowers in the corners of sections.

As the day passes the sunflower turns a little with the light,
eight degrees at most, with a matching change of shading. A flat
cut-out turned further looks like cardboard.

============================================================
09. ART BRIEFS FOR THE FIELD
============================================================

One field, one camera, four hours. Prepare it in layers so near
things move faster than far things: sky, sun, far trees and
palms, middle paddies with water, near rice, closest stalks.

THE FIELD BEFORE DAWN
Flat Cambodian lowland rice field, seen from inside the shade
of a small field shelter at sitting height, ripe rice in level
paddies, low earth dikes, still water between them, thin mist,
a few sugar palms at uneven distances on a far tree line, deep
blue sky with a narrow gold band on the horizon, natural
documentary photography, no people, animals, buildings, text.

THE SAME FIELD: SUNRISE, NOON, LATE AFTERNOON
Same place, lens and plants. Change only sun, sky and shadow.
If the tools cannot keep the place the same, make one good
picture and grade its layers by hand.

LOOKING BACK AT SUNSET
The opposite view, from the far side of the field. The little
shelter stands small on its posts against the setting sun, long
light across the rice, one low cloud, quiet sky above for names
and a thank-you. The shelter is the subject, not a palm tree.

Make tall (9:16) and wide (16:9) versions of every full scene.
A stretched or heavily cropped phone picture is not a desktop
version.

============================================================
10. ART BRIEFS FOR THE WOVEN THINGS
============================================================

THE WOVEN FRAME
Straight-on portrait frame of flat palm-leaf strips in a tight
twill weave, straw with a few darker strips, outer and inner
edge bound with thin split rattan, small natural irregularities,
soft side light, transparent centre and outside, no text.

THE MAT STRIPS
Eight long, separate palm-leaf strips photographed or rendered
flat, each with its own grain, tone and slightly uneven edge.
The gallery is woven from these in code, so never deliver the
mat as one finished picture.

THE WINNOWING TRAY
Round shallow Cambodian winnowing tray in woven bamboo, bound
rim, seen exactly from above, empty, soft light.

THE BAMBOO STEM
One slim, dry bamboo stem, upright, with clear nodes at natural
spacing, transparent background. It must be able to grow longer
without stretching the nodes.

THE SHEAF
Two rice stalks lying apart, and the same two bound together by
one turn of palm fibre with a sunflower laid across. Same light
as the sunset picture.

============================================================
11. MAKING THE ARTWORK AND CREDITING IT
============================================================

Real photographs under an open licence come first for the field,
flower and rice. Prefer pictures taken in Cambodia, and write
down where each one was taken. Do not reuse Khmer Heritage's
palm photograph. Woven objects may be photographed, or modelled
and rendered as Emerald Dynasty's stone was. Do not draw weave
as flat SVG lines: it looks like a computer pattern.

Put cut-outs on dawn blue and on rice paper and look for halos.
Light must come from the same side on every object in a scene.

Keep sources, scripts and large files outside the repository in
D:\chongdai\template-source\golden-harvest-source, with a
README.txt saying where to change what. C: is nearly full.

Record every source, author, licence and change in the design's
README.md. List photos that ask for credit in photoCredits in
modules/legal/content.ts, in both languages. Ship only pictures
the page uses. Finished designs total 0.7 to 1.7 MB of artwork:
stay inside that. Report any missing or unverified asset.

============================================================
12. OPENING — THE SUN COMES UP
============================================================

0.00–0.35s  The gold line brightens under the finger. The mist
            begins to move.
0.35–1.25s  The sun rises from behind the far trees until it is
            clear of the horizon. Water catches it first.
1.00–1.90s  Light runs over the rice from the horizon to the
            shelter, paddy by paddy, and blue turns to gold.
1.75–2.30s  It reaches the frame. The weave lights up strip by
            strip and the portrait comes into its true colours.
2.30–2.70s  The sunflower settles towards the light. One petal
            falls outside the frame. The names take their final
            place.

The sun is a layer behind the trees, so it truly rises from
behind them. Do not fade it in. Its glow is a separate soft
layer, and never whites out a face or a name.

The scene belongs to the page's first section. The shared doors
stay clear and carry only the words and the tap. That way the
portrait that appears is the real one and nothing is swapped at
the end. The settled look is the base CSS. The doors' total time
and the keyframes are one time line: change them together.

A second tap or any key finishes the opening at once, through
skipOpening() in modules/guest/lib/skip-opening.ts. Never wait
for music or decoration. Reduced motion goes straight to morning.

============================================================
13. THE DAY, SCENE BY SCENE
============================================================

FIRST MORNING (held)
Down: the camera leaves the shade, sinks to the height of the
grain and moves between the stalks. Heavy rice heads part to
the left and right, close to the lens. They cross in front of
the view, and behind them is the paper of the letter.
Up: the rice closes, opens on the shelter, and the frame is
hanging where it was.

THE LETTER, MORNING
The shadow of a palm frond lies long across the paper, away
from the words. It shortens and swings as the guest scrolls.

THE DATE, NEAR NOON
The shadow in the winnowing tray is at its shortest.

THE PROGRAMME, EARLY AFTERNOON
Light slides down the bamboo stem from node to node.

THE GALLERY, AFTERNOON (held)
In the shade. The mat unweaves and the photographs appear.

THE VENUE AND REPLY, LATE LIGHT
Shadows are long again, on the other side. The page is calm.

SUNSET (held)
The guest has crossed the field and looks back. The sun goes
down behind the shelter where the day began.

Shadows start on one side in the morning and end on the other
in the evening. That is the clock of this design. Draw them on
their own layer, soft and faint, never as text shadows and
never across a face. The film's hours are only light. They say
nothing about the couple's own event time.

============================================================
14. SCROLL ENGINEERING
============================================================

Use GuestShell's existing Lenis (components/motion/
smooth-scroll.ts). Keep lerp 0.085, wheelMultiplier 0.9, native
touch momentum, anchor jumps, sheet pauses and the reduced-
motion bypass. Never start a second Lenis or change the shared
defaults. The film only reads the position. It never moves the
page or holds the wheel.

Hold a scene with position: sticky inside a taller section. Use
one shared frame loop for the whole design. Read all positions
first, draw afterwards, change only transform and opacity, never
render React from it, and let it sleep when nothing moves.

Without the film everything is still complete. The base CSS is
a finished still page with nothing pinned and every photo clear.
A script switches the film on only when it takes over, and never
for a guest who asked for less motion.

components/motion/Motion.tsx reveals run once (once: true). For
reveals that replay both ways write a design-local one, gated by
DoorsOpenContext. Measure a wrapper that never moves, animate
the layer inside it, re-arm only after it has fully left.

Previews are narrower than the window, have their own scroller
and sometimes a zoom. Size with cqw, not vw, and read the real
scroll container. Parents of a sticky scene use overflow: clip,
because hidden breaks it.

============================================================
15. THE RICE THAT MOVES
============================================================

Wind crosses a field as a wave: one band of stalks leans, then
the next. Build it from a few rows of near rice, each hinged at
the ground, with a delay that grows with distance. Keep it slow
and small. Leaves never bend in place like rubber.

WebGL is allowed for the walk through the rice if it is lighter
than layers. It needs a photograph as fallback, a canvas created
only when the scene is near, and its context released at the end.

Stop all idle movement off screen, in hidden tabs and while a
sheet is open.

============================================================
16. RETURN TO TOP — THE WIND ACROSS THE FIELD
============================================================

Once the portrait has completely left the screen, arm one
accent. When the guest is back at the top, by scrolling or with
the Home key, one wave of wind comes from the horizon to the
shelter. The frame sways on its cords by about one degree and
comes to rest. It lasts about 1.1 seconds.

Play it once per return. Small reversals, bounce, closing a
sheet or the photo viewer, and layout changes never start it.
The sun stays up, the cover stays open, the music continues and
the portrait stays clear. Reduced motion shows the still.

============================================================
17. THE PORTRAIT AND THE LETTER
============================================================

One set of measures drives the frame, its cords and the photo.
The weave repeats, it never stretches, and corners keep their
binding. A cover photo wider than 1.2 to 1 gets a wide frame, so
nobody at the edge of a group is cut off. With no photo, or one
that fails to load, the names hang in the frame over the field.

The letter is rice paper with a narrow woven edge on one side.
Use the app's real fields: both families' parents, the event's
own invitation sentence, the guest's title and name, the couple,
date, time and venue. Leave out empty fields together with their
separators. Let the paper grow with the text, and stack parents
on narrow screens. Khmer on paper is the calmest part of the
page: no texture or shadow behind it.

============================================================
18. THE DATE AND THE COUNTDOWN
============================================================

The winnowing tray lies seen from above, with the day in large
live type in the middle. A single rice stalk stands at its rim
and throws a thin shadow, which turns a little as the guest
scrolls. Keep the shadow off the numeral. Weekday, month, year
and time are clear text beside or below it.

It is an ornament, not a working clock. Use the existing date
and time helpers, Khmer numerals in the Khmer copy, and three-
digit countdowns. Check before, on and after the day. No
hydration mismatch and no announcement every second.

============================================================
19. THE PROGRAMME
============================================================

One bamboo stem runs down the page, and every ceremony stands
at a node. The stem grows as long as the couple's programme.
Nodes keep their shape and the pieces between them stretch by
repeating. Light moves down the stem as each time is reached,
and back up when the guest returns.

Keep the couple's order, times and wording. Long titles wrap
beside the stem. Every line is readable before the light gets
there. If there is no programme, leave out the whole section.

============================================================
20. EXCLUSIVE GALLERY — THE UNWEAVING MAT
============================================================

A mat of palm-leaf strips covers each photograph, woven over and
under. As the guest scrolls, the strips slide apart and the
photo is there: first the upright strips, some upwards and some
downwards, then the cross strips to the left and right. They
come to rest around the picture and become its woven border.

The photograph itself is always whole and still underneath. It
is never cut into strips, bent, scaled or tinted.

PHONE
One photograph at a time in a held scene. The mat opens, the
photo rests, the mat closes, and it opens on the next one. The
picture changes only while the mat is completely closed. Give
each photo about one screen of scrolling. It must be fully clear
for at least half of that. Change the order in which the strips
leave from photo to photo, so that it never becomes a routine.

The last photo leads to one large mat with all the photographs
woven into it as small prints. Every one can be tapped.

WIDE SCREENS
Use the full window. Up to three photographs hang side by side
at their own proportions and open one after another from left to
right. More than three make a second row or a second mat. Every
photo must be large. A phone-width column in the middle of a
1920 px screen is a failure.

BOTH WAYS
Scrolling up weaves the mat again in exactly the reverse order.
Stopping halfway shows a half-open mat, which should be a good
picture in itself.

============================================================
21. GALLERY ENGINEERING AND ACCESS
============================================================

The over-and-under must be real, with a small contact shadow at
each crossing. Moving CSS strips cannot easily do that, because
the pattern would move with them. One 2D canvas over the photo,
drawn from the strip pictures, is the simplest way: for each
crossing draw the strip that is on top there. Limit it to twice
the CSS size, draw only when the position changes, and clear it
when the mat is open. It ignores taps. The photo below is an
ordinary <img> inside a button.

Tap or Enter opens a photo full screen: swipe, visible buttons,
arrow keys and Escape. Closing returns to the same place on the
page with focus on the photo last viewed. A finger that turns
into a scroll opens nothing. Reached with the Tab key, a photo
is scrolled to the moment when it is clear. Show the position as
3 / 6 or ៣ / ៦.

A Premium invitation has up to 6 photos. Design for 1 to 6, and
stay correct with more. With none, leave out the section but
keep its data-preview-section marker. With one, open one mat and
skip the last large one. A photo that fails to load shows a
plain woven mat and never holds up the scene. Keep the host's
order. Load the current and next photo only.

Reduced motion, no script or no canvas: all photographs stand
clear in their woven borders, and nothing is pinned.

============================================================
22. THE VENUE
============================================================

Quiet rice paper, the venue's name and address, one clear button
for directions and the shared map. Use the existing map block
and handlers. The invitation has no field for a venue photo, so
show no building, and never let the painted field pass for the
address. Leave out what the host did not fill in.

============================================================
23. THE REPLY
============================================================

Restyle the shared reply sheet, do not rebuild it. It asks for a
name, whether the guest is coming, the number of people and a
message. Rice-paper sheet, narrow krama check along its top edge
in straw and bronze, bronze for the chosen answer.

Keep labels visible, errors beside their field and the send
button above the phone's keyboard. Keep what the guest typed
after a failed send. After a real success a single rice stalk
bends and settles under the thank-you. The message must be clear
without it. Check the closed and already-replied states.

============================================================
24. THE GIFT
============================================================

The shared sheet shows one KHQR image, the host's note, and save
and copy buttons. Give it a woven frame through GiftQrFrame.
The QR stays on plain white, square, sharp, unscaled and still,
with its whole quiet zone free. No weave, shadow, petal or tint
inside. Scan a screenshot of the finished sheet with a safe test
code. Never start a payment.

============================================================
25. CLOSING — THE LAST SHEAF
============================================================

The guest looks back over the field. The shelter is small and
dark, and the sun goes down behind it. In front, on the dike,
the two rice stalks from the portrait frame lie apart. As the
light goes they come together, one turn of palm fibre closes
round them, and the sunflower rests across the binding.

Couple's names and the localized thank-you stand in the quiet
sky. The last colour is a warm line on the horizon, the same one
the guest tapped at the beginning. Then everything is still.

Scrolling up unties the sheaf and raises the sun. Do not explain
the two stalks in words.

============================================================
26. ICONS, BAR AND MUSIC
============================================================

Draw one family of SVG icons: rings, calendar, clock, pin,
directions, photographs, music, language, reply, gift, copy,
save, success, error, close, previous, next. Rounded ends, one
stroke weight, a small over-and-under crossing where two lines
meet. Check them at 20–24 px and give 44 px touch areas.

The bottom bar is deep palm green with rice-paper labels, a
woven top edge and safe-area padding. The reply is its one
strong button. Nothing in a held scene may sit under the bar,
and every photograph stays clear of it.

The music button is a small round woven tray with a plain play
or pause mark, showing what the audio is really doing. Keep the
host's own song. Never start or restart it from scrolling. No
birdsong or wind sounds. The page is complete in silence.

============================================================
27. KHMER AND ENGLISH
============================================================

Mark every line with lang="km" or lang="en", and use lang-both
and lang-sep as the README explains. Event wording comes from
lib/event-types.ts. Every heading needs both languages. Dates,
times, numerals and photo positions exist in both.

Khmer line height is at least 1.6. Moul is for short Khmer
titles and names, Kantumruy Pro for reading. No letter spacing
on Khmer and no letter-by-letter reveals: show whole lines. Pick
one warm English serif that no finished design uses, with an
open licence. Handwriting fonts are out.

Khmer lines written for this design are not from an approved
source. List them in the README for a native reader, with the
template name first: រដូវច្រូតកាត់មាស means "golden harvest season".
Does it sound natural as the name of a wedding design?

============================================================
28. FILES AND REGISTRATION
============================================================

Code goes in modules/designs/golden-harvest/, pictures in
public/templates/golden-harvest/. Follow the README: index.ts,
Layout.tsx, Thumb.tsx, Doors.tsx and README.md, with browser
code in its own "use client" files. No design-id checks in
shared files. No imports from another design.

Add "golden-harvest" to TEMPLATE_LAYOUTS with its description,
and rows harvest and harvest-engagement in lib/mock-data.ts,
then registry.ts, layouts.tsx and the README table.

Both database rows exist already, in
20261223120000_template_collection.sql, with this name and theme:
  bg #FBF2DC, fg #3B2A14, accent #875410, ctaFg #FFFFFF
Keep them and no migration is needed. If the finished design
changes the name or a colour, write one new, re-runnable file
that updates both rows, as Emerald Dynasty's does. Never edit an
old migration, and do not apply the new one.

Keep the data-preview-section markers card, schedule, gallery
and venue. Editor jumps must land on a finished picture, also
inside held scenes.

============================================================
29. THUMBNAIL AND STILL COVERS
============================================================

The card shows the morning after sunrise: the woven frame with a
clear portrait, one sunflower, a low sun over the rice. The
frame must be recognisable at the smallest size. Check sm, md
and lg in the picker, landing page, preview dialog and editor.
Still covers stay still, and must match the real first screen.

============================================================
30. SCREENS AND PERFORMANCE
============================================================

Check 320, 360, 390, 430, 768, 1024, 1440 and 1917 px, a phone
on its side, a short laptop window and enlarged text. On tablets
and computers the held scenes fill the window from edge to edge,
with the wide pictures. Text keeps a comfortable line length.

Load the first screen's picture and the portrait first. Fetch
later scenes as they come near. Give every image a width and
height. Never keep all four hours of the field in memory at full
size on a phone: two at once is enough. Avoid blur filters and
blend modes on moving full-screen layers. Measure on a slowed-
down phone profile and report the numbers.

============================================================
31. TESTS
============================================================

Test pages use made-up data only. If you need a local route, use
app/harvest-local, keep a copy in the source folder and remove
it from app/ when finished.

Use webapp-testing on the local app only. After UI work use
unslop-anything in review mode only. Do not use treat,
impeccable, fast-anything or shrink-anything. If a migration or
backend file changed, run safe-anything . --offline and report
High findings.

Run npm run lint and npm run build. Close the dev server first.
If the build runs out of memory on this machine, run npx next
typegen and npx tsc --noEmit -p . and say so.

Check both languages and both event types, long and missing
names, no parents, no programme, no venue, past dates, a guest's
personal link, a slow and a broken photo, 0, 1, 2, 3, 5 and 6
photos, tall, wide and mixed photos, keyboard only, reduced
motion, sheets, QR scan, music, editor jumps, reopening the
preview, switching templates, console and hydration errors.

THE FILM
Take the same scroll positions on the way down and on the way
up and compare the pictures. They must match. Reverse in the
middle of the walk through the rice, a half-open mat and the
sheaf. Go to the top twice, once with the Home key, and count
one wave of wind each time. Swipe up starting on a photograph:
the page scrolls and nothing opens. Confirm one Lenis instance.

============================================================
32. RECORDINGS AND SCREENSHOTS
============================================================

Record two real browser films: a phone at 390 px in Khmer and a
desktop at 1920 px in English. Each one opens the invitation,
goes slowly to the end, stops once in the middle of the gallery,
turns back briefly, and returns to the top. The film makers in
D:\chongdai\template-source\emerald-dynasty-source\tools
(reel.cjs, live.cjs, film.py) can be reused. Its README.txt says
how. If recording fails, take timed frames both ways and say so.

Take screenshots of: thumbnail, blue cover with a greeting, sun
halfway up, settled portrait, walk through the rice, Khmer
letter with long names, English engagement letter, date tray,
programme, mat closed, half open and clear, the mat of all
photos, full-screen viewer, venue, reply with an error and a
success, gift, sunset, tied sheaf, and the wide gallery.

Look at them yourself. Search for halos, repeating weave seams,
light from two sides, clipped Khmer marks, controls under the
bar, empty screens between scenes, and jumps where the opening
ends. Fix what you find and take those pictures again.

============================================================
33. FINAL DELIVERY
============================================================

Return the preview route, changed files, artwork sources and
credits, migration status, films, screenshots, measured numbers,
build and test results, High findings, the Khmer lines that need
a native reader, and anything unverified or missing.

Say where to look when changing this template later: the code
folder, the picture folder and the source folder. Compare the
final diff with the starting git status and leave unrelated work
as it was.

Finish the design and its refinement within this scope. Begin by
checking for existing Golden Harvest work.
```
