# Butterfly Waltz — A meadow opens

> **As built (1 January 2027).** Where this brief differs from the list below, the list is what was built.
>
> 1. Opening: 230 paper butterflies form a heart on two torn paper doors laced with silk thread. The living butterfly in its middle is the lock: it leaves, the heart flies apart and shows the names, the thread slips out and the doors open.
> 2. One meadow behind the whole page in three lights, **morning → midday → golden afternoon**, changing with the scroll in both directions.
> 3. Nine butterflies close a wreath round the portrait.
> 4. Two butterflies lead the way between and behind the sheets, and turn round when the guest scrolls back.
> 5. Signature feature, the **Butterfly Wing Album**: two enormous translucent wings close over each photograph and unfold to show the next. It scrolls the page by itself, with pause, previous and next; the guest's hand always goes first.
> 6. A folded letter opens as a butterfly leaves its paper seal.
> 7. A frosted butter-cream tab bar with a tiny butterfly as its marker, which also reaches RSVP and Gift.
> 8. Ending: two butterflies fly off together into the golden light.
>
> Tablets and computers keep the shared 480 px column, with the wide meadow round it in the same light. Details: [the design's README](../modules/designs/butterfly-waltz/README.md).

**Premium · Wedding and Engagement.** Two butterflies rise from a sweet pea blossom, uncover the couple’s names and settle around their portrait. Later, a translucent sheet turns in three beats to reveal each photograph.

Copy this full block into Claude Code or Codex.

```text
PROJECT: Chongdai
TASK: Implement a new Premium invitation
TEMPLATE: Butterfly Waltz / របាំមេអំបៅ
PLAN: Premium
PLANNING NUMBER: 30
EVENTS: Wedding (wedding), Engagement (engagement)
PROPOSED LAYOUT AND WEDDING ID: butterfly-waltz
PROPOSED ENGAGEMENT ID: butterfly-waltz-engagement
STATUS: Planned. Verify availability and prepare a new migration. Leave SQL unapplied.

01. CREATIVE MISSION

Make opening the invitation feel like unfolding a botanical keepsake beside a sunlit window. A breeze lifts thin paper, the stems bend and the butterflies take flight. Give the names the brightest, quietest area. Every resting frame should work as a printed invitation.

02. THREE BEATS

Use lift, turn and rest as the rhythm. The opening involves the whole meadow, the letter repeats the movement in a single tendril and the album uses it to change photographs. Leave a longer rest than turn. Keep the rhythm independent of music and let guests read at their own pace.

03. PROJECT BOUNDARIES

Read current AGENTS.md, relevant installed Next.js guides, modules/designs/README.md, types.ts and the guest shell before coding. Trace picker, editor, validation, guest data and Premium permissions for both events. Study Water Moon for manifest integration and First Snow for playback lifecycle. Keep design logic local. Protect existing URLs, host content, entitlements, legacy layouts and unrelated edits.

04. TWO OCCASIONS

Use eventType(template.eventType) for headings, ceremony and formal invitation. Pair សិរីមង្គលអាពាហ៍ពិពាហ៍ with Wedding Invitation and ពិធីភ្ជាប់ពាក្យ with Engagement Invitation. Carry that choice through greeting, preview, programme, reply, optional gift guidance and closing in both languages. Preserve family and couple field order. Never invent names, ceremonies or a wedding date for an engagement.

05. PALETTE AND LIGHT

Start with butter cream #FFF8E3, aqua #C7E8DF, peach #F6B596, leaf ink #23483F and teal #23665F for actions with cream type. Check contrast on final composites. Let sunlight enter from upper left and cast shadows down right. Keep text on opaque paper so a moving wing cannot change contrast.

06. ART BRIEF — THE MEADOW

Paint a distant soft grass horizon, upright sweet peas in the middle distance and crisp foreground stems. Leave the central half open to sky. Supply separate edge clusters for short landscape screens. Match the horizon across both doors and the page. Inspect wide screens for seams, repeated stems and stretched blooms.

07. SIGNATURE FLOWER — SWEET PEA

Check the flower inventory. Source licensed macro photography or original realistic renders of Lathyrus odoratus. Show a broad ruffled standard, paired side petals, folded keel and climbing tendrils. Prepare a peach open flower, cream side spray and pointed buds on transparent backgrounds. Check edges against dark ink and cream. Keep veins translucent and arrangements asymmetric.

08. WATERCOLOUR PAPER

Render fine fibres, a pale wash pooling along the deckled edge and a darker strip where sheets overlap. Separate grain, edge alpha and contact shadow. Anchor the grain to the sheet during movement. Supply a cream silhouette if texture fails. Set every word in live type.

09. LIVING BUTTERFLIES

Create a peach lead and smaller cream companion from dorsal and three-quarter studies. Rig forewings and hindwings at the thorax with fine antennae, legs and a stable abdomen. Alternate brief flutters with glides. Bank into curves, lower feet before landing and fold wings upright at rest. Stagger departures by 140 ms. Diffuse shadows as height increases.

10. FIRST VIEW

At 390 × 844 place the title in the upper quarter, two stems meeting at the door seam and a folded blossom above the localized opening cue. Keep the seam away from Khmer marks. Allow room for a personal greeting and long names. Let short screens grow vertically. Confirm an unchanged usable cover after five seconds of waiting.

11. PREMIUM DOORS — LIFT OFF

Use the shared doors contract and one accessible action. On activation start permitted music through the existing gesture path. At 0–350 ms flex the stem and unfold wings. At 350–950 ms lift the pair along diverging arcs to uncover the names. At 650–1850 ms swing the paper doors around their outer edges. At 1850–2550 ms land on opposite sides of the portrait. Match overlay and hero coordinates to avoid duplicate insects. Ignore repeated taps and allow immediate reading if motion fails or is reduced.

12. PORTRAIT — AN OPEN RING

Place five still butterflies and the two arrivals around a circular print. Leave a gap near four o’clock for a curling tendril. Vary poses and spacing. Keep wings outside the photo. Respect the host cover and focal point, using a contained inset for difficult crops. Without a photo place the names inside the ring and suppress duplicate headings.

13. CAMERA JOURNEY

Follow a descending stem from ring to letter. Let the letter edge become the date margin, follow buds into the programme and widen the view for the album. Restore the horizon at the venue. End beside the flower seen on the closed doors. Keep content in document flow and connect adjacent scenes when optional sections disappear.

14. SCROLL OWNERSHIP

Preserve shared Lenis settings, a single scroll owner and native touch. Support wheel, keyboard, scrollbar and shell anchors. Never capture vertical gestures for the album. Measure inside the actual guest container including scaled previews. Recalculate after font loading and rotation. Release observers, timers and listeners on unmount.

15. REVERSIBLE MOTION

Map clamped section progress to the paper edge lifting 8 px over the first 30%, the stem tip bending over the next 40% and the shadow settling over the remainder. Scrubbing back retraces this geometry. Turn the lead into its new path smoothly. Replay accents on re-entry without queuing transitions or rendering React every frame.

16. RETURN TO THE MEADOW

Arm one return detail after reaching the closing. At Home let the cream butterfly open and close its wings once over 700 ms. Disarm until another complete trip. Keep doors open, selection intact and audio and reply states unchanged. Skip this flourish in reduced motion.

17. FAMILY LETTER

Use shared guest personalization and family components on a warm sheet. Give Khmer generous line height, unbroken clusters and natural tracking. Reserve English italics for names. Stack family columns when space runs short. Test missing translations, absent parents and long names without truncation.

18. DATE AND TIME

Place the date in the open curve of a tendril with a single bud at its tip. Use project Khmer and English formatters and event time conventions. Keep the written date independent of any countdown. Pause countdown work offscreen and use existing event-day and past-event behavior.

19. PROGRAMME

Set a bud beside each time on a climbing stem. Turn the nearest bud slightly toward daylight as it enters view. Preserve day groupings, supplied order and actual ceremony descriptions. Wrap long locations beneath times. Remove empty schedules and their navigation targets.

20. EXCLUSIVE ALBUM — THREE BEATS OF LIGHT

Stage two overlapping sheets on a stationary cream mount. At 0–320 ms the lead lifts from the lower corner and the paper shadow lengthens. At 320–760 ms a curved translucent edge follows its flight across the mount, revealing the next print beneath. At 760–1200 ms the edge lies flat and the companion lands beside the new index. Alternate directions. Animate the mask and paper separately from the photos. Hold each settled image upright, unobstructed and complete.

21. AUTOMATIC PLAYBACK

For multiple photos require at least 60% stage visibility and 400 ms of scroll stillness. Hold a readable print for at least four seconds before each turn. Use one cancellable clock. Finish on the last frame with Replay. Provide localized Play, Pause, Previous, Next, Replay and direct selection. Pause on manual navigation, focus interaction and touch. Explicit Play resumes when eligible. Never move the page or override a deliberate pause.

22. INTERRUPTIONS AND VIEWER

Freeze playback during scrolling, hidden tabs, offscreen periods and sheets. Track a committed index and pending destination. Cancel pending turns on manual selection and settle on the chosen picture. Open the tapped image in the shared full-size viewer. Restore focus, selection and scroll on close. Retain manual control. Reduced motion gives still images, direct changes and no autoplay.

23. PHOTO MATRIX

Test zero through six against PLANS.premium.maxPhotos and preserve the full server list for legacy invitations. Zero removes Photos and the stage. One gives a single full-size-capable print without transport. Two must finish without duplicate frames. For three through six verify selection, final rest and replay. Contain panoramic and portrait photos without distortion. Decode only nearby images. If the next fails keep the current print and offer retry or skip.

24. VENUE

Open onto low grass beneath a clear address block. Use actual venue data, localized directions and the shared map link. Allow long Khmer addresses several lines. Keep the address readable when the external app fails. Hide unsupported actions and preserve scroll and selection on return.

25. GOOD TO KNOW / ព័ត៌មានគួរជ្រាប

Before the closing use the existing in-page guide and sheets. Under Your Reply / ការឆ្លើយតប explain confirmation for the selected ceremony in the active language. Preserve open, closed and existing-response states. Localize errors and confirmations. Keep input after failure and confirm success only after server acknowledgment. Retain closed guidance when submission is unavailable.

26. GIFT / ចំណងដៃ

Only with a configured guest QR show voluntary gift guidance for that occasion. Reuse the KHQR sheet, clear quiet zone, save control and bilingual same-phone instructions. Keep texture outside the code. Hide all gift references and spacing when absent. Separate guest access from the host ledger. Test open and closed replies each with and without QR for both events and languages.

27. PREMIUM BOTTOM BAR

Use manifest chrome slots for a slim butter-cream bar. Draw a folded cover, stacked prints, map pin, reply envelope and tied parcel. Label Home, Photos, Venue, RSVP and Gift with existing translations. Hide unavailable actions and redistribute space. Indicate selection by shape and ink. Maintain 44 px targets, focus visibility, safe areas and clearance under the last action. Preserve language and music controls and return focus from sheets.

28. CLOSING — THE SECOND LANDING

Let the pair settle on adjacent blossoms on one stem. Their combined weight dips it once. Hold the frame still with a clear margin around the host’s closing and names. Use ceremony-specific localized thanks without presuming attendance or gifts. Provide a Home action and composed static fallback.

29. REGISTRATION AND MIGRATION

Create modules/designs/butterfly-waltz/ with index.ts, Layout.tsx, Thumb.tsx, doors, cover, bar, gallery and scoped styles. Register in TEMPLATE_LAYOUTS, registry.ts, layouts.tsx and the design README. Add two Premium mock rows in lib/mock-data.ts sharing the layout and name. Verify event filtering and oneDesignEach. Inspect migrations including 20270101120000_template_water_moon.sql and available catalog rows for conflicts. Choose free positions independently of planning number 30. Prepare a repeatable migration for verified new entries. Preserve overrides, assignments and enum values. Document rollout and rollback. Leave SQL unapplied.

30. PREVIEWS AND PROVENANCE

Keep data-preview-section targets card, schedule, gallery and venue. Verify editor jumps, sm/md/lg cards and scaled picker. Capture the actual closed 390 × 720 opening as 640 px wide WebP files under public/templates/openings/ named butterfly-waltz-km.webp, butterfly-waltz-en.webp, butterfly-waltz-engagement-km.webp and butterfly-waltz-engagement-en.webp. Register the base slug in shared/OpeningThumb.tsx PICTURES. Verify every heading.

Store optimized layers under public/templates/butterfly-waltz/. Record creators, source URLs, licences, edits, editable originals and fallbacks in the design README. Update the flower inventory and modules/legal/content.ts credits as required. Flag placeholders and unresolved rights.

31. LOCAL VERIFICATION

Follow current project instructions. Run project type, lint and relevant tests. Use webapp-testing locally with fictional fixtures only. For each event and language wait five seconds, open, reverse halfway down the stem, interrupt an album turn, choose a picture, open and close the viewer, test the guide and return home twice. Repeat with reduced motion and failed media. Record continuous phone and desktop journeys plus stills at opening, ring, mid-turn and closing. Check an unrelated design. Use unslop-anything in review mode only after UI changes. Run safe-anything . --offline for backend or security changes and report High findings.

32. ACCEPTANCE TESTS AND PERFORMANCE

Apply these checks to both entries. Profile the paper mask, two prints and moving wings together. Drop secondary specimens and live shadows before reducing photo resolution. Keep the settled print available if masking fails.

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
| Complete Basic artwork | Under 3 MB |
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

Use the project's 640 px wide WebP export for Premium opening pictures. Keep the Basic tap cover. Check notches, home indicators, dynamic browser bars, on-screen keyboards, rotation, 200% text, long Khmer names and English wrapping. Keep the bottom bar clear of captions and final actions.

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

33. FINAL DELIVERY

Report changed files, verified IDs, event coverage, schema assumptions and unapplied migration path. Attach the checklist, commands, evidence paths and results by device. Include the name reveal and a continuous album interruption test. Identify missing art, licence concerns, untested environments and remaining defects. State which fallbacks were exercised.
```
