# Chongdai invitation templates and style preferences

Start with the event, then decide what guests should notice first. A couple who wants the date to stand out might choose Jasmine. A couple who wants guests to linger over portraits might choose Jade Garden for an engagement.

The [template picker](../modules/templates/components/TemplatePicker.tsx) filters by event. The style descriptions below are recommendations for choosing and designing invitations. The names, plans and colours come from the [catalogue](../lib/mock-data.ts). The three colours describe the base theme. Artwork, photos and paper panels can cover the background.

## Weddings

| Template | Plan | Style preference | Layout | Background · text · accent |
| --- | --- | --- | --- | --- |
| **Royal Maroon** · ក្រហមរាជ | Premium | Formal and regal | [royal-frame](../modules/designs/royal-frame/Layout.tsx) | `#7A1F2B` · `#FBF6EE` · `#C9A24B` |
| **Golden Lotus** · ផ្កាឈូកមាស | Premium | Classic and understated | [classic](../modules/designs/classic/Layout.tsx) | `#FBF6EE` · `#2B2B2B` · `#8A6A1F` |
| **Jasmine** · ផ្កាម្លិះ | Basic | Minimal and contemporary | [modern-minimal](../modules/designs/modern-minimal/Layout.tsx) | `#FFFFFF` · `#2B2B2B` · `#4C7564` |
| **Angkor Dusk** · អង្គរពេលព្រលប់ | Premium | Scenic and dramatic | [angkor-dusk](../modules/designs/angkor-dusk/Layout.tsx) | `#3B2A4A` · `#F6EEDD` · `#D9B866` |
| **Classic Ivory** · ភ្លុកបុរាណ | Basic | Traditional and restrained | [classic-ivory](../modules/designs/classic-ivory/Layout.tsx) | `#F4ECDD` · `#2B2B2B` · `#7A1F2B` |
| **Blush Pavilion** · ពន្លាពណ៌ផ្កាឈូក | Premium | Floral and painterly | [pavilion](../modules/designs/pavilion/Layout.tsx) | `#F7D7D3` · `#2B2B2B` · `#7A5A16` |
| **Gilded Card** · លិខិតមាស | Premium | Formal printed stationery | [gilded-card](../modules/designs/gilded-card/Layout.tsx) | `#FBF7EE` · `#1F2A44` · `#B08D3C` |

## Engagements

| Template | Plan | Style preference | Layout | Background · text · accent |
| --- | --- | --- | --- | --- |
| **Rumduol** · រំដួល | Basic | Warm and traditional | [rumduol](../modules/designs/rumduol/Layout.tsx) | `#F3E3C3` · `#2B2B2B` · `#7A4A12` |
| **Jade Garden** · សួនមរកត | Premium | Photo-led and editorial | [photo-story](../modules/designs/photo-story/Layout.tsx) | `#3F6B5B` · `#F6EEDD` · `#E3C277` |
| **Silk Rose** · កុលាបសូត្រ | Basic | Soft and romantic | [classic](../modules/designs/classic/Layout.tsx) | `#F2DCD7` · `#2B2B2B` · `#8E3B46` |
| **Sapphire Night** · រាត្រីត្បូងនីល | Premium | Romantic evening ceremony | [sapphire-night](../modules/designs/sapphire-night/Layout.tsx) | `#0E1F3A` · `#F6EBD0` · `#C9A24B` |

The 11 templates use ten [registered layouts](../modules/designs/registry.ts). Golden Lotus and Silk Rose share a layout. The [Sapphire Night layout](../modules/designs/sapphire-night/index.ts) supports both events, but its current catalogue entry appears under engagements.

## Choosing between similar styles

### A formal wedding with gold details

- **Royal Maroon** suits a ceremonial portrait. A lotus crest, arched photo and centred names establish symmetry. Choose a portrait with space above both heads so the arch clears their faces.
- **Gilded Card** suits couples who want the invitation to resemble printed stationery. Navy type sits on ivory inside a double gold border. The date, time and venue share one ruled band. Preview the longest venue name early to check how it wraps.
- **Golden Lotus** suits a simpler composition. A full-height cover puts the names over a photograph or a warm ivory field. Choose a quiet image behind the lettering, or let the names carry the cover.

### A light wedding invitation

- **Jasmine** draws attention to the day of the month with a large numeral. Left-aligned names, an offset portrait shown whole, and warm window light on white paper leave plenty of space. Upright and wide photos both work, because none are cropped.
- **Classic Ivory** reads like one long letter between two rollers, bound with a maroon thread. A folded strip of photographs opens as the guest reads. Choose it when the family wording and ceremony details should feel continuous.
- **Blush Pavilion** frames each section like a separate painted page. Pink blossoms and layered branches set the scene before guests reach the details. Soft daylight portraits complement the artwork.

### An evening setting

- **Angkor Dusk** builds a wedding around Angkor Wat at twilight. Bronze lotuses mark schedule entries, carved doorways frame the photos and the first star comes out at the closing scene. Choose it when the setting is part of the story.
- **Sapphire Night** pairs a deep navy sky with pale invitation panels, gold accents and blue water lilies. The jewelled frame and cut-stone gallery suit an engagement with a formal evening portrait. Check that dark clothing stays distinct from the sky.

### An engagement centred on words or photographs

- **Rumduol** uses warm parchment and brown details. The scroll gives a long invitation a natural reading order and works well with little photography.
- **Silk Rose** pairs a blush background with a deep rose accent. Choose it for a single favourite portrait or a cover led by the couple’s names.
- **Jade Garden** divides the invitation into chapters about the couple, the day and the place. Try three complementary photos in that order. Ivory sections between the full-width images keep the details readable. Additional photos follow along a garden path.

## How scrolling and animation work

These notes describe the guest page in the repository. Timings are configured values in seconds, measured from the relevant trigger. Several effects overlap. The photo and styling suggestions are design guidance.

| Layer | What it controls | Implementation |
| --- | --- | --- |
| Lenis | How wheel and trackpad movement settles | [Scroll engine](../components/motion/smooth-scroll.ts) and [guest hook](../modules/guest/hooks/useSmoothScroll.ts) |
| Motion for React | Timed entrances, springs, staggered groups and effects tied to scroll position | [Shared variants](../components/motion/Motion.tsx) and [guest triggers](../modules/guest/components/reveal.tsx) |
| CSS | Paper unrolling, ambient loops and scroll timelines in supporting browsers | [Global styles](../app/globals.css) |
| Guest shell | Cover, music, language, focus, RSVP and gift sheets | [GuestShell](../modules/guest/components/GuestShell.tsx) and [door transitions](../modules/guest/components/opening/Doors.tsx) |

### Reading the motion settings

- **Lenis** uses `lerp` to control how quickly scrolling catches up to the target and `wheelMultiplier` to scale the wheel input. A lower lerp gives a longer glide. The default pair is **0.085 / 0.9**. Blush Pavilion uses **0.055 / 0.7**. Motion's frame loop advances Lenis with `autoRaf: false`.
- **Touch and previews** — phones retain native touch momentum. Scroll-linked effects can still follow the finger. The [preview scroller](../components/motion/useSmoothScrollIn.ts) uses a separate container with default settings. Check the guest page for the actual opening and scroll feel.
- **Opening** — the [published invitation](../modules/guest/server/invitation-page.tsx) uses the invitation's plan. Basic has a plain tap-to-open cover and up to three photos. Premium enables animated doors and up to six photos. The profiles use each template's catalogue plan.
- **Timing** — tapping sets the shared entrance trigger immediately. The underlying page stays inert until the cover clears, then focus moves to the invitation. Lenis pauses behind the cover and while a guest sheet is open. Dialogs scroll independently.
- **Music** — a playable track can start on the opening tap when the host allows it. Pavilion and Sapphire have additional opening sounds subject to the same audio check and the motion preference. A missing or broken track hides the music control.
- **Shared entrances** — a rise fades in from 56 px below over 1.2 s. A shorter fade-up moves 18 px over 0.55 s. A cover zoom settles from 112% to 100% over 2.4 s. A pop starts at 40% scale. Standard in-view reveals run once.
- **Shared lists** — the [schedule](../modules/guest/components/sections/ScheduleList.tsx) waits 0.2 s and spaces row entrances by 0.1 s. The [photo grid](../modules/guest/components/sections/PhotoGrid.tsx) gives the first photo two columns and two rows, then pops tiles in 0.08 s apart. [Photo ordering](../modules/guest/components/sections/helpers.ts) puts the selected cover first, falling back to the first upload.
- **Reduced motion** — when requested at page load, the guest hook skips Lenis. The shell clears the cover with a zero-second wait and skips the opening sound. Motion respects the system preference for transforms. Fades, colour changes and some effects such as clipping can remain. Specific fallbacks are listed below.

## Template profiles

### 1. Royal Maroon

**Wedding · Premium · [Royal Frame](../modules/designs/royal-frame/Layout.tsx)**

- **Look** — maroon field, ivory lettering and gold rules. A centred lotus and ceremonial heading lead to an optional arched portrait. Khmer names sit above the date in the Khmer view. English names use a 36 px italic serif.
- **Opening** — [double-lined panels](../modules/designs/royal-frame/Doors.tsx) slide one panel width in opposite directions over 1 s. The inner lines echo the border around the invitation.
- **Lenis and motion** — 0.085 / 0.9. The header starts 0.55 s after the opening trigger, spacing items 0.12 s apart. The portrait pops into its arch while the surrounding text rises.
- **Reading order** — crest and date, invitation, programme, gallery and venue. Each paper panel enters separately. The schedule and grid use the shared timings.
- **Check** — try a two-person portrait with headroom, then remove it. The crest and names should still feel balanced. With reduced motion, check that the arch is legible without its pop.

### 2. Golden Lotus

**Wedding · Premium · [Classic](../modules/designs/classic/Layout.tsx)**

- **Look** — a full-height cover with a lotus, Moul heading, names and date. The English names use 38 px italic serif. Without a photo the ivory field and dark gold accent carry the composition.
- **Opening** — the shared Premium doors slide apart over 1 s. The classic layout uses the standard panels.
- **Lenis and motion** — 0.085 / 0.9. A cover photo settles from 112% over 2.4 s. The text starts after 0.55 s with 0.14 s between items. This is a timed zoom, so reversing the scroll does not rewind it.
- **Reading order** — the [invitation card](../modules/designs/classic/Sections.tsx) overlaps the cover by 24 px and has a 0.4 s entrance delay. White panels separate family details, schedule and venue. The gallery uses the shared grid.
- **Check** — keep faces clear of the lettering and inspect light text against bright photos. With reduced motion, the cover should read at its settled scale.

### 3. Jasmine

**Wedding · Basic · [Modern Minimal](../modules/designs/modern-minimal/Layout.tsx)** ([how it is made](../modules/designs/modern-minimal/README.md))

- **Look** — white paper beside a sunlit window. An oversized day numeral and left-aligned names lead, the Khmer ones in Moul. Real jasmine (*Jasminum sambac*) leans in at the top, over the invitation, beside the venue and at the end. The invitation lies on pale green and the venue on deep green, with white between them. The page stays one 480 px column on tablets and computers.
- **Opening** — Basic's still cover: the date, the names, a jasmine sprig and one button. It clears on tap.
- **Lenis and motion** — 0.085 / 0.9. The window light, the flowers, the fine rules and the schedule's bud follow the scroll and run back the same way. Photographs are uncovered from the page's edge as they come up, then lie still; words slide in without fading. Petals fall once at the end. One leaf's shadow passes the numeral on returning to the top after a whole trip.
- **Reading order** — date and names, optional portrait, invitation, day, schedule, gallery, venue, Good to Know (gift and reply) and a closing cluster of jasmine. The portrait is not repeated in the gallery when there are other photographs. The day has a small month calendar, and a tab bar leads to each part.
- **Check** — a one-digit and a two-digit day, long names in each language, upright and wide photos, and a phone held sideways. With motion reduced everything stands in its place.

### 4. Angkor Dusk

**Wedding · Premium · [Angkor Dusk](../modules/designs/angkor-dusk/Layout.tsx)**

- **Look** — a purple dusk sky, temple reflection, pink sacred lotuses, carved sandstone frames, bronze lotuses and fireflies. One photograph of Angkor Wat stays behind the whole page, and night falls once, at the end.
- **Opening** — [temple doors](../modules/designs/angkor-dusk/Doors.tsx) held by a bronze lotus swing open in 2.4 s, with light through the seam. While they wait, the water glints, the lotuses sway and fireflies fly. A second tap or any key skips. The cover heading group starts after 0.9 s with 0.12 s between items.
- **Lenis and motion** — 0.085 / 0.9. [CSS scroll scenes](../modules/designs/angkor-dusk/scenes.tsx) hold the cover while the couple's stone window rises from the moat and buds open. Scroll position sets the pace, and scrolling up plays everything backwards.
- **Reading order** — the letter stands in a carved stone frame with a countdown in bronze lotuses. Each programme time lights up near the centre. The photographs stand in the doorways of a sunlit stone passage. The venue leads to a closing night sky with one bright star. RSVP and gift sheets use the same dusk style.
- **Performance and fallback** — [ambient motion](../modules/designs/angkor-dusk/motion.tsx) pauses during scrolling and resumes after 220 ms of inactivity. Scroll-driven scenes continue. Check the static sequence with reduced motion or without CSS scroll timelines, especially the transition from photos to the venue.

### 5. Classic Ivory

**Wedding · Basic · [Classic Ivory](../modules/designs/classic-ivory/Layout.tsx)**

- **Look** — "A Letter Bound in Maroon": warm fibrous paper between turned walnut rollers with maroon ends, a twisted maroon thread and real ivory freesia (*Freesia leichtlinii* subsp. *alba*). Photographs keep their own colours and shape. The letter is as wide as the phone, and up to 780 px on tablets and computers (`--wide`).
- **Opening** — Basic's still cover. After the tap, and never before, the paper clears the roller, the first stitch and the heading appear and the portrait settles in its corner mount, in 0.95 s. Scrolling ends it at once.
- **Lenis and motion** — 0.085 / 0.9. The thread is drawn down the margin and taken back, a light rests on the nearest programme stitch, and the photographs unfold and fold along the same ivory hinges both ways. After a whole trip one glint crosses the first stitch.
- **Reading order** — heading, optional portrait, names, invitation, day, programme, gallery, venue, Good to Know (reply and gift) and the last stitch. A tab bar leads to each part.
- **Check** — none, one, two and three photos, long names in each language, a phone held sideways and a wide screen. With motion reduced everything stands in its place.

### 6. Rumduol

**Engagement · Basic · [Rumduol](../modules/designs/rumduol/Layout.tsx)**

- **Look** — "An Afternoon on the Veranda": honey-coloured palm paper bound with woven palm leaf, lying on dark timber under a bamboo valance, with one real yellow ylang-ylang (*Cananga odorata* var. *fruticosa*). The flower is a garden accent, not a rumduol. Photographs keep their own colours and shape. The letter is as wide as the phone, and up to 980 px on tablets and computers (`--wide`).
- **Opening** — Basic's still cover. After the tap, and never before, light comes between the slats, a shadow clears the woven band and the light rests beside the names, in 0.85 s. Scrolling ends it at once.
- **Lenis and motion** — 0.085 / 0.9. Each photograph waits behind a bamboo blind that the guest's scrolling lifts and lowers along the same path. A warm light rests on the nearest woven knot of the programme. After a whole trip one strip of sunlight crosses the woven band.
- **Reading order** — heading, optional portrait, names, invitation, day, programme, gallery, venue, Good to Know (reply and gift) and the last strip of sunlight. A tab bar leads to each part.
- **Check** — none, one, two and three photos, long names in each language, a phone held sideways and a wide screen. With motion reduced every blind is up.

### 7. Jade Garden

**Engagement · Premium · [Photo Story](../modules/designs/photo-story/Layout.tsx)** ([how it is made](../modules/designs/photo-story/README.md))

- **Look** — a walk through a garden: jade-painted lattice, ivy, limestone and aged brass, with real pale green hellebore (*Helleborus odorus*). Full-width photographs alternate with ivory paper. The page stays one 480 px column on tablets and computers.
- **Opening** — a garden gate, 2.4 s. The names stand in its misty oval (no photograph of the couple here); two butterflies fly off, the latch slides back and the two leaves swing away. Another tap skips it.
- **Lenis and motion** — 0.07 / 0.85. Real butterflies and a bee, cut from photographs, fly along with the scroll. The trellis round the couple grows past the edges as the guest walks through, ivy parts at each chapter, and along the path each remaining photograph opens from an oval, holds still, then steps back. Everything follows the scroll and runs back the same way. A light goes round the oval on returning to the top after a whole trip.
- **Reading order** — the couple, the invitation, the day, the programme, the place, the path of remaining photographs, Good to Know (reply and gift) and the bench. The first three gallery images introduce the couple, the day and the place. A tab bar leads to each part, and its marker goes on to Gift and RSVP.
- **Check** — choose the cover first because that choice changes chapter order. Missing photos give painted boards with a hellebore; with three or fewer there is no path. Check zero, two, four and six photos, long names in each language, and a phone held sideways. With motion reduced everything stands in its place.

### 8. Silk Rose

**Engagement · Basic · [Classic](../modules/designs/classic/Layout.tsx)**

- **Look** — a blush field and deep rose accent frame the engagement wording. A full-height cover carries the lotus, heading, couple and date. A photo changes the contrast treatment to light lettering.
- **Opening** — plain tap cover. Silk Rose shares Golden Lotus's inner page but uses the Basic opening.
- **Lenis and motion** — 0.085 / 0.9. When provided, the portrait settles over 2.4 s. The lotus and title group begin after 0.55 s with a 0.14 s stagger. Without a portrait the lettering still enters over blush.
- **Reading order** — the white [family invitation](../modules/designs/classic/Sections.tsx) rises over the cover edge after its own 0.4 s delay. The schedule, optional gallery and venue follow with separate reveals.
- **Check** — use a single favourite photo or preview the plain blush version. With reduced motion, confirm that the text remains readable without the zoom and that the overlapping card clears the date.

### 9. Blush Pavilion

**Wedding · Premium · [Pavilion](../modules/designs/pavilion/Layout.tsx)**

- **Look** — painted arches, cherry boughs, drifting petals and warm sunlight surround individual framed pages. A custom bottom bar and pinned controls keep navigation available.
- **Opening** — [painted hinged doors](../modules/designs/pavilion/Doors.tsx) begin swinging at 0.42 s and finish at 2.65 s. The cover clears at 3 s. A canopy overlays the panels. The optional [opening sound](../modules/designs/pavilion/openingSound.ts) accompanies the sequence.
- **Lenis and motion** — **0.055 / 0.7**. The [motion layer](../modules/designs/pavilion/motion.tsx) also smooths scroll progress with a spring using stiffness 55, damping 20 and mass 0.7. Branches, sunlight, the camera movement and headings can settle gently after scrolling stops, even on touch devices.
- **Reading order** — the painted cover leads to [framed pages](../modules/designs/pavilion/Sections.tsx) with invitation details, date, countdown, programme, photographs, venue and reply. The [programme](../modules/designs/pavilion/Programme.tsx) draws a timeline as entries come into view. A wipe reveals the venue. The reply uses an envelope and a separate gift reveal when configured.
- **Gallery** — the [photo reel](../modules/designs/pavilion/Reel.tsx) pins to the viewport for multiple photos when the window scrolls. The central 8–92% of the track advances through images and fills a progress bar. Guests can tap to enlarge.
- **Check** — a single photo, a nested scrolling preview or reduced motion uses the unpinned presentation. Compare a real guest page with the picker before judging the glide. Test the programme and venue shortcuts after the reel.

### 10. Gilded Card

**Wedding · Premium · [Gilded Card](../modules/designs/gilded-card/Layout.tsx)**

- **Look** — an ivory cotton card with a deckled edge on navy cloth, paired gold rules, blush satin and real rumdul (Cambodia's national flower).
- **Opening** — [hinged panels](../modules/designs/gilded-card/Doors.tsx) tied with a silk bow. The bow is untied by 0.9 s, the leaves swing until 1.9 s and the portrait settles by 2.4 s.
- **Lenis and motion** — 0.085 / 0.9. One [scroll clock](../modules/designs/gilded-card/scene.ts) drives every scene, so scrolling up retraces the way down exactly. No springs.
- **Portrait and details** — the doors and the page share one wreath and arch. The card rises leaning out of the cloth and lies flat before it is read. The gold rule fills down its sides as far as the guest has read.
- **Reading order** — wording, date and programme on the card, then the [Gilder's Prints](../modules/designs/gilded-card/prints.tsx) (a translucent sheet lifts off each photo as its border turns to gold), then venue, thanks and the pressed seal.
- **Check** — long names, no portrait, a phone turned sideways, one photo and many, and the same place on the page reached from above and from below.

### 11. Sapphire Night

**Engagement · Premium · [Sapphire Night](../modules/designs/sapphire-night/Layout.tsx)**

- **Look** — midnight navy velvet, gold and pearl settings, cut sapphires, blue water lilies and an ivory letter, in a moonlit marble palace. The guest sheets use navy and the gift QR has a custom frame.
- **Opening** — [hinged doors](../modules/designs/sapphire-night/Doors.tsx) held by one [sapphire](../modules/designs/sapphire-night/DoorsFront.tsx), with an optional [chime](../modules/designs/sapphire-night/openingSound.ts). The doors swing from 1.1 s to 2.3 s while the sapphire rises into the crown over the portrait. The cover clears at 3.2 s. A second tap skips it.
- **Lenis and motion** — 0.085 / 0.9. Every scene is worked out from the scroll position ([film.ts](../modules/designs/sapphire-night/film.ts)), so it runs the same way down and up. One light leads from the portrait's frame to the closing.
- **Programme** — small sapphires in gold settings along one line. Each lights as the reader comes to it, both ways.
- **Gallery** — the bevels of a large cut sapphire [part round each photo](../modules/designs/sapphire-night/Prism.tsx) in turn; no photo is cropped. A tap opens the full-screen viewer. Reduced motion shows a plain column.
- **Reply and closing** — the reply form lies in an envelope that closes once the reply is saved, the gift QR in a jewellery box. At the end two halves of a sapphire become one heart.
- **Check** — a full trip down and back gives exactly one glint on the crown. Compare the staircase and the gallery at the same place on the way down and up, and confirm the QR stays still.

## Style brief for a new design

Record the couple’s preferences before choosing colours. Here is a worked example based on [Gilded Card artwork](../modules/designs/gilded-card/README.md).

| Decision | Example preference |
| --- | --- |
| Event and mood | A formal wedding with the feel of an ivory paper invitation |
| First impression | Read the names first, then find the date, time and venue together |
| Type | Moul for short Khmer headings, italic serif for English headings, navy ink for details |
| Ornament | A lotus crest, fine gold corner flourishes and a diamond divider |
| Photography | Keep the card complete without a portrait. Let the gallery carry extra photos |
| Motion | Draw the frame and crest, reveal the names, then bring in the details. Finish with a gold seal |
| Reduced motion | Show the finished card immediately and keep every detail visible |

### Reusable preference checklist

Copy this section into a new brief. Circle or keep one primary choice per line, then add any details that matter to the couple.

- **Event** — wedding / engagement
- **Closest existing template** — name one feature to keep and one to change
- **Mood** — formal / intimate / festive / serene
- **First thing guests should see** — names / portrait / date / setting
- **Palette** — paper or background colour, text colour, accent and colours to avoid
- **Typography** — traditional display headings / simple contemporary headings. Include the longest Khmer and English names as samples
- **Decoration** — fine rules / ornate frame / painted flowers / full landscape. Choose a signature motif
- **Photos** — none / one portrait / three chapter images / extended gallery
- **Motion** — still / gentle reveals / animated opening / scrolling scenes. Describe the still version too
- **Practical priority** — name the detail guests need to find fastest, such as the ceremony time or directions

## Preview checklist

- Compare the picker thumbnail, opening cover and guest page. Keep the same defining motif and colour family across all three.
- Check Khmer and English separately using the language toggle. Allow at least 1.6 line height for Khmer and inspect stacked vowels, long family names and dates.
- Preview on a narrow phone with no photos, one portrait and a full gallery. Check faces near arches and edges, text over photos and the spacing left by omitted sections.
- Check the schedule, map, RSVP and gift controls with motion reduced. Guests should be able to reach the venue and respond without waiting for an effect.

For implementation, follow the [invitation design rules](../modules/designs/README.md), including flower selection, artwork credits, language markup and editor preview sections.
