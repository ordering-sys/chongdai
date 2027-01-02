# Love Express — Two seats by the window

**Premium · Wedding only · រថភ្លើងស្នេហា**

A conductor punches the guest’s ticket. Through the glass, the platform starts to move. A steam engine rounds a bend past rice fields. The couple’s wedding day unfolds as a timetable, with a stop for each part of the celebration. Guests can take a seat by any window to see the photograph waiting there. At night the train pulls away, leaving the guests under the lamps of a private wedding platform.

**What makes this journey different.** Water Moon brings pictures to the guest on ferries. Here the photographs stay in their windows and the guest changes seats. Parisian Letters slides a portrait out of an envelope. Here the ticket stays visible as a punched stub that marks the journey. Butterfly Waltz uses wings to reveal the next print. Love Express keeps adjacent windows visible together so guests can see where they’re going.

## Built on 1 January 2027: what differs from the block below

Where this list and the block disagree, this list is right.

| Part | As built |
| --- | --- |
| Signature scene | After the schedule the view comes up to the carriage window and goes out through it. The whole steam train crosses a high steel bridge over a misty valley, its steam drifts behind, and the view comes in again at another window, into the gallery. The guest's scrolling winds it, both ways. It replaces the mountain tunnel (08, 28). |
| Opening | A close-up of an antique pocket watch beside the couple's ticket, then the conductor's punch, then the sliding doors: about 3 seconds in all. The doors open on misty fields; there is no station platform. |
| Weather | Rain runs down the window over the rice fields, and the sun breaks through while the date is read. |
| Table | Two engraved wedding rings lie beside the personal ticket. |
| Gallery | Between photographs the guest walks along the carriage: near seat backs pass faster than the wall, and the country goes by in the clear panes. **The page scrolls by itself** (19 says it must not): our other Premium galleries do, and any touch, wheel, key or open sheet stops it at once. |
| Farewell | Night falls over the same walkway, the small lit train goes away at the foot of the mountains, and the wedding pavilion stays lit under the stars. |
| The view outside | Real photographs of Vang Vieng, Laos (misty fields, rice fields, a mountain valley, a walkway at sunset), cut into layers that move with the scroll. Only the train, its bridge and the pavilion are 3D. A first version made wholly in 3D looked drawn and felt slow. |
| Schedule | One list without day headings: a schedule item has no day in our data. |
| Large screens | The shared 480 px column with the carriage wall round it, like our other recent designs. |
| Tab bar | Its marker also rests on RSVP and Gift while those parts are read. |
| Sound | An extra switch on the cover, off by default, for the three short sounds of the opening. |

Copy the entire block into Claude Code or Codex.

```text
PROJECT: Chongdai
TASK: Build a new Premium wedding invitation
NAME: Love Express / រថភ្លើងស្នេហា
PLAN: Premium
CATEGORY: Wedding / អាពាហ៍ពិពាហ៍ (wedding) only
PLANNING NUMBER: 27
PROPOSED TEMPLATE ID AND LAYOUT: love-express
SIGNATURE FLOWER: Lily of the valley
MATERIALS: Mahogany, cream ticket stock, petrol blue leather
STATUS: Built (modules/designs/love-express). Its migration is not applied yet.

CREATIVE PRIORITIES

Prioritize the exterior steel-bridge crossing, realistic train physics and premium artwork over extra decorative effects.
At the midpoint the entire train should read clearly against the misty valley, even on a small phone.
Check wheel contact, coach spacing and the perspective of the rails against the photographed landscape.
Reduce rain, reflections and steam density first. Preserve the train silhouette and the view back into the gallery.

01. THE VIEW FROM A RESERVED SEAT

Tell this story from inside a vintage railway carriage. The guest sits still and watches a station clock drift past the window. Later they recognize a matching clock standing still at the destination. Use the change from motion to stillness to signal arrival. Make this a formal invitation to a wedding. Never imply a train journey, ticket purchase, reserved wedding seat or transport service is required.

Route and viewpoint

Begin at a covered platform in early morning.
Stay at seated eye level until the train reaches the wedding.
Let the guests step onto the platform through a change in viewpoint at the closing.
The train leaves them at the celebration. The last light belongs to the venue.
A paper ticket, a mechanical clock and a pair of lit windows connect these scenes.

Keep two kinds of time separate.
The journey from morning to night is an illustration driven by page position.
The actual wedding date and times come exclusively from host data.
Never infer sunset, weather, train connections or a venue’s surroundings from that data.

02. THREE COMPOSITIONS TO DRAW FIRST

Sketch a narrow upright ticket with a bite taken from one edge, a timetable with a strong vertical rule and uneven rows, and a long carriage wall seen through a crop that includes part of the next window. Test all three in monochrome at 320 px wide. Each should be recognizable without flowers, logos or animation. Give the timetable the most reading space. Keep the family text still and quiet.

Composition studies

A. Closed cover
Keep the punched corner and blank die position legible at thumbnail size.
Place the ticket slightly left of the door seam so the seam cannot divide the names.
Reserve one uninterrupted silhouette for the conductor’s hand at the right edge.

B. Programme
Show one short row, one three-line Khmer activity and a second day heading together.
The route rule should read as one continuous line at a glance.
The eye should find the next time before it notices the animation.

C. Album
Show the same two windows at departure, halfway through travel and at rest.
Keep the top rail continuous across all three sketches.
Let the guest predict which way the next seat lies without relying on arrows.

D. Last frame
Draw the platform canopy as a dark diagonal above the small tail lamp.
Leave a warm, still pool of light for the closing words.

03. ONE WEDDING RECORD

Read current AGENTS.md, applicable installed Next.js guides, modules/designs/README.md, types.ts and the guest shell before coding. Trace the wedding template from catalog filtering through creation, validation, editor, link preview and guest rendering. Use eventTypes containing only wedding. Verify the layout never appears under Engagement. Keep existing URLs, shared designs, plan permissions and host data intact. Source limits from PLANS.premium.

Data rehearsal

Make local fixtures for a minimal wedding and a richly populated wedding.
Include a personal invitation with a long greeting and a public link without one.
Exercise a wedding with two programme days and several events sharing a time.
Keep stable host identifiers through sorting, photo edits and language changes.
Use the existing fallback rules for missing names and translations.
Never add passenger numbers, a booking confirmation or a fake fare.
Retain the invitation’s actual share behavior and privacy settings.

04. THE CLOSED TICKET

At 390 × 844 show a pair of carriage doors behind a single upright piece of ticket stock held in a brass clip. In the upper third print សិរីមង្គលអាពាហ៍ពិពាហ៍ or Wedding Invitation using the active language. Place the couple’s names in two flush-left lines with a short joining mark. Below them set the real wedding date in a wide band. Put the personalized greeting and localized open action on the detachable margin. Keep the punch clear of every glyph.

Ticket construction

Use a cotton-stock surface with short visible fibres and a faint letterpress impression.
A vertical perforation belongs only in the detachable margin.
Set one small railway emblem above the date band using two parallel rails joining in perspective.
Keep the paper edge irregular at close range without sacrificing the outer silhouette.
A thin pressure shadow beneath the clip should join the ticket to the door.
At rest the brass handle and light falling on the clip are enough to suggest depth.

At 390 × 720 capture the completely unpunched ticket.
At 320 × 568 prioritize names, occasion and action over the length of the margin.
At 200% text allow the ticket to exceed the viewport without concealing its top.
No action should depend on aligning a finger with the die.

05. TYPE THAT BELONGS ON A TIMETABLE

Use the project’s Khmer display face for names and an upright editorial serif for English names. Use compact tabular numerals for times where supported. Align by the start of each time. Give Khmer marks full vertical clearance and avoid artificial tracking. Use live text throughout. Let long names and greetings enlarge the ticket. On a short landscape screen move the clip and punch to the side, allow vertical scrolling and keep the opening action reachable.

Bilingual typesetting proof

Print the same fixture in both languages before animating any letters.
Use fixed-width digit cells only for truly numeric parts of the timetable.
Allow localized separators and day periods their own flexible space.
Measure date strings after the actual fonts load.
Never split a Khmer cluster across flap blades or trim a name to fit a sign.
Keep an entire time and its activity together in logical reading order.
At high zoom switch narrow time cells to a single static text line.

06. THE CONDUCTOR’S PUNCH

Design an original brass plier mechanism with a visible pivot, two linked handles, opposing jaws and a round die. A cropped uniform cuff and articulated gloved fingers operate it from outside the frame. Show finger joints curling around the lever while the thumb braces the fixed handle. Keep the silhouette legible at phone scale. Use layered original renders with a still punched-ticket fallback. No hovering tool or unexplained hole before contact.

Punch rig and contact

Author the rear jaw, ticket, front jaw, handles and cuff as separate depth layers.
Derive the die centre from the ticket margin after measuring the current layout.
At maximum closure the jaws touch opposite faces of the paper.
Reveal the hole by subtracting a small disc from the stock.
The background visible through it must change when the ticket moves.
Release one paper disc toward the catch tray and let it disappear below the lip.
Leave a slight indentation around the cut edge.

For interrupted opening, resolve directly to the already-punched state.
For unsupported masks, use a second prepared silhouette sharing the exact outline.
Keep a static unpunched cover available before the first activation.

07. DEPARTURE IN REAL TIME

Use the Premium doors contract, one accessible button and the shell’s user-initiated music path. Wait indefinitely until activation. From 0–280 ms align the die with the blank margin. At 280–430 ms squeeze the handles, compress the stock and expose a real circular cutout. At 430–780 ms release the jaws and draw the conductor’s hand away. From 650–1150 ms slide the ticket into a retaining slot, leaving its punched edge visible. From 900–1650 ms part the sliding carriage doors along their runners. From 1450–2450 ms ease the platform into motion. Ignore repeated activation. Never delay access for missing art or sound.

Sound cues and permission

Offer optional original, nonmusical mechanical effects through an accessible sound control.
Default effects to off and keep the host’s music choice independent.
Use a clear bilingual label and expose the enabled state to assistive technology.
A guest who wants effects on the first punch must be able to enable them before opening.
Keep that control outside the main opening button and prevent accidental opening.
Unlock audio only from a guest gesture. Continue silently on denial or decoding failure.

Cue sheet
- 390 ms into opening, a short dry clack at the die contact frame.
- 680 ms, an optional softer spring release with a brief paper rustle.
- At first exterior movement, one distant, short steam whistle if effects are enabled and ready.
- After departure, a low rail ambience bed may rise briefly beneath the exterior view.
- As the train stops, fade the bed to silence before the guest reads the address.
- At the last departure, let the visual tail lamp carry the ending in silence.

Keep the whistle below the foreground music and omit it if the mix feels crowded.
Never queue missed cues to play after a slow download.
Avoid repeating a whistle or punch when changing direction or returning Home.
Pause ambience in hidden tabs, during sheets and in the viewer.
Stop and release effect sources on mute or unmount without changing the music player.
Use original recordings, cleared effects or original synthesis. Document their provenance.
Provide the same visual information with audio disabled.

08. WHAT MOVES OUTSIDE

Keep the interior perfectly steady. Send a near platform post past first, the station clock more slowly and the far roofline almost imperceptibly. Use a common vanishing point and preserve relative distances. An optional station porter lowers a small flag once as the train clears the platform. Animate elbow, wrist and cloth with a slight delay. Avoid repeating figures, camera shake, continuous scenery loops and rapid flashing posts. Settle into a still view for reading.

Locomotive study

Reveal the engine from the passenger window as the line bends around a rice field.
Stage a three-quarter view forward along two connected coaches to the locomotive.
Show a dark boiler, narrow brass rim, connecting rods and a modest headlamp.
Use real depth or a short original rendered sequence for the bend.
Keep the locomotive on the same rails as the passenger carriage.
The foreground window trim stays rigid while the train ahead turns into view.

Mechanical continuity
- Calculate wheel rotation from travelled distance divided by rolling radius.
- Pin the side rod to the crank centres of coupled wheels.
- Keep the piston crosshead travelling on its straight guide.
- Let the connecting rod pivot between crank and crosshead.
- Preserve wheel contact at the rail and consistent motion through the bend.
- On small screens prioritize the moving wheel silhouette over tiny bolt detail.

Steam is a short pressure release with a dense base and a thinning trailing edge.
Drift it away from the driver’s cab and keep it clear of names and photographs.
Use a small set of pre-rendered levels or bounded particles with no full-screen fog.
For reverse scrolling retrace the train position and fade between matching steam states.
On low-power devices use a still locomotive emerging from the bend.

Landscape cuts
- Departure reveals roof trusses, a near post and the receding platform edge.
- At the date, open the scene to flooded rice plots divided by narrow raised paths.
- At the family table, let a line of palms and distant fields move slowly behind the sill.
- After the programme, move through the window to see the full train on a high steel bridge.
- Return through a different carriage window into the gallery, or toward the venue when photos are absent.
- On the way to the venue, exchange the ridges for roofs and a lit station canopy.

Build the panorama in separate depth bands with shared horizon and perspective.
In a sample 100 px of foreground travel, try 32 px for fields and 6 px for ridges.
Review these distances in the real scaled preview before fixing the ratios.
Use a single broad bridge truss shadow instead of repeated rapid stripes.
Never black out text or flash the whole page.

Bridge crossing by local scroll progress
- 0–20%, approach the window until the interior frame moves beyond the screen edges.
- 20–45%, widen the view across the valley until the locomotive and last coach are visible.
- 45–65%, hold the broadside composition as the train crosses the main span and steam trails behind.
- 65–90%, approach a second coach and match its window to the first gallery frame.
- 90–100%, settle inside the carriage with the photograph upright and unobstructed.

Keep the train, bridge and camera on one reversible timeline. Sample each coach along the same track curve.
Match the 3D bridge supports to the scale, light direction and atmospheric depth of the valley photograph.
For reduced motion show a static wide crossing followed by the settled interior.

09. THE JOINERY AND THE LIGHT

Start with mahogany #592F26, warm cream #FFF3D8 and petrol blue #103F49. Use dark petrol lettering on stock and cream labels on leather. Limit aged brass to hardware, rules and active markers. Model directional grain following rails and stiles, rubbed leather on the seat edge, matte paper fibres and small highlights on metal. Keep overhead carriage light constant. Verify contrast on actual composites.

Lighting continuity

Morning puts a cool highlight along the polished rail nearest the window.
At midday move that highlight up to the brass luggage rack.
As the camera returns through the window, warm reading lamps become visible in the glass.
Late afternoon makes the wood grain easier to see at grazing angles.
At the venue, practical lamps take over as the sky cools to indigo.
Night appears only at the farewell, with a few steady stars in the darkest sky.

Interpolate light from measured section positions, including on reverse and anchor jumps.
Keep the printed paper and host photographs colour-stable throughout the journey.
Use small local reflections rather than a tint over the whole invitation.
On phones place the leather seam and brass latch within the visible crop.
On desktop extend the rack and patterned veneer into the side space.
Check that neither a reflected lamp nor a seam reads as an extra control.

10. LILY OF THE VALLEY

Check the current flower inventory and source licensed macro studies or original realistic renders of Convallaria majalis. Show small white bells hanging from one side of an arching stem, scalloped lips and broad parallel-veined leaves. Prepare an upright sprig in a narrow wall vase, a separate leaf and a pressed specimen for the ticket reverse. Keep the vase fastened to the carriage. At departure let only the stem lag a few pixels and settle. Protect fine edges on dark wood.

Botanical detail

Separate stem, bells, leaf and wall-mounted vase for the departure accent.
Give the vase a retaining ring and a small cast shadow on the veneer.
The stem flexes from the vase mouth and the last bell settles slightly later.
Do not animate the flowers continually while guests are reading.
At the closing echo the curve of the fresh stem in a pressed flat silhouette.
Use a different study for the flattened flower so its volume and shadows look plausible.

11. PORTRAIT IN THE FIRST WINDOW

Build a broad train window with rounded upper corners, straight sill and a small latch set into the lower frame. Put the chosen cover inside it, keeping reflections and metal outside the faces. Respect the host crop and use a contained mount for difficult aspect ratios. Set names on a separate enamel plate below. Without a photo show the departing platform through clear glass and keep the names on the plate. Never substitute stock people.

The glass test

Design a shallow double reflection visible only at the top corners.
Keep the frame independent of the uploaded picture’s aspect ratio.
For two people near opposite edges preview the complete image before choosing a crop.
For an exceptionally tall portrait reduce the side trim before reducing the photo.
When loading fails, retain the enamel nameplate and exterior view.
If a replacement cover arrives in the editor, preserve scroll and remeasure the sill.

12. THE DATE ON THE STUB

Bring the punched stub back into view beside the date. Print the full localized date using project utilities and the event’s time convention. Give the day and month different typographic weights. Keep one complete readable date in the accessibility tree. If a countdown is supported, show it on a narrow mechanical counter with stable digits and no repeated screen-reader announcements. Handle elapsed events and stop offscreen updates.

Counter behavior

Keep date and countdown visually distinct from the departure board.
Let the day numeral sit beside a subtle embossed impression of the punch.
Use no invented train number in the remaining space.
When returning from a hidden tab derive the correct remaining time immediately.
Do not run through all missed counter updates.
Expose one stable localized event date to a screen reader.

13. A PLACE AT THE FAMILY TABLE

Below the window, a small writing table holds the formal invitation printed on the reverse of the ticket stock. Use the real guest greeting, shared wedding invitation sentence, couple and available family details. Align the family groups to the same left margin as the timetable. Stack when necessary. Omit absent fields cleanly. Keep this reading interval still, with generous space between family groups and no decorative lettering behind Khmer.

A quiet interval

Make the table surface extend from the carriage wall on two small brass brackets.
Use a shallow raised lip to catch the paper edge.
Leave at least one uninterrupted reading surface between exterior action and the programme.
Let people read at their own pace, even if the entire family letter exceeds one screen.
Preserve the order of host-provided family names in both language views.
Avoid decorative stamps that could look like signatures or official endorsements.

14. THE WEDDING DAY IS THE LINE

Turn the supplied programme into the main route. Use one stop per actual activity, grouped by host-provided day. On a phone give time a narrow leading column, a continuous route rule the middle and the description all remaining width. At large type move the time above the description. A double rule marks a day change. Never invent stops, platforms, departure times or geographic locations. With no programme omit the line and continue directly to the next available section.

Split-flap departure board

Use a petrol enamel header and narrow cream-on-dark time cassettes.
Each time cassette consists of a recessed backing, upper blade, lower blade and hinge line.
Keep activity descriptions printed beside the cassettes and fully readable from first paint.
Only decorate the time that belongs to the row entering the reading band.
Keep a complete stable text value underneath the visual mechanism.
Mark presentation-only blade copies hidden from assistive technology.

For a 360 ms arrival at a stop
- 0–90 ms, release the upper blade and expose its narrow edge.
- 90–220 ms, rotate through the hinge with a short occlusion shadow.
- 220–320 ms, land the lower blade on the correct localized digits.
- 320–360 ms, settle the shadow and leave the time still.

Never cycle through false wedding times or random alphabet characters.
Use the correct time on both faces with different lighting.
On rapid scrubbing resolve directly to the correct time.
For a missing time retain the event description without a dummy cassette.
If day headings are present, keep each heading attached to its first row.

15. PASSING A STOP

As a row crosses the reading band at 45% of the visible guest area, move a brass indicator along the rule to that row. Use measured row centres so tall descriptions get their full travel. Between rows interpolate by actual distance. At a pause show a stationary pointer. On reverse retrace the same line. Explain through accessible labels that this indicates reading position, independent of the real current time. Keep every row readable simultaneously.

Programme edge cases

Treat two activities with identical times as separate stops in original order.
Use the row identifier rather than the printed time as the pointer destination.
With only one activity show one fixed marker and no dangling line.
For many activities update only visible and adjacent mechanisms.
When the route reverses halfway through a flap, map its angle back to row progress.
At rest no blade may obscure a digit.
For reduced motion print a static board with a clear current-row marker.

16. THE SCROLL CONTRACT

Use shared Lenis settings with one scroll owner, native touch, keyboard, wheel and anchor jumps. Derive carriage position from the guest container, including the scaled editor. Recalculate after font load, resize, orientation and content changes. Re-entering a section may repeat a small latch movement. Never replay the punch, reset music or lose typed replies. Cancel stale frame work and release listeners and observers.

Scene positions

Measure ticket exit, window sill, date stub, first and last programme rows, gallery, venue and closing.
Build a sorted list of anchors that are actually present.
Interpolate the exterior and lighting between those surviving anchors.
When neither programme nor gallery exists, transition directly from the table to arrival.
If space is short, use the wide bridge still between the nearest available sections.
Do not insert empty scrolling distance to make every shot fit.
For an editor jump calculate the final scene before painting the new viewport.
When sheets close, restore the previous visible section and measured progress.

17. THE OBSERVATION CARRIAGE

Build an exclusive gallery called Window Seats. Give each supplied photograph a permanent numbered window in one continuous carriage wall. Below it draw a compact overhead seating plan with a central aisle. Each selectable seat corresponds to exactly one picture in host order. Keep labels explicitly about photographs. The map controls the album only. Use a localized accessible name such as “View photo 3 of 6” and a raised seat back for the current choice.

Seat plan geometry

Draw a top-down carriage with an entrance at one end and a slim centre aisle.
Place numbered seat shapes in pairs along the aisle, one per real photograph.
Use one numbering system in the plan, the active window and the full-size viewer.
With an odd number, leave the final unmatched place empty without drawing a disabled seat.
A selected seat shows a raised back and outline plus a localized current-photo label.
Keep the plan visible while changing windows without pinning the page.
On a very short screen place it directly below the print in normal flow.
For keyboard input use standard buttons and a clear focus ring.
Changing selection must never pull focus away from the guest’s control.

A guest should recognize their location even halfway through a transition.
Repeat a small matching seat numeral on the metal plate under each sill.
Use a visible next-window edge only when a real next photo exists.
At the end let the carriage wall terminate in a reading lamp.

18. MOVING BETWEEN WINDOWS

On phones frame one complete window plus a glimpse of the next jamb. On wider screens show a second view only where the existing column allows. Travel 0–180 ms away from the sill, 180–740 ms along the wall and 740–980 ms back to reading distance. Let the foreground seat backs pass faster than the wall. Keep each print rigidly fixed to its own frame. At midpoint two windows share the view. Keep foreground objects below faces. For distant jumps pull back to the seat plan and approach the selected window directly to avoid racing through intermediate images.

Camera rehearsal

A nearby move follows a shallow curve down the aisle.
At lift-off pull back just enough to expose the stitching of the nearest seat.
At 25% bring the next window jamb into clear view.
At 50% align the common divider with the centre of the mount.
At 75% remove the departing print from the primary reading area.
At rest align the destination window with its seat plate and return to neutral scale.

Use the same camera model for Previous with the travel direction reversed.
For a direct jump from seat 1 to seat 6, show the plan indicator moving to 6.
Briefly widen the composition, relocate under the foreground partition and settle.
Never sweep four full-resolution photos past the guest at high speed.
Keep the outgoing picture available until the incoming one has decoded.
No perspective transform may stretch a face or crop the settled image.
When a device cannot sustain depth layers translate a flat strip of fixed windows.

19. AUTOMATIC TOUR

For two or more photos begin only after at least 60% of the gallery is visible and scrolling has rested for 500 ms. Hold each settled window for five seconds. Advance one seat, end at the last and offer Replay. Provide localized Play, Pause, Previous, Next and direct seat selection. Never auto-scroll the page. Use a single cancellable clock. Stop for touch, manual selection and keyboard interaction. Respect explicit Play and never undo a manual pause.

Tour state

Track guest intent separately from temporary suspension.
Store the current seat, destination, elapsed hold time and a single motion progress value.
Start a hold only once a successfully decoded print has settled.
A temporary suspension preserves its remaining hold time.
On return, recheck visibility and the full scroll-rest interval before advancing.
Do not count time spent in a hidden tab as viewing time.
Manual Previous, Next and seat selections leave the tour paused.
Replay returns to the first available print and starts a fresh hold.
On reaching the last seat keep that print visible for as long as the guest wishes.
In static previews show a representative seat without running the tour.

20. WHEN THE GUEST CHANGES THEIR MIND

Keep committed seat, destination and travel progress separate. Freeze travel when scrolling, offscreen, hidden or behind a sheet. A selection during travel should start from the visible position without snapping to the old seat. Pause cancels automatic advance and leaves a usable window. Open the actual tapped print in the shared full-size viewer. Restore selected seat, focus and page position on close. Resume automatic travel only when eligible. Reduced motion starts manual and changes views instantly.

Interruption rehearsal

Try a direct seat change at 15%, 50% and 90% of adjacent travel.
Resolve competing taps to the latest valid choice and invalidate older image callbacks.
If the viewer opens mid-travel, suspend the camera before handing over the selected photo.
After closing the viewer, synchronize the highlighted seat with the last viewed photo.
If the host changes the gallery while editing, match the selected photo by stable ID.
If that photo disappeared, settle on the nearest surviving position.
If all photos disappear, remove the stage and clean up its playback work.
Keep touch scrolling available over the image. Never require a horizontal swipe.

21. FROM AN EMPTY CAR TO A FULL ONE

Test zero through six photos against current Premium settings and preserve longer server-provided lists. Zero removes the album and Photos action. One gives a generous observation window with full-size viewing and no seat selector or autoplay. Two shows both seat choices with no duplicates. For three through six verify each destination and wrap the seating plan without shrinking tap areas. Preserve panoramic and portrait images with contained fits. Decode nearby images only. Keep the current print available if a destination fails and offer retry or skip.

Gallery proof sheet

Test each count with both English and Khmer controls.
- 0 photos, no empty panel, navigation gap or running album timer.
- 1 photo, one mounted print with a working viewer and no fabricated neighbour.
- 2 photos, one adjacent move and one return with no looping clones.
- 3 photos, an asymmetric last pair that is still easy to select.
- 4 photos, a complete seating plan and correct traversal in both directions.
- 5 photos, the last seat reachable with large text and landscape orientation.
- 6 photos, a direct first-to-last jump and replay after automatic completion.

Include a panorama, a tall portrait, a group near both edges and a failed URL.
If every image fails provide a quiet retry action and preserve onward navigation.
Measure decoded memory after three return visits to catch retained image layers.

22. ARRIVAL AT THE VENUE

Slow the exterior scenery as the venue enters view. Stop with the station clock framed at the opposite edge from departure. Present the actual venue on an enamel station sign with the full address in a separate readable block. Use only host-supplied map data and existing external navigation. Do not label a wedding venue as a real railway station. Omit absent actions. Keep the address available after a failed map launch.

The private wedding platform

Compose a small covered platform prepared for the couple.
Hang two warm lanterns at different depths beneath a riveted iron canopy.
Place low arrangements of lily of the valley in weighted brass vessels.
Use a narrow cream runner leading away from the train toward an open pair of venue doors.
The clock echoes the departure dial, now motionless in the composition.
Keep its face abstract so guests cannot mistake it for a ceremony time.
Do not invent a photograph or architectural likeness of the actual venue.

Stage the approach by local scroll progress.
- First quarter, ease the roofs and platform edge into the window.
- Second quarter, let the clock move toward the far side of the glass.
- Third quarter, bring the runner and lit doorway into alignment.
- Final quarter, hold the view completely still beside the real address.

Keep the venue sign in normal document flow, including when the address wraps.
If only a location name exists, present it without manufacturing directions.
If the entire venue is absent retain a brief illustrated arrival before the guide.
Remove the Venue action and omit any suggestion that the drawing supplies directions.

23. GOOD TO KNOW / ព័ត៌មានគួរជ្រាប

Place the bilingual guide before the closing, laid out like the information panel above a carriage door. Reuse the existing guide, in-page components and sheets. Under Your Reply / ការឆ្លើយតប explain wedding attendance in the selected language. Preserve open, closed and existing-response states. Show localized validation and errors, retain input after recoverable failures and confirm success only after server acknowledgment.

Reply panel details

Use the actual RSVP terminology so no one confuses attendance with booking a seat.
On the information panel place a short explanation above the existing reply action.
For a closed reply period show the project’s closed state without a dead submit button.
When an existing response can be edited preserve the current workflow.
Test slow submission, duplicate activation, server rejection and successful retry.
Keep the focused field visible above the software keyboard and safe area.
When the sheet closes, restore focus to the initiating action.

24. OPTIONAL GIFT / ចំណងដៃ

Only when the guest QR is configured, include voluntary wedding gift guidance and the shared KHQR sheet. Preserve the full white quiet zone, save action and same-phone instructions in Khmer and English. Keep decorative punched holes outside the code. Remove every gift label, shortcut and empty space when absent. Keep guest access independent of the host ledger. Test open and closed replies each with and without QR.

Gift and reply combinations

A. Replies open, QR present. Show both independent actions.
B. Replies open, QR absent. Show reply guidance and remove the gift area.
C. Replies closed, QR present. Keep the actual closed state and the working gift action.
D. Replies closed, QR absent. Preserve the guide without an empty row of controls.

Use fictional non-payable QR fixtures in testing.
Check the saved image has the complete code and surrounding margin.
For a blocked save provide the existing localized same-phone alternative.
Do not initiate a payment or submit real guest information during verification.

25. THE CARRIAGE CONTROL STRIP

Use manifest chrome slots for a custom petrol leather bottom bar with a thin inset brass runner. Draw original outline icons of a station roof, paired windows, destination pin, checked reply slip and parcel. Localize Home, Photos, Venue, RSVP and Gift using existing translations. Align the active tab with a small punched notch and visible text emphasis. Hide unavailable actions and redistribute space. Keep 44 px targets, safe areas, focus restoration, music and language controls. Avoid confusion between global tabs and photo seats.

Navigation details

Keep the global strip horizontal and the album seat selector spatially separate.
Use the brass runner to show current page section only.
The slot above an action tab should not imply it is a persistent destination.
When a sheet opens keep the last real section marker in place.
Resume section tracking after dismissing the sheet.
With two remaining actions distribute the available width evenly.
With five actions and large text allow labels to wrap while retaining touch height.
Make the last line of the guide and the final Home control fully scrollable above the bar.

26. THE LAST THING LEFT ON THE TABLE

Return to a close view of the carriage writing table at arrival. The brass clip is empty. The ticket now lies reverse-side up with a pressed lily and the host’s closing message. Let a band of platform light come to rest precisely through the original punched hole. Hold the alignment through the change of viewpoint. Use localized wedding thanks without assuming attendance or a gift. Keep the Home action visible above the bar.

Farewell under the stars

Treat the ticket on the table as the foreground of the farewell.
At the end of the guide, match the punched circle to a distant round platform lamp.
Use the lamp as a visual reference while the viewpoint moves onto the platform.
Settle the ticket in the foreground on a small station writing ledge.
Keep the closing words on that stable surface as the train moves away behind it.
No hand, avatar or illustrated couple is required to represent the guests.

Final shot by closing-section progress
- 0–20%, reveal the ticket reverse, pressed bell and small circle of light.
- 20–40%, align the lamp and widen the view beneath the station canopy.
- 40–65%, move the last two lit carriage windows past the platform edge.
- 65–85%, let the single red tail lamp follow a shallow curve into the distance.
- 85–100%, hold the empty line, quiet stars and warm light of the wedding doorway.

Use a few faint stars in fixed positions with no flashing or particle shower.
Maintain the red lamp’s distance from the Home control and any validation messages.
Leave a clearly visible destination light after the train has disappeared.
Make the final frame complete even if the guest reaches it by a keyboard jump.
For reduced motion show the ticket, stars and distant lamp together from the outset.

27. THE RETURN JOURNEY

After a full trip, returning to Home lets the small ticket stub slide 6 px into its clip with a single 350 ms settling motion. Arm this once per completed journey. Reverse the station scenery and route pointer directly from scroll position. Keep the original hole and leave the doors open. Skip the flourish for reduced motion. Test two full journeys and a direct Venue jump followed by Home.

Reverse and replay

On upward scroll restore the departing train along the same curve.
At the station hold the clock on its previous side of the window.
Rejoin the interior at the matched lamp and reverse the landscape anchors.
Turn off decorative accents while the guest is rapidly reversing.
Never play reversed sound, regenerate a fresh ticket or reset the photo tour.
If a guest jumps Home from the very bottom settle on the open first window.
Run the small stub accent once only when the entire return has completed.

28. KEEP THE ILLUSION IN THE AVAILABLE SPACE

Preserve the existing guest column, picker scale and editor boundaries. Extend woodwork and platform perspective into desktop margins without widening the reading measure. Keep the sill aligned across the central and outer art. For landscape phones reduce decorative ceiling height and allow details to flow below the fold. Static previews must show complete names, ticket and action immediately. With missing layers retain a plain printable ticket, timetable and manual photo list.

Artwork delivery by layer

Opening bundle
- Door veneer and runners, blank ticket, clip, punch rig and static silhouette.
- A cropped departure platform with separate post, clock and roof.
- One compact still used when opening motion cannot run.

Middle bundle
- Window surround, leather foreground, daylight exterior and carriage lamps.
- Locomotive bend, field layers, steel bridge, valley photograph and distant ridges.
- Flap mechanism, seating plan vectors and one reusable window mount.

Arrival bundle
- Canopy with practical lights, destination doorway and runner.
- Pressed lily, punched ticket reverse, departing rear coach and night backdrop.

Keep the face of each sign empty in exported artwork.
Reuse compatible material layers across bundles without bundling later scenes on first load.
Use responsive crops instead of a single extremely wide panorama decoded at full size.
For optional clips provide a poster at the same crop and aspect ratio.
When a layer misses its cue, keep the composed still until the next natural transition.

29. CATALOG AND DATABASE

Create modules/designs/love-express/ with index.ts, Layout.tsx, Thumb.tsx, cover, doors, carriage, timetable, gallery, bar and scoped styles. Register love-express in TEMPLATE_LAYOUTS, registry.ts, layouts.tsx and the design README. Add one Premium wedding row to lib/mock-data.ts. Check the picker, editor and server validation for event isolation. Review all migrations including 20270103120000_template_butterfly_waltz.sql and available catalog rows. Verify the ID and a free position independently of planning number 27. Prepare one repeatable timestamped migration for a verified new wedding row. Preserve overrides and existing assignments. Document rollout and rollback. Leave SQL unapplied.

Migration safeguards

Confirm no legacy layout alias or existing row already uses the proposed slug.
Check the current enum, theme keys, sorting conventions and event filters.
Compare the mock row and SQL row field by field.
An existing conflicting ID needs investigation before changing any record.
Never overwrite a host’s template assignment or replace a different design.
Keep deployment instructions distinct from the local fixture setup.
Report any unavailable database checks and leave the production state unclaimed.

30. PREVIEW IMAGES AND CREDITS

Keep data-preview-section markers card, schedule, gallery and venue. Test editor jumps, sm/md/lg cards and scaled picker. Capture the real closed 390 × 720 ticket in Khmer and English. Export 640 px wide WebP files public/templates/openings/love-express-km.webp and love-express-en.webp. Register the base slug in shared/OpeningThumb.tsx PICTURES. Verify formal wedding headings and legibility at picker size.

Keep optimized artwork under public/templates/love-express/. Record source URLs, creators, licensing, original renders, edits, editable file locations and still fallbacks in the design README. Update the flower inventory and required modules/legal/content.ts credits. Flag unresolved rights and placeholders. Use original railway insignia without real operator branding or functional ticket codes.

Capture proof

Use the same fixture and framing for Khmer and English.
Check both WebP files at actual picker size and at full export width.
Confirm the invitation can be identified without reading a tiny decorative mark.
Check that font loading has settled and the die has not already punched the margin.
Include a second internal proof showing the hole after activation.
Keep this extra proof outside the public opening picture set.
List original art and cleared audio separately, including attribution requirements.

31. LOCAL DRESS REHEARSAL

Follow current project rules. Run type, lint and relevant tests. Use webapp-testing locally with fictional data only. In both languages wait five seconds, activate once, check die contact frame by frame, reverse across a tall programme row, pause between windows, jump from first to last seat, view a photo and return. Test map return, reply errors, optional gift, repeated Home, reduced motion and failed scenery. Verify absence from Engagement and check an unrelated design. Record continuous phone and desktop journeys plus stills of the punched ticket, timetable and two-window midpoint. Use unslop-anything in review mode only after UI changes. Run safe-anything . --offline for backend or security changes and report High findings.

Recording plan

Take one continuous phone recording from the closed ticket to the starry departure.
Include a deliberate stop halfway over the bridge and a short reverse into the fields.
Record a desktop journey with a long timetable, a distant seat selection and a venue jump.
Capture one silent run and one effects-enabled run with fictional content.
Verify muted effects stay muted after a language change and a sheet interaction.
Repeat with disabled animation, blocked audio, offline decoration and delayed photo decode.
Check that an unreachable clip does not prevent opening or RSVP access.

Take stills of the punch contact, engine bend, split-flap hinge, full bridge crossing and gallery re-entry.
Compare the same midpoint in both directions. Check for sliding wheels, drifting rails and jumps in coach spacing.
Include the occupied and empty platform from the same camera angle.
Review Khmer line endings as actual screenshots at phone width.
State clearly if a fluent Khmer wording review is still outstanding.

32. ACCEPTANCE AND PERFORMANCE

Profile departure and window travel separately. Drop glass reflections and distant platform layers first under load. Bound the number of decoded windows and keep the active photograph sharp. Apply all eight checks below.

Performance triage

Measure opening transfer before the gallery or destination enters the preload range.
Count optional effects separately and include them in actual network totals.
Compare frame times with steam enabled and with the locomotive still.
Check incoming photo decode during camera travel and three repeated viewer opens.
Observe whether hidden tabs retain moving canvases, timers or active audio nodes.
On a budget device disable steam particles and live reflection layers first.
Next replace the wheel rig with its poster and use flat window travel.
Retain the ticket cutout, real timetable, full-size photos and usable actions at every level.
Report each substitution with the condition that triggered it.

CHECK 1 — Phone and browser compatibility

| Platform | Test target |
|---|---|
| iPhone and iPad | iOS or iPadOS 16.4+ with Safari |
| Android phones and tablets | Android 10+ with a compatible browser, including a budget phone |
| Chrome and Edge | 111+ |
| Safari | 16.4+ |
| Firefox | 128+ |
| Samsung Internet | Recent versions on a compatible device |

Check the oldest available target and a current release where possible. An OS version alone does not guarantee browser support. Recheck [Next.js browser support](https://nextjs.org/docs/architecture/supported-browsers) and [Tailwind CSS compatibility](https://tailwindcss.com/docs/compatibility) when dependencies change. Provide a readable static fallback when advanced animation features are unavailable.

CHECK 2 — In-app browsers

Check Telegram, Facebook Messenger, Facebook, Instagram, TikTok, LINE and WhatsApp on Android and iPhone where available. Record whether the link opens inside the app or in an external browser. Verify the cover, user-initiated music, scroll reversal, full-screen photos, RSVP, KHQR saving, map links and return navigation. Provide a clear fallback when the embedded browser blocks a download or external action.

Follow the project's local-only browser testing rules. Use webapp-testing with fictional data. Never share a link externally or use production or real accounts for these checks. List unavailable device and app combinations as untested. A resized desktop window does not verify an in-app browser.

CHECK 3 — Adaptive animation performance

| Conditions | Target and behavior |
|---|---|
| High-end device | Full effects, target 60 FPS |
| Mid-range device | Reduce secondary effects, target 45–60 FPS |
| Low-end device | Lightweight motion, target 30 FPS |
| Slow connection or data saver | Prioritize the cover and essential details, defer decorative media |
| Older browser | Use supported transitions or a static composition |
| Reduced motion | Show settled scenes, clear photographs and manual gallery controls |

Use observed frame timing and feature support to adapt quality. Reduce particles, live blur, shadows and rendering resolution before sacrificing text clarity, portrait quality or input responsiveness. Pause offscreen video, animation, playback timers and render loops. Suspend visual work in hidden tabs and respect deliberate pauses when the view returns.

CHECK 4 — Storage and loading budgets

These starting budgets cover template-owned assets. Exclude customer uploads and music from these budgets, but include their actual network impact in the page-load report.

| Asset | Target |
|---|---:|
| Thumbnail, per file | Under 100 KB |
| Decorative flower, per file | Under 150 KB |
| Mobile background, per file | Under 350 KB |
| Desktop background, per file | Under 600 KB |
| Initial template assets transferred on a cold load | Under 1.5 MB |
| Complete Premium artwork | Under 8 MB |

Count each unique shipped artwork file once toward the complete artwork budget, including responsive variants. Keep editable originals outside public delivery. Optimize WebP and AVIF at actual display sizes, preserve transparency and leave host originals intact. Reuse assets, avoid duplicate downloads, limit decoded frames and release unused memory. Prefer short compressed clips with posters over large videos or animated GIFs. For an exception, report the measured size, reason and optimization options.

CHECK 5 — Responsive screens and previews

Keep Chongdai's existing guest layout, breakpoints and safe areas. Preserve the picker, editor and preview dimensions and scaling. Test live invitations responsively in both orientations.

| Test view | CSS pixels |
|---|---|
| Small phone | 320 × 568 |
| Standard Android | 360 × 800 |
| iPhone | 390 × 844 |
| Large Android | 412 × 915 |
| Large iPhone | 430 × 932 |
| Landscape phones | 667 × 375 and 844 × 390 |
| Tablet | 768 × 1024 |
| Laptop | 1366 × 768 |
| Desktop | 1920 × 1080 |
| Standard opening preview only | 390 × 720 |

Use the project's 640 px wide WebP export for Premium opening pictures. Check notches, home indicators, dynamic browser bars, on-screen keyboards, rotation, 200% text, long Khmer names and English wrapping. Keep the bottom bar clear of captions and final actions.

CHECK 6 — Loading and failure recovery

Show the cover and usable opening action as soon as possible. Prioritize only the visible opening assets. Reserve media dimensions and lazy-load later photos and animations near the viewport. Use lightweight placeholders. Never block the invitation on a complete gallery or wildlife clip.

Test cold loads, slow connections, interrupted downloads, failed images and unavailable animation features. Keep names, date, location and available actions readable. Offer retry where appropriate and preserve typed replies on recoverable errors. Never show a successful submission before confirmation.

CHECK 7 — Measurements and reporting

| Metric | Target |
|---|---:|
| Largest Contentful Paint (LCP) | ≤ 2.5 seconds |
| Interaction to Next Paint (INP) | ≤ 200 ms |
| Cumulative Layout Shift (CLS) | ≤ 0.1 |
| Animation frame rate | Use the device targets in check 3 |
| Horizontal overflow, clipped Khmer marks and broken images | None |

Record device or emulator, OS, browser, viewport, network and CPU settings. Measure the opening, fast scrolling, mid-scene reversal, gallery transitions and sheet interactions. Report initial transfer, artwork size, memory where available, frame timing and dropped frames. For improvements compare before and after under the same conditions.

Separate local lab observations from real-user field metrics. Report missing measurements explicitly. Do not claim field INP or universal 60 FPS from a local test.

CHECK 8 — Final review checklist

Use **Pass**, **Needs work**, **Untested** or **Not applicable** for each item. Attach evidence and explain exceptions.

- [ ] Distinct visual identity and original gallery behavior appropriate to the plan.
- [ ] Smooth scrolling down and up, mid-scene reversal, reduced motion and manual gallery control.
- [ ] Khmer and English remain readable across the screen matrix with no overflow or clipping.
- [ ] Android, iPhone, desktop and in-app browser coverage recorded with actual versions.
- [ ] Adaptive quality, storage, memory, data use and loading recovery checked.
- [ ] Navigation, music, map links, full-screen viewer and focus restoration work.
- [ ] Good to Know, RSVP open or closed and optional KHQR present or absent tested in all four combinations.
- [ ] Editor, picker, opening previews and an unrelated template checked for regressions.
- [ ] Screenshots, continuous recordings and measured results supplied, with before-and-after comparisons for improvements.
- [ ] Untested devices, blocked checks and remaining issues listed clearly.

33. HANDOVER

Return changed paths, verified wedding ID, catalog position evidence, migration path and unapplied status. Include commands, measured results, screenshots, recordings and the completed checklist. Show the same timetable row approached from both directions and the selected window after an interrupted tour. Identify artwork gaps, licence issues, unavailable devices, failures and unverified behavior. State which still fallbacks were exercised.

Delivery decision

Summarize what guests see on a full-motion phone and on a reduced-motion device.
Show how the album behaves if only one photograph is supplied.
Identify any unverified train motion, sound permission or in-app return path.
List which visual and audio assets are original, cleared, temporary or missing.
Include exact deployment prerequisites without applying the migration.
Keep remaining release work separate from the checks that passed locally.

```
