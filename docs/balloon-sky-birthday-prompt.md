# Balloon Sky · ប៉ោងប៉ោងលើមេឃ

**37 · Premium · Birthday / ខួបកំណើត only (`birthday`) · Proposed design and template ID `birthday-balloon-sky`**

**Creative direction locked.** The scenes and interactions below are the implementation baseline. Artwork, motion and device quality remain unverified.

At the rim of a hot-air balloon basket, a child’s birthday begins with a glimpse between two bunches of balloons. The strings slide through little brass guides until the name is clear. Inside the basket, guests can turn a hanging mobile of family photographs.

Khmer Kite follows crossed lines down to a reel and sends photos along the lines. Here the viewpoint stays with the basket and prints turn around a spindle. Butterfly Waltz opens a paper heart onto a wreath and changes photos between wings. Here a straight wicker rail frames the portrait and the balloons stay tied. The recent Deco Soirée brief also uses a vertical reveal, but its lift opens to a crowd. This ride ends with the small soundless detail of a slack rope touching grass.

Birthday has wording, an editor form and one-name publish checks. The picker lists category labels and filters catalog rows, and there is no Balloon Sky row yet. Birthday remains outside EVENT_TYPE_IDS. Category and field migrations exist in source, with deployment unverified. This brief includes the remaining release checks.

```text
PROJECT  CHONGDAI
TASK  IMPLEMENT BALLOON SKY / ប៉ោងប៉ោងលើមេឃ
PLAN  PREMIUM
EVENT  BIRTHDAY / ខួបកំណើត / birthday ONLY
PROPOSED DESIGN AND CATALOG ID  birthday-balloon-sky
STATUS  PLANNED · CHECK REGISTRATION AND DATABASE BEFORE IMPLEMENTATION
CREATIVE DIRECTION  LOCKED · PRESERVE THE SCENES AND INTERACTIONS

ART DIRECTION FOR IMPLEMENTATION
Keep the guest’s attention on one thing at a time. On the closed cover the brightest satin fold points to the pull loop. After release the loop falls into shade and the celebrant’s name occupies the clearest sky. At the portrait, let the brightest detail belong to the photograph. At the album, keep the canopy quiet enough that two faces can be compared. At touchdown, finish on the stitched cake and a readable thank-you.

Preserve the tethered reveal, woven basket, single cloth rabbit, photographic daisy, turning photo mobile with Compare and quilt landing. Keep the existing palette and steady daylight. Leave the space around the name empty. Do not add confetti, extra characters, a second reveal, continuous bobbing or an automatic camera tour. Adjust crops, scale, spacing, lighting and timing to suit real content and device limits.

QUALITY REVIEW BEFORE RELEASE
• Artwork — Put closed, caught, portrait, comparison and landed frames side by side at picker size and at full phone size. The same binding, light direction and quilt stripe should be recognizable across views. Check a long Khmer name and a wide family photo. If decoration attracts attention before the name or faces, quiet it first.
• Motion — Record the opening at normal speed and inspect both catches at quarter speed. Reverse midway through the portrait reveal and just before touchdown. Pause the album at its widest spread. Fix any sliding contact point, jump in scale or obscured face before tuning secondary movement.
• Devices — Show the same journey on an actual iPhone and a budget Android phone where available. Record model, OS, browser, frame timing and input response. Repeat with reduced motion. Label emulator evidence separately and keep unavailable physical-device checks marked Untested.
• Sign-off — Include the frames, recordings and measurement table with the implementation report. Keep unresolved art, accessibility and performance issues visible. The creative lock settles the design choices only.

CREATIVE PRIORITIES
Make “The strings run out” the moment a guest remembers. From a child's eye level behind a wicker rail, tap the satin loop between two crowded bunches. Over 1.6 seconds they rise until the stops catch, pause with the name in clear sky, then settle at the upper corners. Scrubbing back through the first scroll restores that view with no second tap. Keep the knots seated against the guides even in slow motion. Commission a layered, softly sunlit render at twice phone display size with sharp woven edges and room for narrow crops. Inspect the instant the second stop catches at full size and picker scale. Cut stray petals, distant clouds and live highlights first. Reduced motion and the lightest fallback keep the two tethered corners, name and rail still after opening.

01. Draw three recognizable silhouettes
Closed, two unequal lobes meet above a low horizontal rail with a finger loop in the gap. Reading, two upright ropes bracket a tall portrait ending behind the rail, with a generous clear band above for the name. Photos, a T-shaped spar carries two suspended prints at different depths. At desktop width extend the horizon on both sides and keep the central rig within comfortable reading width.

Draw these at 390 × 720 first. Use the numbers as composition guides for a short sample name. Let real content enlarge the space it needs.

CLOSED    The underside of the canopy cuts a shallow arc across the top eighth. Two bunches fill the upper half, one lower than its neighbour. The shape left between their bottoms is a little valley. The greeting sits in that valley. The pull loop hangs just above the basket lip within easy thumb reach. The bottom corners show enough wicker to establish where we are standing.

OPEN      Look through the same valley after the bunches rise. The largest uninterrupted shape is now the sky behind the name. The upper end of each support rope vanishes behind the canopy. Keep the lower ends fixed to the same bindings in both drawings. The near rail is broad enough to show three courses of weave.

ALBUM     Seen from below, the ends of a short turning arm describe an ellipse. Two tiny pairs of clips remain visible against the canopy lining. At the widest point of the turn a guest should see a family diptych with a clear slice of lining between the prints.

Make a black silhouette proof at actual picker size. If the two bunches read as a bow or the rail as a fence, change the masses and the perspective before adding reflections.

02. Establish a birthday at altitude
Use sky blue for distance, lemon on the sunlit envelope panels and pink on the satin ties. Anchor text in deep ink on warm opaque surfaces. Show the scalloped underside of one large hot-air balloon at the top and smaller party balloons at the sides. Keep the family celebration legible without assuming gender, a specific age or a costume.

Build a little world that the guest can locate twice. Through the opening between the cords, far below, show a picnic quilt with one corner turned back, a striped windsock and the round shadow of our envelope. At first these are three marks in a gap between banks of cloud. When the ground comes up at the venue, the turned corner identifies the landing place. The quilt becomes the setting for the thank-you. Never present the illustrated field as the actual address.

Keep the sun fixed. Use the windsock to establish a light breeze toward screen right. A loose ribbon follows it closely, a heavy cord barely responds and the basket stays level. A distant patch of cloud shadow can cross the field once during descent. Keep the light on the guest's photograph unchanged.

Start with sky #BDE6FA at the horizon, #72BDE8 higher up, lemon #FFE27A, pink #F699B4, canvas #FFF9EC and ink #17364D. Check contrast on the composited pixels. Reserve the most saturated pink for the loop so guests can find the opening action immediately. Carry a thin stripe of that same satin through the album clips and quilt binding.

03. Build the opening artwork
Render original latex clusters, necks, knotted cords, stops, brass eyes, loop, wicker and cloud plates separately from one low camera. Light from upper left, with soft transmission through thin latex, darker doubled edges and tiny contact shadows under the brass. Supply an overscan plate for landscape. Check alpha edges against light and dark grounds and avoid baking text or faces into art.

Deliver an exploded drawing with the following order from far to near.

• Sky gradient and a distant bank of soft-edged cumulus. Keep the brightest cloud edge away from the greeting.
• Field, quilt and windsock behind a second, closer bank with a transparent opening. Make the field large enough for the landing crop.
• The inside of the envelope with fabric panels converging above the camera, reinforced seams and light passing through thinner cloth.
• Suspension ropes, the back edge of the basket and each party balloon bunch. Separate front balloons from back balloons where they overlap during lift.
• Live name and portrait, the near rail, its bindings, the brass guides and the daisy. Place the live controls in their own unobstructed layer.

Build the basket as a shallow oval. Show a darker, narrower back rim and a near rim that cuts across the foreground. Bend the horizontal cane around the corners, interrupt it at each upright and let a few fibres catch light. Show a worn smooth patch where the loop rests. Match the vanishing direction of every bracket to the rail. Avoid a repeated flat wicker texture across its top face.

Render a neutral reference with the shadows separated. Inspect at 100% on a phone for pale fringes, doubled contact shadows and a highlight that rotates with the wrong surface. Provide one flattened version of the open rig with an empty text area for devices that cannot composite the layers.

04. Tie a real daisy to the rail
Check the design flower inventory again and reserve an unused common daisy, Bellis perennis. Obtain a licensed macro photograph with a side view and isolated ray petals. Cut around individual tips, match the render's light and tuck the stem beneath a satin knot on the opening rail. Let one loose petal fall along the outside edge on entry. Record creator, source URL, licence, edits and uses in the design README and required attribution in modules/legal/content.ts photoCredits. Document missing rights and use a plain knot temporarily.

Study one flower closely. Preserve the small irregular gaps in its white rays, the warm centre and the green underside at the bend. Use a face roughly the width of the child's cloth paw. Let the topmost ray cross the satin edge so the flower feels tucked in. Turn the knot's lit fold toward the sky. Its reverse should be duller, with a crease where the fabric doubles.

On the first rise a single detached ray can tip edge-on, catch air and settle behind the near rail over about 850 ms. Start it at the fold where it was resting. Keep the bloom attached. Omit loose motion on small previews. At the end, the same flower is still tied to the same corner. Do not turn it into a repeating border.

05. Give the guest the loop
Keep the personalized greeting above the loop on a clear fabric band. Use a real focusable button with localized Open invitation text, visible focus and at least 44 CSS pixels of touch area. Support tap, Enter and Space without requiring a drag. Wait indefinitely for input. Guard repeated taps, retain the shell language and music controls and let guests skip to readable content.

Make the invitation understandable before any movement. Read the event heading, guest greeting and button in that order. Use បើកលិខិតអញ្ជើញ / Open invitation as the visible action after checking the shared wording. Let the satin loop and its label share one hit target. A guest may tap the label with the loop partly below the fold.

After five seconds of waiting the greeting must still be perfectly still and the button ready. After activation give immediate pressed feedback even if the larger layers are decoding. If the art fails entirely, use the same action over a simple sky and rail. Transfer focus to the open invitation heading once. Keep a second activation from restarting the audio or repeating the greeting.

06. Choreograph the Premium doors
At 0–180 ms the loop unfolds and releases two cord cleats. From 180–940 ms the smaller bunch rises first, followed 110 ms later by the heavier one. Keep the strings threaded through fixed eyes as their free tails shorten. Catch the first stop at 940 ms and the second at 1120 ms. Hold the revealed name for 280 ms, then damp one small sideways swing by 1600 ms. Keep each stop below its eye. Match the final door frame to the live page exactly.

Stage a mechanical rehearsal with circles and cords before painting. Tie three small balloons to the left bridle and four to the right. The central loop withdraws a retaining pin. It releases only the short party-balloon tails. The two structural ropes supporting the basket remain loaded throughout.

For each bunch track the bridle knot, guide centre and stop separately. The visible length paid out above the eye must come from the free tail below it. Start with a slight outward bow. As the stop approaches the underside of the guide, straighten the paid-out length. When the stop meets the guide, constrain the bridle to the remaining cord length. Let the lighter latex bodies lean a few degrees around that bridle. Never stretch the cords to create a bounce.

At 600 ms a narrow slit of sky appears. At 940 ms the left tail is spent and the right tail is still moving. At 1120 ms both knots are seated, the loose loop has fallen across the rail and the entire name is readable. Keep the type fixed in the opening behind the moving shapes. For a long name, widen the final gap or lower the text block before starting.

Review the catch at quarter speed from the side of each guide. Reject a stop passing through metal, strings terminating in air, a disappearing tail or a rigid bunch that rotates as a single sticker. Capture the last door frame and first guest frame with identical viewport bars. Overlay them to verify that the rail, eyes and horizon coincide.

07. Make the portrait belong to the basket
Scroll lowers the near rail in the viewport to reveal a centered 4:5 portrait between the suspension ropes. Overlap only the lower margin with the weave. Respect the supplied focal point and use contain when a group would lose faces. Keep the photo itself flat. With no portrait, show the name across the open span and bring the date closer. Never substitute a stock child.

Use two spans of rope spaced about three quarters of the phone width apart. Where they would crowd the picture, run them behind its outer margin. A narrow strip of unbleached canvas behind the print catches a shadow along the lower edge. Place the wicker overlap on this backing only. Keep ears, hair, hats, hands and the bottom of a group picture visible.

For a wide family photograph use a horizontal backing and shorten the space between the name and the rail. For an unusually tall portrait let the whole backing lengthen in flow. Never enlarge a small upload until it looks soft to fill a fixed height. Test an off-centre subject on each side and a group extending to all four edges. Preserve any user-selected crop and the existing source for the full viewer.

A portrait-free invitation gets a deliberate pause. The two ropes diverge around the celebrant's name, the top of the quilt peeks through below and the next line is the actual date. Remove the entire unused picture mount.

08. Set the invitation in two languages
Use EVENT_TYPES.birthday headings ពិធីអបអរសាទរខួបកំណើត and Birthday Invitation with the matching inviteKm and inviteEn. Compose the greeting, invitation line, optional relationship, oneName() celebrant, optional age and hosts using birthdayLines and existing personal-link rules. Omit empty lines and their spacing. Never infer parents, age, birth year or a second name.

Proof these combinations against modules/event-forms/birthday/wording.ts. Brackets below describe data slots and must never appear to a guest.

KM    ពិធីអបអរសាទរខួបកំណើត
      យើងខ្ញុំសូមគោរពអញ្ជើញលោកអ្នកចូលរួមអបអរសាទរខួបកំណើតរបស់
      [relationship if supplied] [celebrant]
      [គម្រប់អាយុ … ឆ្នាំ] [ដោយសេចក្ដីគោរពពី …]

EN    Birthday Invitation
      Please join us to celebrate the birthday of
      [relationship if supplied] [celebrant]
      [Turning …] [With respect from …]

Use these as reading proofs and call the helpers for the actual strings. Check a name alone, a daughter with hosts, a son with an age but no hosts, an unspecified relationship and a grandparent. Let the supplied relationship govern every reference to the person. Keep any number on a decoration independent of age by using no numbered decorations at all. Check host fallback when only one language is filled. No sample guest or relationship may leak into a published link.

09. Protect the name and reading rhythm
Center the largest type on the celebrant, use a medium heading for the date and left-align longer programme and venue copy. Allow extra Khmer leading above and below marks. Render lang="km" and lang="en" lines under .guest-one-lang, using lang-sep and lang-both as appropriate. Localize numerals, dates, times, accessible names and errors. Check language switching halfway through the ride.

At the reference width, try 34–42 px for a short name, 22–26 px for the heading and 16–18 px for body text with the existing project fonts. Check the actual Khmer ink bounds before deciding line heights. Give the name enough leading for stacked marks on adjacent lines. Break at natural word boundaries. Allow extra lines before considering any type reduction.

Test text over the brightest cloud and the darkest canopy shadow. Keep the paper behind long text sufficiently opaque. Avoid tracking Khmer glyphs apart, squeezing words into ribbons or drawing live text into a canvas. Preserve focus and the current section when the new language changes the document height. Verify the phone keyboard leaves the focused reply field and submission controls reachable.

10. Let the world move past the basket
Preserve shared Lenis settings, native touch and a single scroll owner. Derive cloud height, rail offset and rope tension from bounded section progress. During the first viewport move a nearby cloud down roughly a third of the screen while the horizon shifts only a few pixels. Hold still at text blocks. Restore exact geometry on reverse, resize or anchor jumps. Replay small accents on re-entry without resetting the doors.

Storyboard the trip using local progress measured from section bounds. The guest can stop anywhere. The percentages below belong to each transition, independent of reading length.

DEPARTURE   0–20% hold the caught cords. At 20–70% the near rim moves down to reveal the portrait. At 70–100% settle the rabbit's head and let the first cloud edge pass behind the backing.
LOOK OUT    0–35% the backing leaves with normal document flow. At 35–65% the close bank separates from the distant one and exposes the tiny quilt. Hold the field still for the date.
LOOK IN     Let the canvas pocket enter from below with the programme. A stitched binding leads the eye up the next panel to the pivot of the mobile. Hold the pivot fixed relative to its section while the guest browses.
DESCENT     Over the first half let the far field grow gently. In the second half the closer cloud clears the field faster and the windsock becomes legible. Complete this movement before the map action takes focus.
TOUCHDOWN   Keep the ground fixed under the basket from first contact. The final few pixels of travel bend the tether and settle the quilt corner.

Compute each pose from current progress, including the small delayed responses. Avoid accumulating velocity across direction changes. On a fast jump straight to Venue draw the arrived state without playing the journey in a queue. On the way back from Photos leave the mobile index alone. A guest who reverses before touchdown should see the tether still taut.

11. Add one living passenger
Place an original articulated cloth rabbit inside the basket with stitched paws resting on the inside lip. As the rail settles, its weighted head dips once and the ear tips follow about 90 ms later. Pin the paws and show compression at the seam. Keep it below faces and out of the reading column. Use a seated still if the rig is unavailable or motion is reduced.

Make a palm-sized toy with a slightly flattened muzzle, embroidered eyes and two ears of unequal stiffness. Draw neutral, loaded and settled poses from the same camera. Anchor the shoulder inside the basket and hinge each ear at the sewn base. When the first stop catches, the nearer paw compresses the fabric on the rail. When the second catches, a little seam opens into light under the chin. Save the larger nod for the portrait reveal.

At the landing the rabbit appears again at the same binding. Its softer ear settles over the lip as the basket stops. Keep the second appearance quiet enough that a guest reading the thank-you can ignore it. Test the silhouette with the daisy hidden. If the animal requires a floating outline or exaggerated blinking to be seen, simplify the background behind its head.

12. Find the date in open air
Leave a full clear interval between the portrait and a wide horizontal gap in the clouds. Set the local day large with month and year beside it and time immediately beneath. Keep the existing calendar action and event timezone handling. On short screens let the block grow in flow. No moving shadow should cross a digit.

Build the date around one visible gap in the sky. A thin strip of field beneath the numerals gives a sense of height. Place the day in the left third on a wide screen, with the month, year and time on a common left edge beside it. Return to a centered stack on a narrow screen. Keep weekday and date together when the language changes. Use the event's supplied date and time through existing formatters.

The quilt is now just large enough to recognize its diagonal stripe. Let its scale and position change with the ground plane. Pin no tooltip or label to it. A screenshot of this section alone must answer when the birthday takes place without requiring the guest to play anything. Check a late evening time and a month boundary in a browser using a different local timezone.

13. Read the programme on the inner wall
Turn the view toward a stitched canvas pocket. Align supplied times on the left and activities on the right, stacking for narrow widths or long translations. Use individual stitch marks at the seams to separate entries. Keep rows still while reading. Omit an empty programme and never invent cake cutting or games.

Use the upper hem of the pocket as a visual baseline for the programme heading. Angle a few physical stitches around the curve at the corner. Keep the text baseline horizontal. Allow the panel to extend using a quiet stretch of canvas between the hem and the bottom seam. Never scale the weave vertically to absorb extra rows.

With one entry leave a single line of stitching beneath it. With several entries align time baselines to the first line of their descriptions and leave following lines clear of the time column. Test entries with no description, mixed scripts, duplicate times, a very long venue note and more than one screen of events. Follow the saved order. The last row must remain reachable without a nested scroll area.

14. Suspend a family photo mobile
Look up beneath the canopy at a small wooden spar on a vertical swivel. One print hangs broadside near the viewer and a second hangs farther back on the opposite arm, offset enough to reveal its outer edge. A numbered thumbnail strip below identifies every available picture. Match the selected thumbnail to the front print with a raised tab and an accessible current state.

Build the mobile as a small object a family could actually hang in a basket. A wood spindle descends from a reinforced patch in the canopy. A brass washer separates the spar from the patch. Two equal lengths of thread on each end hold a narrow clamp. The top edge of a print disappears by a few millimetres inside the clamp. Keep the washer and clamp edges crisp so the guest can see how the apparatus works.

Compose three proofs at phone width. In the resting proof, one large print owns the middle and the rear print shows a slim edge. In the halfway proof, both prints are fully visible, small enough to compare. In the final proof the new print occupies exactly the original reading area. Keep a constant stage height through portrait-to-landscape changes. Use neutral mats to hold narrow or panoramic pictures at their natural ratio.

The strip below always shows the actual sequence, including the partially hidden rear picture. Give each target a localized position such as Photo 2 of 5 and an explicit selected state. Keep the current item in view by moving only the strip. On wide screens dedicate the extra width to the halfway comparison and keep the controls under the pivot.

15. Turn the spar without twisting the prints
Over 900 ms rotate the spar half a turn around its vertical spindle. Each print hangs from a swivel and stays facing the guest. Project the two ends on opposite elliptical paths, trading apparent size and depth. At the widest separation show both pictures clearly. Swap stacking only there. Let the lower corners lag slightly before settling. Previous turns the other way. For three or more, load the next rear print behind the front at rest, keeping the last good image until decoding completes.

Plan the 900 ms turn in four beats.

0–180 ms      The washer starts turning. Draw the front print slightly away from the viewer and reduce its projected width early enough to clear the other picture.
180–390 ms    Open the distance between the two ends. The rear print approaches the same scale as the departing one. Ease the thread angle outward slightly under acceleration.
390–510 ms    At the centre, slow down for comparison. Put the centres near 26% and 74% of the stage width. Keep each print below 44% of the stage width here. Transfer the foreground order in this clear interval.
510–900 ms    The new picture approaches and the other recedes. Bring the clamps level before the paper stops swinging. Finish with a full, still view for reading expressions.

Drive the arm, thread origins, clamps, shadows and print placement from one angle. A swivel keeps each image upright and correctly oriented even after repeated turns. Use actual depth to place shadows on the backing and vary the distance from the lining. Avoid blur on faces. At 25%, 50% and 75% check that the two threads on each clamp are attached and neither image flips into a mirror view.

For an album with three or more pictures, conceal the rear image surface completely behind the front mat at rest, leaving only its backing edge and clip visible. This is the safe place to exchange the insert. If the next image is still loading, hold that pose. A selection of a distant thumbnail should cost one turn, however many items it skips.

16. Give guests control of the mobile
Changed on 2 January 2027 at the owner's request: the gallery plays by scrolling the page, both ways (`modules/designs/shared/reel.ts`). This replaces "Never scroll the page for a photo", the five-second clock and the pausing rules below. Current behaviour: `modules/designs/birthday-balloon-sky/README.md`.

After five stationary visible seconds advance once, then restart the dwell only after settling. Stop at the last image with Replay. Provide localized Play, Pause, Previous, Next, Replay and direct thumbnail selection. Pause on interaction, scrolling, lost visibility, focus or an open sheet. Freeze at the current angle on Pause. On new selection settle toward the nearest end, then honor the latest target once. Preserve deliberate pauses. Never scroll the page for a photo.

Provide a way to hold the comparison. A localized Compare button when two photos are available moves to the broadside pair and waits. Show both numbered choices under their corresponding images. Choosing either brings that print to the front by the shorter remaining arc. Keep autoplay paused. A keyboard user must be able to make the same comparison without timing a touch. In reduced motion show a still pair with the same choices. On very narrow screens allow a stacked pair in normal flow.

Keep three distinct values in mind during a turn. The last settled picture owns the selected thumbnail. The incoming picture owns the second clamp. The pending choice is the last request the guest made. Commit a new selection only at a settled end. Announce the result once for a manual action. Keep automatic changes out of the live region.

Rehearse these interruptions.
• Pause one third of the way across. Leave every point still. Play continues from that exact pose.
• Choose the outgoing picture while the other advances. Reverse the same angle back to the original resting place.
• Tap three distant thumbnails quickly. Settle the visible pair, discard superseded requests and mount only the last chosen print behind the mat.
• Open a reply sheet during a turn, close it and scroll past. Preserve the paused pose. Resume only when visible and permitted by the guest's last choice.
• Switch away from the tab for a minute. On return there is no backlog of six automatic changes. Restart a full dwell after returning to a settled eligible view.

Use one visibility observer and one cancellable dwell clock. Require the active stage to be in view and page movement to have stopped for about 250 ms. Use the visible print area for short landscape screens where the entire section cannot fit. Leave vertical touch scrolling to the page.

17. Handle every album size
Test zero through six and retain any longer server list. Hide empty gallery and tab. Hang one still print centered beneath the spar without transport controls. For two, exchange the same pair. In reduced motion use a static spar and manual selection with instant changes. Open the selected original in the shared full-size viewer, support keyboard and touch, preserve aspect ratio and restore selection, scroll and focus on close.

Album rehearsals
ZERO    No pivot, heading, wait, empty marker gap or Photos action. The programme binding leads directly into the descent.
ONE     Use the centre hook and two threads. Show the print, its supplied caption and the full-size action. Remove Compare and any count suggesting another print.
TWO     Show the same two prints on opposite hooks throughout. Test comparison from either end and Replay after the second.
THREE   Cycle through an odd count to expose assumptions about which physical arm owns the first image. Verify the rear insert changes only under cover.
FOUR    Jump from first to fourth and back while decoding on a throttled connection.
FIVE    Turn from landscape to portrait during comparison. Recalculate positions from the preserved angle.
SIX     Test all controls, last-item stop, Replay, direct selection and a failed middle image. Retain the host order and keep the failed item reachable for retry.

Open the viewer on the exact picture touched, including either print in comparison. A pinch or swipe inside the viewer must leave the underlying mobile still. On close return focus to an available trigger for the last viewed picture. Preserve the held comparison if the selection stayed in the pair. If a guest viewed another image, settle it in front without starting playback.

18. Bring the venue into view
As the cloud floor clears, widen the ground below into a landing field. Put venue name, address and the existing map action on a steady foreground sign with generous wrapping. Use only host-provided links and directions. Keep the address selectable if an embedded browser blocks the map. Restore the guest's place on return.

Let the windsock pole enter at the far side of the field. Align the foreground sign with the pole but give the address a level baseline. Leave the horizon above the sign so no moving detail runs under its text. Introduce the actual venue name at a larger weight than the directions. Use the existing localized map button with an external-link cue.

Test a venue name alone, an address split across four lines, an available map with no directions and no supplied location at all. Omit empty actions and remove a dead Venue target. With no venue, carry the quilt directly into the guide. Never invent coordinates from the painted scene. Retain any project-supported contact or fallback route exactly as configured.

19. Explain replies and gifts before landing
Place Good to Know / ព័ត៌មានគួរជ្រាប before the closing. Reuse the in-page guide and sheets for Your Reply / ការឆ្លើយតប and optional Gift / ចំណងដៃ. In both languages invite guests to tell the hosts whether they can attend the birthday. Show the actual closed state when replies end. Preserve typed input on retry and announce success only after confirmation.

Write the guide as practical help from the hosts. Put the reply first on a plain area of the quilt, with the second fold reserved for a configured gift. Prefer existing shared translations. Where the design provides its own supporting sentence, proof these pairs with a Khmer reader.

OPEN     សូមជួយប្រាប់យើងខ្ញុំថា តើលោកអ្នកអាចចូលរួមពិធីខួបកំណើតនេះបានដែរឬទេ។
         Please let us know if you can join us for the birthday celebration.
CLOSED   ការទទួលចម្លើយបានបិទហើយ។ សូមអរគុណ។
         Replies have closed. Thank you.

Reuse the project's handling of a previously saved reply. Never treat a personal link as proof of attendance. Check blank input, submitting twice, an interrupted request and replies closing while the form is open. Keep feedback inside the sheet where it can be read and announced. Do not put guest names or reply details in decorative artwork or shared preview images.

20. Keep gifts optional
Use gentle birthday wording in both languages. With no configured QR remove every gift affordance, heading and spacer. With KHQR preserve the quiet zone, contrast, save action and same-phone instructions. Offer a usable image fallback for blocked downloads. Keep guest access separate from the host ledger. Test replies open and closed each with and without QR.

Proof optional supporting copy such as “វត្តមានរបស់លោកអ្នកជាកាដូដ៏មានតម្លៃសម្រាប់យើងខ្ញុំ។” / “Having you with us is a gift in itself.” Keep the functional Gift label and the shared instructions clear. Keep every thread, print, flower and corner shadow outside the square and its quiet zone. Use an unmodified code from the existing source, with a solid background.

Walk the four paths explicitly.
OPEN + QR       Two working guide actions. A guest can save the image, return and reply without losing input.
OPEN + NO QR    Reply occupies the available width. No empty frame or gift mention.
CLOSED + QR     Clear closed state and a working Gift action. Neither state overrides the other.
CLOSED + NO QR  A brief closed explanation leads straight to the thank-you. No dead sheet triggers.

Verify the same result with the bottom bar, the guide and direct sheet entry. Check a failed QR download separately from a missing QR configuration. For a blocked download show the existing same-phone alternative and a clear route back. Never imply a transfer was completed.

21. Land softly and come back
Lower the basket until its base meets the grass. Only then let the tether bow and its loose end rest on the ground. Hold the final view with អរគុណដែលបានចូលរួមអបអរសាទរជាមួយយើងខ្ញុំ / Thank you for celebrating with us. Reverse by taking up the slack before lifting. After a full return to the top give the satin loop one 300 ms twitch. Preserve music, album selection and replies.

Give the landing one final birthday detail. The turned corner of the quilt lifts in the breeze as the basket approaches. It reveals a small stitched birthday cake with a single star on top, made from the same cloth as the rabbit's ear. The basket comes to rest beside it. The binding drops back just far enough to frame the stitching. Keep the star visible in the final still. There is no candle count to conflict with the host's age field.

Draw the final transition in four poses. At entry the shadow is soft and separated from the base. Halfway down it darkens and approaches the wicker. At about 70% the base and shadow meet. From there to the end keep the base planted while a separate mooring line falls onto the grass in a shallow S. The party-balloon cords still pull upward. Keep these three kinds of line visually distinct throughout the invitation.

Leave the thank-you on an undisturbed panel of cloth above the final safe area. Add a small return action at the fold with a localized Back to top label. Trigger the loop's return twitch only after the guest actually reached the landing. With reduced motion keep the stitched cake visible from the start of this section and jump directly to the requested anchor.

22. Shape the Premium controls
Use GuestShell chrome for an adaptive bottom bar. Draw localized Home, Photos, Venue, RSVP and Gift icons as a basket, hanging print, ground marker, checked slip and tied parcel. Mark the active destination with a short stitched underline and semantic state. Hide unavailable actions, redistribute space and clear safe areas. Keep language and music reachable. Start permitted audio only on user gesture and honor mute.

Sketch the bar as a slim canvas binding with a single line of topstitching. Start with five equally weighted icons using a shared stroke, corner radius and baseline. Give the basket a low handle, the print two clips, the venue pin a short pennant, the reply a check and the parcel a flat bow. Test each in monochrome at display size. Let the current section's underline occupy the width of its label. Keep a separate focus ring around the entire button.

Pick the active destination from the section actually reached. A tap on Photos while the page is still moving should cancel the previous navigation cleanly. Opening a sheet should preserve the last reading position. On dismissal keep the triggering item focused and visible above the home indicator. Where space is tight, use existing compact conventions and accessible names. Do not shrink Khmer below readable size.

For music use the host's authorized selection through the shared player. Keep audio state independent of the gallery clock. Test denied playback, missing audio, mute, a language change and returning from the map. The invitation must remain fully understandable in silence.

23. Keep interaction accessible
Use real headings, logical tab order, visible focus, contrast checks and meaningful photo alternatives. Hide scenery from assistive technology. Test Escape, sheet focus containment and restoration, keyboard-only navigation and 200% text. Reduced motion opens directly to settled artwork, stops incidental movement and removes autoplay. Deliver essential content and actions even without advanced animation support.

Try the whole invitation without fine motor control. Open by keyboard, move to the date, choose a photo by number, compare it, open the viewer, close it, visit the venue and submit a test reply. No gesture may be the only way to reach an action. Verify tab order follows the visible language and hidden controls cannot receive focus.

With reduced motion enabled before first load, retain the closed illustration and the explicit open action. Replace the reveal with a single change to the caught-cord composition. During a live change of preference, finish any in-flight page reveal to a readable state and preserve the closest photo selection. Disable parallax, pendulum motion and automatic changes. Switching motion back on must respect a previous manual Pause.

Simulate missing transparency support, unavailable 3D transforms and blocked animation code. Fall back to a static pair of prints or a single centered print with working manual controls. Keep the browser's normal scroll, focus and zoom behavior.

24. Verify Birthday readiness
Read AGENTS.md, the relevant installed Next.js guides and modules/designs/README.md first. Recheck EVENT_TYPES, EVENT_TYPE_IDS, EVENT_FORMS, Supabase EventType and TemplatePicker filters. BirthdaySection and birthdayLines exist. Verify both main names in modules/payments/lib/invitation-checks.ts, optional fields through save and reload, data mappers, purge and activity logging. Check the category and birthday_fields migrations in the target environment. Never assume deployment from filenames.

Inspect the current project again at implementation time. Trace one synthetic Birthday record from picker selection through Editor.tsx, BirthdaySection, saved invitation, payment checks, cover, public view and subsequent edit. The picker builds filter labels from EVENT_TYPES and matches available catalog rows. A Birthday filter can therefore exist before a usable template is available. Check the actual rows, counts, empty state and selection handler.

In modules/payments/lib/invitation-checks.ts confirm formOfTemplate resolves this ID to birthday and checks mainNameKm and mainNameEn. Test each missing separately. Verify parseAge with Khmer digits, Western digits, a blank, 1 and 120, and invalid inputs 0 and 121 against the current helper. Preserve an omitted age through editing and payment. Verify relation and both hosts fields persist without borrowing couple data.

Inspect 20261230120000_event_categories.sql and 20270106120000_birthday_fields.sql together with generated types and lib/data mappings. Identify which prerequisites are confirmed, which exist only in source and which remain unverified. Document any release dependency that cannot be exercised locally.

25. Complete the category release path
Coordinate enabling birthday in supported types and picker data with a valid catalog row. Review privacy wording for children's details, public home, templates and wording pages, sample previews, dashboard, gift export, calendar, checkout, social preview and ended pages for couple assumptions. Use fictional samples only. Keep the category unavailable if prerequisites remain unresolved and list them. Follow PLANS.premium for photo, music, reply, personal link, download, ledger and duration entitlements.

Treat the party as a family event the host controls. Use the existing preview data boundary between sample details and the host's details. Review which values the cover, share card and metadata already expose. Keep personal guest greetings, unpublished uploads and private reply information out of static exports, logs and fixtures. Flag any unresolved privacy text or retention requirement before release.

Check creating a new draft from the Birthday filter, changing between eligible designs, reloading a saved draft and opening an existing couple invitation after the new category is introduced. Reuse established eligibility rules. Never reinterpret a bride or groom as the celebrant. Verify the guest-facing ended page and dashboard title read naturally with one name.

Deliver a short release note separating the design work from category-wide changes. Record who still needs to review privacy wording, which public pages were checked, which prerequisite migrations are confirmed and the order in which the remaining work can ship.

26. Isolate and register the design
Create modules/designs/birthday-balloon-sky/ with its own index.ts, Layout.tsx, Thumb.tsx, Doors.tsx, guest.tsx and README. Keep manifest, Thumb and Doors server-compatible. Isolate interactive clients. Set eventTypes to ["birthday"]. Register TEMPLATE_LAYOUTS and one Premium templates row in lib/mock-data.ts, registry.ts, layouts.tsx, guest-designs.tsx and THUMBS. Update the design table and category status accurately. Avoid cross-design imports, shared ID branches and direct design, registry or layouts imports on public and guest pages.

Use the manifest to supply doors, cover, bar, icons, sheet decoration and QR frame through supported extension points. Keep basket-specific art and motion inside this folder. Document which layer owns the door state, which owns page progress and which owns the gallery clock. A gallery rerender must never remount the page or restart the door sequence.

Verify the guest entry loads only this design. Check the editor, picker, payment and preview surfaces use the registered layout through their existing paths. Keep project styles scoped so ordinary page headings, sheets and another design's bar are unchanged. Record all artwork, original renders, photo licences, export settings and reduced-motion stills in the folder README.

Present the design table entry as Birthday only. Check the thumbnail appears once in the all-design view and once under Birthday when eligible. A Wedding or Engagement filter should never offer it.

27. Protect existing invitations
Recheck live assignments where authorized, migration history, free IDs and positions. Planning number 37 gives no database position. Match theme.layout, plan, event and descriptions to the catalog. Prepare only necessary new SQL, leave it unapplied and tell the user to run it after deployment in dependency order. Never edit applied SQL, reuse another invitation's ID, rename a stored design or disturb existing URLs.

Before preparing SQL compare the proposed ID against template IDs, theme.layout values, fallback mappings and any legacy references. Check the real ordering convention and reserve a free position using the current project practice. If database access is unavailable, identify the position as provisional and supply a read-only preflight for the operator. Do not guess deployment status from a clean source check.

If a matching row already exists, determine whether invitations reference it before proposing any change. Preserve its identity and plan. If a different design owns the proposed ID, document the collision and resolve it without overwriting the owner. Compare the final catalog and SQL values side by side. Include a read-only post-deploy check for the expected single Birthday association and unchanged older rows.

28. Preserve editor and picker previews
Keep data-preview-section markers card, schedule, gallery and venue. Preserve shared dimensions and scaling. Capture both closed covers at 390 × 720 and export 640 px wide WebP to public/templates/openings/birthday-balloon-sky-km.webp and -en.webp. Register PICTURES in shared/OpeningThumb.tsx and MIDDLE in scripts/link-preview-art.mjs. Generate and check link artwork for exposed sample text. Inspect thumbnails and the second-stop frame separately in both languages.

Take the closed opening pictures from the actual localized preview after fonts and critical art settle. Use fictional short details appropriate to the event. Capture clean frames without a cursor, focus ring from automation, loading overlay, browser chrome or active press. Keep the exported aspect ratio of the reference screen. The caught-string image is a separate review artifact.

In the scaled picker check that the loop is obvious, the two bunches remain distinct and the greeting has room. In the editor activate each preview marker before and after changing language. Test absent galleries and programmes through the existing missing-section behavior. Switching sample details to host details should update the composition without replaying the doors on every keystroke.

Inspect generated sharing artwork at the centre and all four edges. Remove sample lettering from the extracted background. Verify the live card uses one celebrant and the correct event heading in both languages. Check an old invitation's share art after running the generator.

29. Check screen sizes and browsers
Use existing live breakpoints and safe areas in both orientations. Test 320×568, 360×800, 390×844, 412×915, 430×932, 667×375, 844×390, 768×1024, 1366×768 and 1920×1080. Check rotation, keyboards, dynamic bars, notches, long names and final control clearance. Target Safari and iOS/iPadOS 16.4+, Android 10+ including budget hardware, Chrome and Edge 111+, Firefox 128+ and recent Samsung Internet. Record oldest available and current versions.

Make each screen size answer a specific question.
320 × 568       Can a long guest greeting reach the loop without clipping? Does the narrow comparison remain usable?
360 × 800       Does the front print clear the bar and show its controls with normal scrolling?
390 × 844       Can the guide knots and held name be seen together after the catch?
412 × 915 and 430 × 932       Do extended cloud edges hide any hard seams when browser bars collapse?
667 × 375 and 844 × 390       Can the guest reach every action when the album is taller than the viewport?
768 × 1024      Rotate during a turn, with a sheet open and with a long bilingual fixture.
1366 × 768 and 1920 × 1080    Extend the field and canopy without enlarging the wicker into a wall. Keep the name over the central opening, the two portrait ropes in sight and the navigation within reach.

On larger screens use the additional field of view to reveal more of the landing site. Keep guest content in the existing central column. Never force the 390 × 720 preview ratio onto a live invitation. Repeat the short-height checks with the keyboard visible. Check the oldest accessible version of each browser family as well as a current release.

30. Budget artwork and recover from failures
Store optimized transparent WebP or AVIF variants under public/templates/birthday-balloon-sky/ and keep editable sources outside delivery. Target under 100 KB per thumbnail, 150 KB per daisy, 350 KB per mobile background, 600 KB per desktop background, 1.5 MB cold initial design transfer and 8 MB total unique Premium art including variants. Report uploads and music separately in actual page traffic. Preserve originals. Prioritize visible doors only, reserve dimensions, defer later art and photos, reuse downloads and release decoded frames. Avoid large video and GIFs. Test slow, interrupted and failed loads with retry, readable details and usable opening.

Draft an export ledger before producing high-resolution art. Example cold opening allocation in decimal KB, subject to measurement.

Sky plate and distant field                 220
Canopy lining and structural ropes          180
Two front and rear balloon groups           310
Rail, fittings, short tails and loop        250
Daisy and attached shadow                    95
Remaining opening decoration                 90
Estimated visible artwork                 1,145

This leaves about 355 KB below the 1.5 MB target for other design-owned initial transfers. Avoid preloading a flattened fallback alongside the layered version. Report which source the browser actually chose. Account for each additional density, language and desktop variant in the complete 8 MB inventory. Keep originals outside public delivery and report generated share assets separately.

Compare WebP and AVIF on the fine cane, pale daisy tips, thin lines, gradients and satin edge. Choose the smallest result that preserves those details on the target device. Avoid decoding every photograph to full camera resolution. Keep working copies for the visible pair and prepare only the next needed insert. Release viewer resources when it closes.

Interrupt the initial sky request, a foreground layer, the next print and the landing plate in separate runs. A missing sky gets a flat fill. A broken cord layer switches the whole rig to its still. A failed print keeps the current photograph and an accessible retry. A failed landing still leaves the guide, thanks and return action.

31. Measure the ride
Target 60 FPS high-end, 45–60 mid-range and 30 lightweight. Adapt to measured frame timing, reducing petals, live blur, shadows and render resolution first. Defer extras on data saver. Suspend offscreen and hidden loops, media and timers. Respect manual pause on return. Aim for LCP ≤2.5 s, INP ≤200 ms and CLS ≤0.1. Record device, OS, browser, viewport, CPU, network, bytes, memory where available, frame times and drops on opening, fast reversal, mobile rotation and sheets. Separate lab results from field metrics and explain budget exceptions.

Use the same fictional album and browser settings for at least three comparable cold runs where practical. Record the median and worst observed cases. Repeat warm to identify caching effects. Include a trace of a guest opening immediately, another waiting five seconds and a third scrolling quickly through the entire page. Identify the actual LCP element in each run.

Profile the two stops catching, the widest point of the mobile, a reversal during descent and opening a sheet over a partially turned print. Record long tasks, frame intervals, dropped frames and any visible input delay. Use local interaction timings as lab evidence. Mark field INP unavailable unless genuine field measurements already exist.

On sustained missed frames first freeze distant scenery, remove glints and use baked shadows. Then replace multiple background layers with the light still and reduce surface resolution. Keep the cords, name reveal and manual controls coherent throughout. Avoid rapidly changing quality during one turn. On data saver skip decorative prefetch and let the currently requested photo take priority.

Run several complete trips and open and close the viewer repeatedly. Check that decoded image memory, observers, listeners and animation callbacks return toward baseline. After hiding the tab verify that no gallery timer advances. Record unsupported memory readings as unavailable.

32. Prove the invitation works locally
Follow current project skill rules. Use webapp-testing only on local fictional data, no production, external sharing or real accounts. Exercise creation, preview, sandbox payment and publication where available, then an old wedding and engagement. Check Telegram, Messenger, Facebook, Instagram, TikTok, LINE and WhatsApp on Android and iPhone where locally possible. Record embedded versus external opening, music, reversal, viewer, RSVP, QR saving, maps and return. Mark unavailable devices and apps untested. Run npm run check:designs and npm run build. Follow the read-only UI review rule and run safe-anything . --offline for backend or security changes, reporting High findings.

Use a local fixture set spanning a bare celebrant, a fully populated invitation, long Khmer marks, long English names, an invitee-specific greeting, a wide group photo and absent optional details. Combine those fixtures with each reply and QR state in both languages. Keep screenshots free of real children's data, payment details and personal links.

For each available embedded browser record the app version, operating system, actual rendering context and whether a return from an external action preserved state. A resized desktop window counts only as a layout check. If local-only rules prevent a device check, report the exact gap. Never send an invitation to another person for testing.

Run the repository's current type, build and design checks after implementation. Compare failures with the starting state. Check an unrelated Premium invitation and a Basic tap cover before and after shared changes. Follow the current instructions for skill use and workspace cleanliness. Do not use an editing review mode. Keep any sandbox payment exercise separate from real charges.

33. Deliver evidence
Supply Khmer and English phone and desktop screenshots plus continuous recordings of opening, the second stop catching, midway pauses, both scroll directions, both mobile turns, interrupted selection, landing and return. Inspect slow motion for detached knots, sliding paws, colliding prints and premature rope slack. Include static fallback and picker views. Rate identity, movement, language fit, browser coverage, loading, performance, navigation, music, focus, four reply/gift states, previews and unrelated-template regressions individually as Pass, Needs work, Untested or Not applicable. Require zero horizontal overflow, clipped marks or broken images. List missing measurements, rights, blocked checks, release work and unapplied SQL.

Deliver a contact sheet with paired Khmer and English frames. Include the closed silhouette, the first stop caught while the second still travels, both stops seated, the portrait, the first view of the quilt, the full programme, both prints broadside, venue, guide and grounded basket. Add one enlarged crop each of a guide, the two clip attachments and the tether touching grass. Include before and after views when revising an existing implementation.

Record two uninterrupted paths on phone and desktop.
A    Wait five seconds, open, stop halfway to the portrait, reverse, continue to the album, pause during a turn, compare, choose a picture, open the viewer, return and reach the quilt. Scroll back to the caught strings.
B    Open with reduced motion, jump by navigation, choose a photo directly, change language, use the map fallback, open a reply sheet, recover from a failed submission and return to the top. Repeat with a missing album and no QR.

For each issue give the affected language, device, steps, expected result, observed result and evidence path. Separate a working local design from a category ready for release. A passing registry check cannot certify the visual timing, device coverage, privacy review or database state. End with the exact work still outstanding.
```
