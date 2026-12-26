# Orchid Mist — The Secret Garden

Paste this brief into Claude Code or Codex from the Chongdai project root.

## Assignment

Build and verify Orchid Mist (`orchid-mist`), a Premium bilingual invitation for weddings and engagements. Deliver the working template, original artwork, picker thumbnail, integrations and local browser evidence. Carry the task through implementation and refinement.

Read AGENTS.md, modules/designs/README.md and the relevant installed guides under node_modules/next/dist/docs/ before writing code. Check git status and worktrees. The planning note marks Orchid Mist DONE. Search the design folders, public assets, registration files, migrations and available Git history for existing work. If present, improve it in place and preserve its IDs. If only a partial implementation exists, complete it. If absent, create it once. Leave other worktrees untouched.

Keep edits focused on Orchid Mist and its required registrations. Shared files may already contain uncommitted Khmer Heritage changes. Read their current contents and make narrow additions that preserve those changes. Leave other templates, the editor, landing page and dashboard intact. Do not commit, deploy, push or apply remote migrations.

## The visual idea

At dawn, a guest sees the couple through the misted glass of an orchid conservatory. Tapping a sage wax seal opens two slender garden gates. As the mist clears, the same arch frames the couple in focus. Carry its curve into the printed invitation and return to the conservatory at sunset.

Work at 390px first. Let a single cascading white Phalaenopsis branch enter from the upper left, with a smaller bud low on the right. Keep the middle quiet for faces and names. Choose evergreen ink #1C352B, cotton paper #F8F7F2, pale mist #E7EEEA, sage #B4C6B2 and deep green #365B46 for primary actions. Reserve champagne #B99D70 for metal edges and hairlines. Keep highlights on white petals visible against the light background.

## Make the artwork

Confirm the flower is unused. Source a licensed real photographic white Phalaenopsis cutout for the doors and falling petals as required by the design README. Record the actual source and licence. Use available artwork tools for original supporting imagery. Save optimized assets under public/templates/orchid-mist/ and document provenance, generation methods and rights in modules/designs/orchid-mist/README.md. Identify any unresolved artwork gaps honestly.

Use these art directions for separate layers. Keep text, initials, guest data and customer portraits out of decorative artwork.

- **Conservatory plate.** Vertical 9:16 fine-art wedding photograph, eye-level view down a pale limestone path into an arched glasshouse, dawn light from upper left, deep green ferns along the margins, pale atmospheric distance, uncluttered center, no foreground gate, people or lettering.
- **Gate pair.** Straight-on elevation, slim dark sage ironwork, shallow arch, two equal leaves meeting precisely at the center, tiny brushed brass fittings. Preserve transparency between bars. Prepare both leaves from one aligned composition. Keep stationary columns separate.
- **Orchid portrait frame.** Tall, slender champagne arch with a loose cascade of white moth orchids on one shoulder. Transparent center, open lower edge, restrained greenery. Keep the floral layer independent so it can move away from faces.
- **Stationery.** Ivory cotton paper with fine fibres, translucent vellum, pressed leaf and a sage wax seal embossed with a single orchid. Separate the seal, paper and leaf so long names can reflow.
- **Closing plate.** Repeat the opening camera position at golden hour. Warm light catches the glass roof. Leave the lower middle calm for the thank-you message.

Inspect transparent edges on both ivory and dark green. Avoid mirrored flowers, repeated decorative borders and text embedded in images.

## Direct the opening

1. Before interaction, show event type, couple names, date, guest greeting and a clearly labeled opening button integrated with the seal. Make the invitation usable while decorative assets load.
2. During the first 300ms the seal lifts and a single petal falls. Start customer-selected music only through the permitted user gesture and existing guest controls.
3. Through 1.5s rotate each rigid gate on its outer hinge. Keep the stone columns fixed. Use perspective and moving shadows. Let attached flowers travel with the gate.
4. By 2.6s clear the mist and reveal the real portrait and names. Keep the arch aligned so the transition reads as one continuous view. Allow skipping, prevent double activation and give reduced-motion users immediate access.

Use separate depth layers, subtle light and a short transition. Avoid stretching photos to imitate fabric, flowers or water. Pause ambient motion offscreen and when the tab is hidden. Provide a static opening if an asset fails. Never trap scrolling.

## Compose the invitation

- **Portrait.** Frame a portrait in the conservatory arch. For a wide family photograph, show the full composition with a botanical margin. With no photo, use the garden and a typeset monogram derived safely from the names. Omit initials if they would break Khmer character clusters.
- **Family and invitation.** Place formal wording on cotton paper. Use a vellum band for the guest name and a single pressed leaf as the divider. Let the paper grow with long Khmer text. Omit missing family information cleanly.
- **Date and countdown.** Set the date large inside an open botanical crescent. Use a single readable line of countdown numbers where space allows. Follow existing event timezone and past-event behavior. Avoid announcing each second to screen readers.
- **Schedule.** Let a fine climbing stem connect orchid buds beside the actual event times. Keep titles aligned and allow wrapping. Use a neutral marker for unfamiliar ceremonies. Never fabricate schedule entries.
- **Garden of Memories.** Compose a conservatory contact sheet.
  Lay photographs in staggered window bays separated by slender
  greenhouse mullions. A cascading orchid sits in the gutter.
  Let guests explore the whole collection by natural vertical
  scrolling and tap any pane to open that exact photo. Return to
  the same bay on close. Use one column for wide group photos.
  Preserve DOM order as columns change. No carousel or autoplay.
- **Venue.** Make the real venue, address and directions easy to scan. Keep decorative garden imagery clearly separate from customer venue photos.
- **RSVP and gifts.** Style existing sheets like a botanical guest book. Include visible labels, validation, submission feedback and accessible copy confirmation. Keep the QR square and sharp on white with its entire quiet zone intact. Place flowers outside the code. Preserve all business logic.
- **Everlasting Bloom.** End with the sunset conservatory, the couple’s names and a short localized thank-you. Keep the action bar clear of the last line.

Draw a consistent family of functional SVG icons for music, language, RSVP, gift, map, calendar, gallery, close and copy. Use fine rounded strokes, generous touch areas and accessible localized names. Reserve photographic flowers for decoration. Design the thumbnail at its actual picker size using the arch, portrait and one unmistakable orchid cascade.

## NATIVE SCROLLING AND GALLERY CHECKS

Use native browser scrolling throughout this invitation. No Lenis,
replacement smooth-scroll engine, pinned gallery, wheel capture
or scroll-driven photo changes. Vertical swipes must always move
the page outside a modal. Guests can pass the gallery immediately.

GuestShell currently calls useSmoothScroll by default. Reuse an
existing native mode if available. Otherwise add a backward-compatible
scroll.native flag to the design manifest and honor it in the hook
before creating the scroller. Keep hook calls unconditional. Clean
up when switching designs. Preserve existing behavior elsewhere,
including cover, sheet and dialog scroll containment. Keep shared
code free of design-ID checks. Setting lerp to zero is insufficient.

Keep the gallery preview marker. Hide empty content, simplify for
one photo and keep every supplied image reachable in source order.
Provide labeled controls, keyboard access, full-image viewing,
Escape, focus and scroll restoration, and reduced-motion states.
Test zero, one, two and many photos, long albums, failed images,
touch and wheel scrolling through the gallery to the venue, and
editor jumps. Verify no Lenis instance starts for this design.
Capture the resting gallery and its distinct interaction at 390px.

## Integrate with Chongdai

- Follow modules/designs/types.ts. Implement the manifest, Layout, Thumb, doors and scoped guest styling under modules/designs/orchid-mist/. Keep server-readable files free of client directives. Isolate browser state and animation in client components.
- Import shared guest blocks and local files only. Use manifest extension points for doors, controls, sheets and QR framing. Keep design ID checks out of shared components.
- Register the layout in lib/mock-data.ts, modules/designs/registry.ts and modules/designs/layouts.tsx. Update the design README table. Match the actual template data model for both event types. Keep mock entries and any required new Supabase migration consistent. Check migration names and existing rows before adding anything.
- Preserve data-preview-section markers for card, schedule, gallery and venue. Verify picker, preview dialog, editor scrolling and guest opening.
- Source wording from lib/event-types.ts. Follow lang="km", lang="en", lang-both and lang-sep conventions. Render localized dates, times and numerals. Give Khmer at least 1.6 line height, enough room for stacked marks and no forced tracking. Verify the proposed Khmer display name អ័រគីដេក្នុងអ័ព្ទ against project conventions.
- Load essential cover art first, defer later imagery, reserve image dimensions and clean up timers. Keep controls usable without motion and respect safe areas, visible focus and keyboard navigation.

## Verify and deliver

Follow AGENTS.md. Never run a file-editing or deleting skill on a dirty tree without approval. Use webapp-testing only against local previews with synthetic data. After UI changes use unslop-anything in review mode only. Never use treat, impeccable, fast-anything or shrink-anything for this task.

Test at 320, 390, 430 and 768px and desktop. Check both languages and event types, long Khmer names, absent fields, zero/one/many images, past dates, reduced motion, slow loading, mobile keyboard, RSVP errors and success, QR scanning with local test data, and language switching after opening. Check console errors and hydration. Fix issues and repeat affected checks.

Capture real 390px screenshots of the thumbnail, closed gates, halfway opening, portrait, formal invitation, schedule, gallery, venue, RSVP, gift and sunset. Include English and Khmer examples, an engagement view and desktop evidence. Record the opening if supported. Inspect the captures for clipped marks, broken gate seams, covered faces and unreadable text.

Run npm run build and relevant lint, type and test commands. For backend or security changes, including a database migration, run safe-anything . --offline and report High findings.

Return the local preview route, screenshot paths, changed files, artwork sources, migration status, test results and any unresolved limitations. Distinguish real browser evidence from concept artwork. Leave unrelated work untouched.
