# Deco Soirée — The floor becomes the invitation

**រាត្រីអាតដេកូ · Proposed Premium · Wedding and Engagement**

The gold lift opens on a jazz trio and a crowded dance floor. As guests scroll, the view rises through the open centre of a crystal chandelier. The dancers part, leaving the couple’s date framed in brass. A mirrored passage leads to a private slide show, and the evening ends on a rooftop overlooking the city.

**How this differs from nearby designs.** Crystal Palace gives guests a wall of photographs. Pearl Sonata lets them pair pictures in a locket. Here a guest can hold one photograph on the screen while cueing another in a preview gate. Love Express moves through a landscape. Deco Soirée connects the ballroom, projection booth and terrace through reflections of the same chandelier.

## As built (January 2027)

The design is in `modules/designs/deco-soiree/` (its `README.md` has the rules and picture sources). Where the brief below and this list differ, this list is right.

- **Kept:** the gold lift, the passage through the chandelier, dancers who part to show the date, the two-lantern gallery with a preview gate, the calla lily, the rooftop with golden fireworks.
- **Left out, as agreed on the sample:** the jazz trio and bandstand, and the mirrored passage.
- **Gallery:** it plays by scrolling the page, both ways. Any touch stops it. A number only puts a photograph in the gate; "Show photo" puts it on the screen.
- **Movement:** still pictures moved by the scroll, not a film. Only the two main dancers have a set of 36 poses, in one picture.
- **Camera:** a small still object on a shelf before the photographs. Nothing to press.
- **Rooftop:** a real night photograph of Phnom Penh behind two sliding doors.
- **Computers:** the shared 480 px column, with the ballroom's walls round it.
- **Opening:** 2.3 seconds. A tap skips it.

Copy the full block into Claude Code or Codex.

```text
PROJECT: Chongdai
TASK: Build a new invitation design
TEMPLATE: Deco Soirée / រាត្រីអាតដេកូ
PROPOSED PLAN: Premium
PROPOSED EVENTS: Wedding (wedding) and Engagement (engagement)
PROPOSED LAYOUT: deco-soiree
PROPOSED WEDDING ID: deco-soiree
PROPOSED ENGAGEMENT ID: deco-soiree-engagement
PLANNING NUMBER: 28
SETTING: A 1920s Art Deco evening party
PALETTE: Black, champagne, ivory
SIGNATURE FLOWER: White calla lily
STATUS: Built. Migration 20270105120000_template_deco_soiree.sql is written and not applied. See "As built" above.

CREATIVE PRIORITIES

Prioritize the passage through the chandelier, believable ballroom choreography and architectural continuity.
Prove the ascent and overhead hold on a phone before spending time on fireworks or secondary effects.
The strongest still shows two figures on opposite bends of a brass inlay and a clear date between them.
Inspect that frame at phone width and full resolution. Check the matching arch in the closed picker image.
Give the dancers weight, a stable shared centre and shadows attached to their shoes.
Use original articulated models or a cleared, purpose-shot performance from matched camera angles.
Cut moving reflections, distant patrons and secondary lamps first when performance falls.
Preserve the overhead composition, readable date and the guest’s control of the show.

01. ONE BUILDING, ONE EVENING

Build a room the guest can recognize from any side.
At its entrance a lift faces a balcony overlooking the dance floor.
Across the floor a stepped arch surrounds the couple’s portrait.
The projection booth sits above a side wall opposite the supper tables.
A recessed bandstand beside the arch holds a piano, saxophone and double bass.
A short mirrored passage leads from the programme stand to the projection booth.
The coat-check counter faces glazed terrace doors. Beyond them the same skyline seen from the balcony fills the view.

Draw a ground plan before making individual backgrounds.
Mark the doorway, balcony edge, two floor arcs, arch, bandstand, passage, booth and terrace.
Draw a vertical section through the floor, open chandelier centre and ceiling recess.
Reserve enough height above the crystal tiers for the overhead camera and a clear view down.
Choose one fixed light high to the left of the arch.
Use the same brass joints, shadow direction and column spacing in every view.
Never mirror a finished scene to fake a reverse angle.

Keep the evening at the same hour throughout.
Let changes of viewpoint and the guests’ attention determine what catches the light.
There is no journey through seasons or progression to sunrise.
Every passage of movement should end with a place to read.

02. PROVE THE SILHOUETTES

Draw these studies at 320 px wide with all decoration removed.

A. A closed lift
Two tall panels meet below a fan-shaped indicator.
A single vertical call button sits beneath a horizontal name plaque.
A stepped lintel cuts a distinctive outline against the wall.

B. A dance floor
Two small asymmetric figures surround a large empty centre.
An outer octagon crops off the sides of the screen.
A pair of curved inlays marks the path around a rectangular date.
Test the crystal ring as a foreground frame. It must leave the date and principal pair visible.

C. A printed programme
One strong left margin carries a long evening menu of events.
Times sit at the end of short leaders. Day changes get a full-width heading only when supported.
A tall outer rule stops at the bottom of the final activity.

D. A projection booth
One large luminous screen floats above a small preview window and a selection dial.
A guest can identify the live picture and the waiting picture by shape and label alone.

On wider screens reveal side pilasters and more floor, preserving the existing guest column.
At high zoom prioritize the reading surface over the amount of architecture in view.

03. HOST DATA AND THE TWO OCCASIONS

Before coding read AGENTS.md, relevant installed Next.js documentation, modules/designs/README.md,
types.ts and the guest shell. Trace the event through picker, creation, validation, editor and preview.
Check the existing door lifecycle, motion preferences, shared sheets and photo selection utilities.
Keep all design-specific rendering inside the design folder.

Use eventType(template.eventType) as the wording source.
Wedding uses សិរីមង្គលអាពាហ៍ពិពាហ៍ and Wedding Invitation.
Engagement uses ពិធីភ្ជាប់ពាក្យ and Engagement Invitation.
Use the correct localized ceremony and invitation sentence on the family panel.
Carry the occasion through guest greeting, guide, confirmation, optional gift and closing.

For Wedding, frame the host’s portrait as the central formal print.
For Engagement, use the same arch with a pair of facing calla stems in the side recesses.
Preserve both hosts’ actual names, family ordering and provided photos in either case.
The performers are decorative ballroom dancers. They never impersonate the couple.
Do not invent a first dance, reception, dress code, table assignment or attendance requirement.
The illustrated evening is compatible with a morning ceremony. Show its real time prominently.

04. THE CLOSED LIFT AT 390 × 844

Use a frontal view with verticals held straight.
Place the fan indicator high enough to be seen above the event title.
A stepped reveal surrounds two brushed gold leaves.
Across the centre suspend a single dark plaque from the fixed surround.
Keep the door seam and reflected highlights behind the plaque.

Order the live content from occasion to couple, date, guest and opening action.
Set the names on separate lines when a join would crowd either script.
Put the call button inside a shallow circular bezel with an upward chevron.
Give it a localized open-invitation label and a generous visible focus outline.
The button activates the opening even when decorative assets fail.

At 390 × 720 crop the outer wall and plinth before shortening the label area.
At 320 × 568 allow the full plaque and call button to scroll into reach.
At 200% text let the plaque grow and shift the indicator upward in normal flow.
Keep the first view settled for at least five seconds and indefinitely until activation.
Never force the guest to time a tap against the moving needle.

05. GOLD LIFT DOORS IN MOTION

Use the shared Premium doors contract and the existing user-initiated music gesture.
Accept one activation by touch, pointer or keyboard. Ignore repeats while opening.
Keep decorative panels out of focus order.

Opening cue sheet
- 0–120 ms, depress the call button and darken its lower bevel.
- 120–820 ms, sweep the fan needle past three illuminated enamel numerals.
- 200–870 ms, move bands of landing light downward through narrow frosted side panes to suggest ascent.
- 720–960 ms, ease the needle to the ballroom emblem as the passing bands come to rest.
- 880–1180 ms, retract the plaque into the fixed lintel.
- 1180–1320 ms, part the meeting edges a few millimetres and expose warm light.
- 1320–2130 ms, slide the rigid leaves fully into their pockets.
- 1870–2440 ms, reveal the balcony rail, bandstand and portrait through the widening gap.
- 2440–2650 ms, settle the highlight on the arch and hand control to the page.

Use decorative Roman numerals I, II and III on the fictional mechanism only.
Finish on a fan emblem. Hide the dial from assistive technology and keep it off the venue directory.
The cabin stays steady while landing lights descend. Avoid camera bobbing or rapidly blinking bulbs.
Keep the added travel inside the opening lifecycle. Never start the scroll-driven dance on a timer.

Move the light strip with the actual gap between leaves.
Keep the panel grain attached to the moving metal.
Accelerate gently, coast through the middle and brake before the end stops.
Never stretch the leaves, rotate them on hinges or let them pass through the fixed arch.
Keep the shared opening duration synchronized with the visible handoff.

If the page becomes hidden during opening, settle to an accessible opened state on return.
For reduced motion show the portrait directly after activation.
Never require music, a video decoder or a finished gallery before opening.

06. LIGHT, METAL AND BLACK LACQUER

Start from ink black #111215, lacquer #1C1B1D, champagne #DDC18C and ivory #FFF7E7.
Use ivory on dark material and near-black on ivory paper.
Reserve intermediate gold values for geometry and test every live label on its final background.
Maintain a visible focus indicator on both light and dark surfaces.

Material studies
- Brushed brass has directional hairlines parallel to the height of each door.
- Polished brass on a handle has a narrow bright edge with a dark reflected band beside it.
- Black lacquer picks up the shapes of nearby columns at a lower contrast than the originals.
- Ivory programme stock shows a pressed edge and opaque reading surface.
- Frosted glass diffuses a lamp without an oversized halo.

Render a crop where all five materials meet.
Check highlights for clipping, black areas for lost structure and shadows for dirty outlines.
Keep reflections dimmer than the object and attach their origins to actual floor contacts.
Remove secondary reflections completely when a still painted value reads better.
Keep host photographs free of sepia filters, film scratches and moving light.

Architectural proof

Use polished black marble at the lift threshold and terrace ledge, with restrained irregular veining.
Keep the dance surface lacquered wood. Show the change in materials at a narrow brass expansion joint.
Align each reflected column with its base. The nearest reflection moves most as the viewpoint rises.
Use depth of field only on foreground crystal edges during approach. Keep live text and photographs crisp.
Bake distant lighting into the architecture and use a common exposure across adjoining views.

07. WHITE CALLA LILY

Check the project flower inventory for existing use and available rights.
Source licensed macro studies or original realistic renders of a white calla lily.
Preserve the rolled edge of the spathe, warm central spadix and clean taper into the stem.
Use one side view, one three-quarter view and a shallow overhead study.

At the door place one tall cut stem in a narrow recess clear of the action.
At the family panel show the flower laid beside the printed programme.
At the closing reveal its stem resting across the coat-check ledge.
Keep each appearance specific to the viewing angle.

Deliver clean transparent layers with a separate contact shadow.
Test the white edge against black lacquer and the ivory page at actual phone resolution.
Avoid mirrored bouquets and repeated flowers marching down both page edges.
If the flower is unavailable, preserve the empty recess and document the missing artwork.

08. THE STEPPED PORTRAIT ARCH

Build a rectilinear arch from three setbacks and a narrow flat crown.
Leave a continuous rectangular photograph inside it.
Keep each step outside the image so the geometry never cuts into hair or shoulders.
Place the host names on a separate baseline beneath the sill.

Start from the supplied cover selection and honor supported focal settings.
For a wide group photograph show the entire image on an inset mount.
For a tall portrait deepen the arch within the available reading column.
For missing media use the open ballroom under the arch and the live names.
Do not substitute stock faces.

Use the same camera height and sill coordinates for the final door frame and first hero frame.
Measure the join at small phone, standard preview and wide desktop sizes.
Check for a duplicate portrait during slow hydration or rapid opening.
If the host replaces the cover in the editor, remeasure without jumping to the top.

09. THROUGH THE CHANDELIER — THE SIGNATURE SCENE

Start on the balcony with the stepped portrait arch directly across the room.
The guest scrolls past the rail, beneath the chandelier and up through its centre.
The camera looks down as the dancers separate to reveal the date in two brass floor arcs.
Keep the date as stable live HTML. No light or crystal may cross the reading area.

Use local scroll progress. A leisurely pass takes about six seconds, entirely at the guest’s pace.
- 0–12%, clear the balcony rail. Establish the principal pair, trio and chandelier in one wide view.
- 12–25%, travel under the outer crystal fringe. A few near prisms catch the bandstand lights.
- 25–35%, rise toward the open centre while pitching down to keep the pair in view.
- 35–48%, pass between the concentric tiers. At 48% the leading hands meet below the aperture.
- 48–58%, clear the top rim and settle into a vertical view. Supporting pairs move to the outer bays.
- 58–68%, the two leads release and follow opposite inlays, uncovering the date.
- 68–82%, hold the complete overhead frame with a quiet centre and a few crystals at the edges.
- 82–100%, align the brass arcs with the printed date below and return to normal reading.

Chandelier construction

Build an open annulus with three stepped brass rings suspended from the outer perimeter.
Route cables and lamp supports outside the camera path. Keep the centre free of a spindle.
Use repeated cut-glass pendants of varying lengths to suggest thousands of facets.
Model a few close prisms with thickness, bevels and accurate facet normals.
Use shared geometry or rendered clusters on middle tiers and a baked silhouette in the distance.
Give selected near facets a restrained, displaced glimpse of the room through the glass.
Let edge highlights change with viewing angle and lamp position. Avoid random sparkle loops.
Use a small prefiltered room reflection for distant glass. Never capture the full room per pendant.
Keep pendants attached to their hooks. Camera movement alone should explain the passing highlights.

Proof the passage from a side elevation before rendering the phone crop.
Check lens clearance, near-plane clipping and the projected inner rim at every sampled height.
At 48% hold the clasp and the crystal highlights completely still when scrolling stops.
At 68% both figures must be legible, with their shoes outside the central date area.
Retrace camera, lights and poses from the same progress value on reverse.
Never trap scrolling or require completion before the guest can reach the programme.

10. BALLROOM CHOREOGRAPHY AND THE JAZZ TRIO

Create two original adult performers in formal evening clothes.
Distinguish their silhouettes with a tailored jacket and a softly pleated skirt.
Use an articulated rig or licensed matched-angle footage with credible anatomy.
Keep their faces small. The action reads through shoulders, elbows, knees and feet.

Block the dance before cloth or lighting work.
Set the floor plane and shoe contact markers in one coordinate system.
Move the pelvis over the supporting foot before releasing the other heel.
Lock each support foot to its floor mark during the weight transfer.
Let the free leg swing through before the next contact.
Use the ball of the foot as the pivot for the turn.

At the meeting pose align the palms at one contact point while preserving separate wrist positions.
Keep the elbows slightly bent and shoulders at natural heights.
Release contact before moving apart. Preserve separation between arms and torsos.
Give the skirt a small delayed turn and damp its movement as the couple settles.
Sample cloth from the same reversible motion as the body.

Inspect at quarter speed from the balcony, the side and directly overhead.
Reject sliding shoes, floating heels, crossed wrists and shadows detached from the body.
Never animate a flattened photograph of a dancer by pulling its corners.

Supporting couples

Stage three additional adult pairs at the perimeter on the full version.
Give each pair its own short path, starting pose and turn radius. Avoid synchronized clones.
Keep a clear lane for the leads and test swept skirt outlines for intersections.
During the ascent let the nearest pair pass behind a column and the others open two diagonal lanes.
At the overhead hold place all supporting silhouettes outside the inner brass arcs.
On smaller devices reduce the supporting cast before reducing the quality of the two leads.

The bandstand

Show an original live jazz trio in a shallow pool of warm light.
The pianist shifts weight toward the keyboard and depresses keys beneath moving fingertips.
The saxophonist supports the instrument on a strap, with fingers resting on the keywork.
The bassist anchors the endpin on the floor, stops a string with one hand and releases it with the other.
Keep the musicians grounded on the same riser with plausible instrument scale and contact shadows.
Use a brief visual phrase during the first balcony view. Settle as the camera rises.
Drive poses from scene progress and stop all work when hidden or offscreen.
The band is visual storytelling. Keep the existing guest-controlled music independent.
Do not add a recorded performance or require sound for any cue.

11. CAMERA AND RENDERING PROOF

Choose an original 3D shot or a short pre-rendered sequence with reliable bidirectional seeking.
Test the most constrained phone before committing to the delivery format.
Use a camera rising on an arc with a stable horizon until the last overhead portion.
Keep the floor centre on the same visual axis as the stepped arch.

Set scale using a consistent tile pitch and door height.
At 35% the distant tiles should appear smaller than the near tiles.
At the overhead hold matching tiles should have matching dimensions.
Avoid an abrupt lens change that makes the pair appear to shrink.

Take reference frames at 0%, 25%, 35%, 48%, 58%, 68% and 100%.
Compare the position of the central floor joint at identical progress from both directions.
If seeking stutters replace the moving camera with a smaller set of composed viewpoints.
Keep a single complete overhead still available before requesting richer motion.
For reduced motion show the arch, overhead still and date in normal flow.
No essential wording is baked into a render.

12. THE DATE AS THE CENTRE OF THE FLOOR

Use existing localized date and time helpers and the event’s time convention.
Give the day a strong central position with month and year on a separate baseline.
Expose one full date in reading order even when visual parts are arranged independently.
Keep the actual start time visible when supported.
Do not turn the decorative lift indicator into a clock.

Reserve space for long Khmer date strings before measuring the dancer positions.
If the full date needs more room, place it immediately under the overhead still.
Leave only a short day numeral in the floor centre and hide that duplicate from assistive technology.
At extreme zoom move the entire date below the image.

If an existing countdown is enabled, place it in a narrow stationary plinth.
Stop offscreen updates and derive the correct value when the tab becomes visible.
Use the existing event-day and elapsed states without negative values or repeated announcements.

13. THE FAMILY PROGRAMME

Move from a symmetrical floor to an asymmetrical ivory folio.
Use a narrow black binding on the leading edge and a place for the calla stem at the foot.
Give the family invitation a long uninterrupted interval of stillness.

Use shared guest personalization, host family groups and ceremony wording.
Respect the sequence of the host’s names in both languages.
Place the guest greeting above the formal invitation sentence.
Use separate paragraphs for each family on a narrow phone.
On wider views align corresponding family groups only when both remain readable.
Collapse unused space when parents, guest name or translations are absent.

Proof the longest available fictional Khmer fixture before choosing line heights.
Keep diacritics clear of rules and never add tracking to Khmer clusters.
Use a high-contrast serif for English names and plain upright text for practical details.
Avoid decorative initials that could be read as extra host names.

14. AN EVENING PROGRAMME IN PRINT

Use the supplied schedule in host order, including real morning activities.
Treat the printed evening programme as the design reference only.
Place the activity first and its time at the end of a short run of fine leaders.
For multi-line activities attach the time to the final line or move it beneath the title.
Use the existing time formatter and preserve all supplied notes.

Group by day only if the current data genuinely contains day information.
Never infer another day from a time going backwards.
For an activity without time omit the leader and retain the title.
For one row omit unnecessary dividers.
For no rows omit the programme and its active navigation target.

Use a single narrow rectangle of lamplight moving down the blank outside margin.
Its position follows the row nearest the reading line and retraces on reversal.
Keep the text itself static. No mechanical flap board, countdown or dancing digits here.
At high zoom drop the leaders and keep the reading order explicit.

15. ONE SCROLL OWNER

Preserve shared Lenis settings, native touch, keyboard scrolling and shell anchors.
Read section positions inside the actual guest container including scaled previews.
Keep the opening on its one-shot clock, the ballroom on scroll progress and the slide show on its own clock.
None may advance the page on the guest’s behalf.

Recalculate geometry after font loading, orientation changes, editor updates and media resize.
Measure only present sections and connect adjacent surviving views directly.
If a guest jumps to Venue settle the ballroom at its final composition immediately.
Avoid queueing earlier scenes or replaying the opening after a route jump.
Clean up observers, timers and frame callbacks on unmount.

When returning from a sheet restore focus and the previous scroll position.
Preserve language, audio, typed reply, selected photograph and paused state.
On a slow device keep scrolling responsive even while a richer frame is unavailable.

16. THE MIRROR CORRIDOR AND PRIVATE PROJECTION BOOTH

A short passage into the gallery

Use the final programme rule as the first upright of a stepped mirror frame.
If the programme is absent, pick up the black binding of the family folio instead.
Begin the passage only when there is at least one gallery photograph.
Keep it in the existing approach to the gallery without adding a separate scroll stop.

- 0–30%, show the first pair of facing bronze mirrors and a reflection of the chandelier.
- 30–60%, follow the central carpet line as repeated arches converge toward one vanishing point.
- 60–75%, settle at a brass bellows camera on a fixed tripod at the end of the passage.
- 75–90%, extend the front standard along its rail. Open each pleat evenly from its hinge.
- 90–100%, the aperture opens to show the first print, framed by the projector screen.

Use two or three progressively dimmer reflected layers to imply an infinite corridor.
Reverse the reflected architecture correctly and keep the carpet anchored to the floor.
Never mirror guest names, controls, photographs or other live content.
Avoid recursive real-time mirror rendering. Use baked views on slower phones.
Keep the camera rear standard fixed and lock all three tripod feet to the floor.
Show a small change in lens reflection at focus. No flash, camera permission or capture of the guest.
The bellows camera is a visual transition into the booth. The projectors handle subsequent pictures.

On upward scroll reverse the corridor geometry while preserving the current live photograph.
On re-entry show that same picture inside the aperture and retain the prepared preview.
If the first image has not decoded, settle on the screen surround and show the existing retry state.
For reduced motion show a static camera beside the booth and omit the travel and aperture animation.

The two projectors

Build an exclusive automatic gallery using two alternating slide projectors.
One projector holds the photograph on the screen.
The second holds a smaller preview of the photograph waiting to go on.
The guest can change the waiting picture without taking the current picture away.

Show the large screen in a fixed stepped recess with an ivory border.
Below it place a labelled preview gate and one accessible action to show the waiting picture.
Offer a shallow arc of numbered slide tabs on a flat black control desk.
Give each tab a real button target with a localized picture number and selected state.
Use an accessible list of thumbnails when the arc cannot fit.
A dial may mirror the selection but must never require a circular drag.

Describe the optical setup as an original theatrical interpretation.
Avoid claims that a particular historical model operated this way.
Use two small lamps beside the gate to indicate live and ready states.
Reinforce each light with labels and shape so colour alone conveys nothing.

17. HOW A GUEST RUNS THE SHOW

Use plain localized words for On screen, Up next and Show photo.
Keep the current image visible while a guest chooses a numbered tab.
Update only the preview gate and pause the automatic tour.
When Show photo is pressed, transfer the ready image to the screen.
Move the old live slide into the vacant gate until the next preview is ready.

Offer two ways to browse.
- Previous and Next show the adjacent host photo immediately when ready.
- Selecting a tab prepares a chosen photograph for a deliberate comparison.

Label both actions clearly and keep them distinct in the keyboard order.
If the chosen tab already represents the live image, retain it without a redundant transition.
Disable Show photo when there is no different ready image.
A tap on the live image opens the full-size viewer for that image alone.
A tap on the preview never opens the wrong picture in the viewer.

Example with fictional fixture numbers
- Photo 1 is on screen and photo 2 is waiting.
- Choose 5. Photo 1 stays visible, 5 appears in the preview and playback pauses.
- Press Show photo. Photo 5 fills the screen and stays there until another action.
- Press Play. Continue from 5 in host order, ending on 6.

18. THE CHANGEOVER IN CLOSE-UP

Build the illusion with two registered beams landing on the same rectangular screen.
Keep all motion outside the actual picture except the short optical dissolve.
Never rotate, stretch or break host photographs into moving fragments.

Use a 900 ms changeover after the destination image has decoded.
- 0–160 ms, a small lever beside the ready gate moves toward its detent.
- 160–310 ms, the second lamp warms and its edge becomes visible on the housing.
- 310–610 ms, blend the projected pictures while maintaining stable overall luminance.
- 610–760 ms, extinguish the outgoing edge light and switch the live indicator.
- 760–900 ms, slide the empty carrier back into position for the next picture.

Place the lever pivot inside its brass collar.
Keep the carrier on two visible runners with a small stop at each end.
Avoid a white flash, black interval, flicker, artificial dust or simulated film damage.
Leave the screen completely clean when a photograph is settled.
For reduced motion switch directly to the decoded image and update the labels immediately.

19. PLAYBACK RULES

With multiple pictures start only when at least 60% of the live screen is visible
and the page has remained stationary for 500 ms.
If the screen is taller than the available view, measure against its visible capacity.
Count the five-second viewing interval only after the current picture has settled.
Use one cancellable clock. End on the last picture and offer Replay.

Provide localized Play, Pause, Previous, Next, Replay, numbered selection and full-size viewing.
Pause automatic movement on user touch, keyboard exploration or manual selection.
An explicit Play action overrides the pause caused by its own activation.
If a different preview is pending, show it first on Play, then continue in host order.
Replay returns to the first available picture and starts a fresh hold.
Never silently loop or modify the document scroll position.

Separate deliberate pause from temporary suspension.
Suspend for scrolling, hidden tabs, offscreen views, active sheets and the full-size viewer.
Resume only when eligible and no deliberate pause remains.
Static thumbnails and reduced-motion visits start with autoplay disabled.
Allow reduced-motion guests to navigate every photo without timing a gesture.

20. INTERRUPTING THE PROJECTORS

Track live ID, waiting ID, requested destination, transition progress and guest intent separately.
Do not commit a photo until it has decoded successfully.
Discard late image callbacks from a superseded selection.
For a rapid run of tab choices prepare only the final requested preview.

On Pause during a dissolve, settle on the visually dominant decoded picture.
At exactly equal opacity use the outgoing image.
Reconcile the indicator and accessible label before accepting a viewer action.
On visibility loss suspend work and restore a clean stable image on return.
Never show a permanent ghosted composite of two faces.

Open the shared viewer from the committed image.
After viewer navigation, synchronize the booth to the last viewed picture.
Return focus to the initiating control and preserve page position.
Keep user-initiated viewing paused after close.
A removed editor photo should resolve to the nearest surviving entry by stable ID.
When no photo survives remove both projectors and release their resources.

21. PHOTO PROOF SHEET

Use the shared gallery list and actual PLANS.premium.maxPhotos.
The current Premium limit is six. Keep any longer server-provided list intact.
Test every supported count in both event types and languages.

- Zero, omit the booth, Photos tab and playback work.
- One, show a single illuminated print with a narrow brass slide label and full-size viewing.
- Two, verify each can be live while the other waits without duplicated thumbnails.
- Three, select the last photo from the first, show it and replay.
- Four, test direct selection against an adjacent Next action before decode completes.
- Five, check uneven tab distribution, large type and the narrowest landscape height.
- Six, run the complete automatic tour and compare the first picture with the sixth manually.

Contain portraits, wide group shots and panoramas without distorting proportions.
Keep the screen size stable between mixed aspect ratios.
Use low-resolution previews and limit full-resolution decoding to active and pending pictures.
If a slide fails, retain the current image and provide a retry or skip control.
If all fail, offer a quiet retry path without blocking navigation to the venue.
Never label a failed download as a successful changeover.

22. THE VENUE DIRECTORY

Let the projection screen recede into a fixed wall directory beside the ballroom exit.
The only large lettering on this directory is the host-provided venue name.
Set the address below it in a plain, selectable block.
Use a short stepped arrow beside the existing localized map action.

Keep actual map coordinates, links and validation in the shared venue path.
Never infer a building floor, room number or travel direction from the Art Deco set.
If there is an address without a link, preserve the text and omit the dead button.
If no venue exists, omit the destination and move directly into the guide.
On returning from an external map retain section position and photo selections.

Check a long Khmer venue name, two-line street address and unavailable external browser.
Ensure the directory stays readable when the full background fails.
Keep all actual directions independent from the decorative lift dial.

23. GOOD TO KNOW / ព័ត៌មានគួរជ្រាប

Set the guide before the closing on a narrow ivory service directory.
Reuse existing in-page components, localized content and shared sheets.
Include Your Reply / ការឆ្លើយតប and optional Gift / ចំណងដៃ.
Let lines wrap into a single column without shrinking the font.

Use wedding language for wedding attendance and engagement language for engagement attendance.
Do not call a reply a ballroom reservation or issue admission credentials.
Respect the existing open, closed and previously answered states.
Keep access to supported response editing where available.
Show the actual closed guidance even when the action is unavailable.

Test required fields, slow submission, failed submission and duplicate taps.
Retain typed values after recoverable errors.
Show confirmation only after the real application confirms success.
Keep the active form field above the keyboard and the focused control visible.
Return focus to the initiating guide item after dismissal.

24. OPTIONAL GIFT AND THE FOUR STATES

Show gift guidance only with a configured guest QR.
Use voluntary, occasion-appropriate wording in Khmer and English.
Keep guest access separate from the host’s gift ledger.
Reuse the existing KHQR sheet, image saving and same-phone instructions.
Keep the quiet zone white and complete with no decorative overlap.
Never apply a metallic filter, texture, shadow or projection effect to the code.

Run this matrix separately for the two events and both languages.
A. Replies open and QR present. Verify independent working entry points.
B. Replies open and QR absent. Keep the reply action and remove every gift reference.
C. Replies closed and QR present. Keep closed guidance and the working gift action.
D. Replies closed and QR absent. Keep the guide without an empty action row.

Use fictional non-payable local fixtures. Never initiate payment.
Verify the saved image remains intact and the fallback is clear when saving is blocked.
Check there is no hidden focusable gift control or leftover separator when omitted.

25. THE LIFT CONTROL PANEL

Use the manifest chrome slots for a custom bottom bar inspired by recessed lift keys.
Build a single slim lacquer panel with one horizontal brass seam.
Draw original outline icons for the stepped entrance, slide mount, map pin, reply slip and gift parcel.
Localize Home, Photos, Venue, RSVP and Gift through existing translations.

The active section key sits slightly deeper and carries a short ivory underline.
Use an outline and text weight as well as colour.
The current destination stays identifiable while a sheet is open.
Keep transient actions visually distinct from persistent section navigation.
Use the existing shell behavior for jumps, reply and gift access.

Redistribute width when actions are unavailable.
Keep targets at least 44 CSS pixels high and wide, safe areas and obvious keyboard focus.
Allow two-line labels at large text sizes and reserve enough page clearance.
Preserve the existing language and music controls and user-initiated audio behavior.
Do not add automatic music or couple animation timing to audio playback.
Keep the booth preview controls visually separate from this global control panel.

26. FROM THE COAT CHECK TO THE ROOFTOP

At the exit show an ivory card resting under a small brass retaining arm.
A white calla stem lies along the far edge of the counter.
The same stepped silhouette seen above the lift appears as a small cut edge on the card.
Use the actual closing message and the host names.
When the project needs fallback thanks, localize them for the correct ceremony.
Avoid implying attendance, a gift or a real claim number.

Closing by local scroll progress
- 0–25%, the counter becomes visible and the retaining arm rests against the card.
- 25–50%, the arm pivots up just enough to clear the thickness of the stock.
- 50–75%, the card advances a short distance toward the guest along the ledge.
- 75–100%, a reflected line from the lift settles into the cut edge.

Keep the closing text stationary and fully visible through the gesture.
Show real contact shadows beneath the arm and the card.
Reverse the mechanism in the opposite order when scrolling up.
For reduced motion present the card already offered with the flower behind it.
Leave the final Home action clear of the bar.

Rooftop finale

Use the card movement above for the first third of the closing section.
Measure the following beats over the remaining two thirds. Keep one continuous scroll owner.
Carry the same card and calla stem into a stable foreground reading area as the view widens.
Use the terrace door mullions to frame the skyline glimpsed earlier beyond the bandstand.

- 0–25%, the glazed doors slide aside and reveal a dark marble parapet.
- 25–50%, take a short step onto the terrace. The nearer parapet moves faster than the skyline.
- 50–70%, two distant searchlights sweep from fixed rooftop pivots and separate above the roofs.
- 70–88%, one small golden firework opens high over a gap between the buildings.
- 88–100%, the last trails fade, leaving a steady city silhouette and the couple’s thanks.

Use an original stepped skyline with warm windows and a dark area behind the closing message.
The skyline is imagined scenery. Keep it independent from the supplied venue location.
Let the firework spread from one point, slow under drag and drop slightly as the trails cool.
Use a bounded set of fine strokes with no white flash, shaking, repeated bursts or automatic sound.
Sample the trails and searchlight angles from scroll position so reversing never triggers a new burst.
Keep the finale quieter than the chandelier reveal. Never cover the couple’s names or Home action.
With reduced motion or limited resources, show the offered card against a still rooftop at night.
If there is insufficient room for both movements, keep the card stationary from the start.

27. RETURN TO THE LIFT

Arm a single return detail after reaching the settled skyline and final card.
On the next full return Home let the fan needle dip one small division and settle over 420 ms.
Keep the doors open and maintain the original language, music and gallery state.
The needle is a decorative emblem and must never show a fabricated venue floor.

On ordinary upward scrolling restore the overhead dance by progress.
Do not play a second entrance or cue a projector change.
If a guest cancels Home halfway, stop the flourish and preserve the normal view.
Disarm after one completed return until the closing is reached again.
Skip the detail in reduced motion and in static previews.

28. ARTWORK AND DELIVERY BUDGET

Plan the artwork in three independently loadable groups.

Entrance
- Brushed gold leaves with separate meeting edges and fixed stepped lintel.
- Fan needle, call bezel, plaque shadows and one white calla stem.
- A still of the closed lift with all guest wording supplied as HTML.

Ballroom
- Balcony rail, three-step arch, original dancers, floor inlays and contact shadows.
- Open chandelier tiers, instanced prisms, supporting dancers, jazz trio and bandstand.
- Matched overhead fallback with an empty central date area.
- Ivory programme texture and a second flower study for the printed view.

Booth and exit
- Corridor reflections, stepped frames, bellows assembly and static camera study.
- Terrace doors, skyline layers, searchlight masks and a lightweight firework path.
- One screen surround, reusable slide carrier, lever, lamps and projection desk.
- Enamel directory, retaining arm, closing card and overhead calla study.
- Original vector navigation icons with consistent stroke weight.

Working allocation inside the complete Premium artwork target
- Entrance and portrait architecture, up to 1.2 MB.
- Chandelier, dancers, trio, floor and overhead still, up to 3.6 MB.
- Programme, corridor, booth, directory and rooftop, up to 1.5 MB.
- Four opening exports and all remaining responsive art, up to 1.2 MB.

Count each shipped variant once. Keep the initial visible subset within the cold-load target.
Prefer light geometry plus optimized textures where dense frame sequences exceed the allowance.
Keep editable sources outside public delivery.
No full-gallery preload and no large idle animation behind text.

29. REGISTER TWO PROPOSED ENTRIES

Create modules/designs/deco-soiree/ with index.ts, Layout.tsx, Thumb.tsx and design-local
doors, cover, dance, booth, bar, art helpers, styles and README.
Use the current DesignManifest slots and the established layout props.
Keep shared guest components free of checks for this particular design ID.

Register deco-soiree in TEMPLATE_LAYOUTS, modules/designs/registry.ts and layouts.tsx.
Update modules/designs/README.md and its flower inventory.
Add matching Premium mock rows in lib/mock-data.ts for wedding and engagement.
Use the same design name and layout for each with distinct template IDs.
Confirm category filtering, mixed showcase deduplication and editor selection.
Verify that existing invitations and unrelated shared layouts retain their assignments.

Review all migrations including 20270104120000_template_love_express.sql and any newer entries.
Check available catalog rows, theme keys, event enum, legacy names and free positions.
Never derive a position from planning number 28.
If an ID already belongs to another design, investigate before making changes.
Prepare one new timestamped repeatable migration for verified new entries.
Preserve existing tier overrides, ordering, visibility and other host choices.
Compare mock and SQL values for both events. Document deployment and rollback.
Leave SQL unapplied. Report unavailable database checks honestly.

30. FOUR REAL OPENING CAPTURES

Keep data-preview-section targets card, schedule, gallery and venue.
Test scaled picker, sm/md/lg cards, editor jumps, desktop previews and guest opening.
Use the same guest shell and the project’s current sizing conventions.
Ensure static cover cards are complete without waiting for a moving needle.

Capture the actual closed lift at 390 × 720 after fonts and art settle.
Export 640 px wide WebP files under public/templates/openings/:
- deco-soiree-km.webp
- deco-soiree-en.webp
- deco-soiree-engagement-km.webp
- deco-soiree-engagement-en.webp

Register the base slug in PICTURES in shared/OpeningThumb.tsx.
Check each event heading, couple, date, call button and seam at full size and picker scale.
Keep the overhead dance proof separate from the opening thumbnails.

Store optimized art under public/templates/deco-soiree/.
Document authors, source URLs, licences, allowed modifications and credits in the design README.
Identify original models, textures, motion references and editable source locations.
Record any rights needed for performer footage and mark placeholders openly.
Update modules/legal/content.ts photo credits where required.

31. LOCAL REHEARSAL AND EVIDENCE

Follow current AGENTS.md and user instructions for skills and approvals.
Run relevant project type, lint and automated checks.
Use webapp-testing on a running local server with fictional fixtures only.
Use unslop-anything in review mode only after UI changes.
Run safe-anything . --offline for backend or security changes and report High findings.
Never distribute test links or use production invitations or real accounts.

Record all four event-language combinations.
For each, wait five seconds, open, pause during hand contact and reverse through the turn.
Continue to the date and read an unusually long family block.
Prepare photo 5 with photo 1 still live, interrupt the changeover and reopen the viewer.
Try a failed image, venue return, guide sheet, closing and Home twice.
Repeat with an empty programme, missing photos and an engagement without wedding details.

Provide one continuous phone recording and one continuous desktop recording.
Include the complete dance in both directions, a slow midpoint hold and an abrupt section jump.
Capture stills of the closed lift, passing indicators, bandstand, crystal aperture and overhead date.
Record a reversal with the lens inside the chandelier and a pause at the hand clasp.
Check the outer pairs for collisions and the principal feet for sliding at quarter speed.
Show the mirrored approach, extended bellows, projector preview and settled rooftop card.
Reverse from the firework through the terrace doors and confirm the selected slide survives.
Test a single photo and no photos to verify the camera sequence appears only when useful.
Show the reduced-motion reading path and a low-power fallback.
Verify at least one unrelated Premium design and the shared Basic tap cover.
Flag any Khmer wording that still needs review by a fluent reader.

32. ACCEPTANCE AND PERFORMANCE

Measure the opening, dance and booth independently.
Compare frame times at the crystal rim, overhead hold, reflected corridor and rooftop burst.
Record peak decoded memory and asset transfers before and after reducing the effects.
First drop moving reflections, secondary lights, fireworks and distant performers.
Next use baked glass, a static bandstand and precomposed corridor and rooftop layers.
If the ascent still stutters, use matched balcony and overhead stills with the live date.
Check that none of the fallback paths delays the opening, hides a photo or changes guest data.
Check memory after three complete returns and repeated viewer opens.
Verify the page remains responsive while the next slide decodes.
Record exact devices and limitations. Apply all eight checks to both events.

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

Show the cover and usable opening action as soon as possible. Prioritize only the visible opening assets. Reserve media dimensions and lazy-load later photos and animations near the viewport. Use lightweight placeholders. Never block the invitation on a complete gallery or dance sequence.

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

Return changed paths, verified IDs, catalog positions, migration path and unapplied status.
List test commands, local evidence files and the completed acceptance checklist.
Show the chandelier passage and overhead hold approached from both directions at matching offsets.
Include a side-view clearance proof and compare the full ballroom with its lightweight fallback.
Show one frame where the live photograph differs from the waiting preview.
Confirm the same actions work using keyboard and reduced motion.
Report measured artwork totals and cold transfers separately from customer media.
Identify missing rights, substitutions, blocked checks and any remaining defects.
Separate work ready for local review from deployment steps that remain outstanding.
```
