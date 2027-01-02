# Chongdai template prompt workflow

## Quick prompts to copy

Copy **one line** into Codex or Claude Code in this project. Replace `[Name]` with your template name. These requests create or update the full 33-section master prompt in `docs/`. Use the implementation example below when you want application changes.

### Your usual requests

```text
Royal Phamuong premium
improve Khmer Heritage
new template Butterfly Waltz premium
New template [Name] Basic
[Name] Premium
Improve Jasmine
```

### Choose a category

Replace `[Category]` with a name from the table. For multiple categories, separate them with commas.

```text
New template [Name] Basic for [Category]
New template [Name] Premium for [Category]
Improve [Name] for [Category]
New template Royal Phamuong Premium for Wedding, Engagement
New template Butterfly Waltz Premium for Birthday
New template [Name] Basic for ឡើងផ្ទះថ្មី
```

### Copy an example by event

The following are example names and requests. You can change the name or switch between Basic and Premium.

| Category | Khmer | Copy one prompt |
|---|---|---|
| Wedding | អាពាហ៍ពិពាហ៍ | `New template Royal Phamuong Premium for Wedding` |
| Engagement | ភ្ជាប់ពាក្យ | `New template Rose Ribbon Basic for Engagement` |
| Housewarming | ឡើងផ្ទះថ្មី | `New template Warm Welcome Basic for Housewarming` |
| Birthday | ខួបកំណើត | `New template Butterfly Waltz Premium for Birthday` |
| Wedding Anniversary | ខួបអាពាហ៍ពិពាហ៍ | `New template Golden Years Premium for Wedding Anniversary` |
| Relationship Anniversary | ខួបស្នេហា | `New template Our First Date Basic for Relationship Anniversary` |
| Grand Opening | ពិធីសម្ពោធ | `New template Ribbon Ceremony Premium for Grand Opening` |
| Business Anniversary | ខួបអាជីវកម្ម | `New template Our Milestone Premium for Business Anniversary` |
| Other Events | ពិធីផ្សេងៗ | `New template Garden Party Basic for Other Events` |

**Category availability** — At the time of writing, [the event definitions](../lib/event-types.ts) include all nine categories. Only Wedding and Engagement are in `EVENT_TYPE_IDS`. You can request a master prompt for any category now. The remaining seven need picker and form readiness checks before release.

### Check, recommend or implement

```text
Check if [Name] already exists and tell me its plan and categories.
Recommend 5 new Premium template names for [Category].
Check if [Category] is ready for templates in the picker and editor.
Implement [Name] using its saved master prompt. Test locally and leave SQL unapplied.
```

## How to handle category requests

- Treat Basic and Premium as plans. Treat the event as a separate choice. Accept the English name, Khmer name or exact ID from `EVENT_TYPES`. An explicit category takes priority over any default. A request for Birthday alone gets only Birthday, even on Premium.
- Recheck `EVENT_TYPES`, `EVENT_TYPE_IDS`, template records, picker, editor, validation and migrations before reporting support. The database enum alone does not confirm a working invitation flow. For a planning-only category, still write the full prompt and list missing integration work. Do not change the picker or database during a prompt request.
- Include the selected category names and IDs in prompt metadata and the planning note. For several categories, specify separate catalog entries and preview coverage for each. When improving an existing design, preserve existing categories and IDs. Flag a new requested category as a proposed addition, never silently repurpose an existing invitation.
- Adapt the greeting, host fields, imagery, timeline, RSVP, optional gift wording and closing in Khmer and English. Use the celebrant for birthdays, hosts for housewarmings, the couple for relationship events, and the organization for business events. Use a custom event title for Other Events. Omit unsupported fields and avoid invented names, ages or years. Test both languages for every requested category.

## Workflow for future sessions

Use this project note to continue the user's invitation design series across sessions. Check the current files each time. They may have changed since the last conversation.

## Understand short requests

- A name alone, “Water Moon premium”, “new template First Snow” or “improve Ocean Vows” normally asks for a complete Claude Code and Codex master prompt in the repository. Use the selected name in the editor when the user clearly refers to it. Allow for spelling such as “premuim”.
- “Check have or not” asks for a status check. Distinguish a planning entry, prompt, implementation, registration and SQL. “Have recommend?” asks for concrete ideas. Leave files alone for advice unless the user also asks to save or add it.
- “Add this” or “write again” updates the relevant prompt. “Implement”, “build it” or “follow this prompt and code it” asks for the actual implementation. Follow the user's current request if it differs from these defaults.
- For prompt-only work, edit documentation and the matching planning row. Do not create application code, artwork or SQL. The instructions inside a prompt are for its future implementer.

## Inspect the project first

1. Read the relevant rows in `note-template-name.md`, including the second table with the opening, frame and flower. Preserve the Khmer name, palette, numbering, tabs, completion notes and unrelated edits.
2. Check existing prompts, `modules/designs/README.md`, the manifest and layout, assets and credits, `lib/mock-data.ts`, `lib/event-types.ts`, registry and migrations. Use the current source to resolve discrepancies. A prompt alone does not mean a template is implemented.
3. Consult existing prompts for technical coverage and to identify ideas already used. Check the design READMEs and shipped behavior where available, since the finished invitation may differ from its brief. Write a fresh outline for each new design.

## Give every new template its own identity

### Creative priorities for every new prompt

For every new Basic and Premium template, include a **CREATIVE PRIORITIES** paragraph near the top of the copyable block. Write it specifically for that design. Prioritize one memorable signature scene, believable physics and high-quality artwork over extra decoration. Include the strongest idea in the first complete draft.

1. Name the scene and describe what the guest sees before, during and after it. Specify the gesture, viewpoint, timing, pause, reversal and reduced-motion composition. Respect the plan’s opening and interaction limits.
2. Explain what makes the movement believable for this subject. Identify contact points, weight, momentum, depth or light behavior, and one visible mistake to check in slow motion. For a quiet design, focus on subtle material behavior.
3. Give the main artwork a production brief covering source, scale, texture, lighting, perspective, edges and phone crops. Identify a specific still frame to inspect at full size and in the picker.
4. Name the optional effects to cut first if they compete with the scene, text, photos, controls or mobile performance. Preserve the signature composition in a lightweight fallback.

Carry these priorities into the art directions, asset budget and acceptance tests. Require evidence of the key frame and the transition in both directions. Use the template’s own subject and materials each time.

### Originality review

Apply this to Basic and Premium. Keep the 33 sections, but choose their titles, order and emphasis around the concept. Start with the experience a guest should remember. Describe what the guest sees, what they do and what changes in response. Choose a particular place, material, craft or custom that explains those choices. Follow the planning row and the user's explicit requests.

Before drafting, compare the idea with the two closest designs and one recent prompt. Look beyond the names and palettes. Check the closed silhouette, first gesture, portrait composition, reading order, use of space, motion, photo changes, navigation and last frame. Include a brief comparison above the copyable block naming the closest overlaps and the decisions that make this invitation different. Keep the block standalone.

- Sketch the closed invitation, the reading view and the gallery in words without mentioning colours or flowers. Each should be recognizable at phone size. Specify type hierarchy, alignment, negative space, portrait crop and how the composition changes on a wide screen.
- Build the journey around a physical action or visual idea particular to this invitation. Vary the pace and where the guest pauses. Choose which moments stay still. Give the date, programme, venue and closing their own compositions. Keep practical information easy to find.
- Invent a gallery interaction. Describe how a guest finds a picture, how two photographs relate in space, how one gives way to another and what happens when interrupted. Changing the shape of a wipe or replacing one flying animal with another is insufficient. Give one-photo and reduced-motion views the same identity.
- Design the opening, icons, active navigation state and final gesture as part of this experience. Avoid repeating a heart that disperses, a circular portrait wreath, a sealed letter, a moving mascot, a day-to-sunset transition or a fly-away ending by default. Butterfly Waltz already combines these. Check other designs for their own signature ideas.
- Keep shared contracts for accessibility, bilingual content, plan limits, guest actions, previews, performance and testing. Choose fresh scene timing, transitions and artwork for each brief. Preserve existing signatures on improvement requests.

Before saving, remove the name, palette and decorative nouns from the proposed scenes in a mental walkthrough. If the result still describes another invitation, rewrite the overlapping composition or behavior. Check that the introduction, numbered sections, art briefs, test scenarios and planning row all describe the same new experience.
4. Default new Premium work to Wedding and Engagement unless the brief or event category suggests otherwise. Label assumed IDs and event types as proposals. Preserve existing IDs, tier, features, host content, URLs and other designs. Check for shared layouts and legacy database assignments before recommending isolation or a migration.

## Deliver the master prompt

Save master prompts in `docs/`. Keep existing filenames when improving a prompt unless the user requests a rename. For new prompts, choose the filename by category.

- Wedding, Engagement or both keep `<template-slug>-prompt.md`, as in `butterfly-waltz-prompt.md`.
- For other categories use `<template-slug>-<category-slug>-prompt.md`, as in [Balloon Sky](balloon-sky-birthday-prompt.md). Use the category slugs below. If one prompt covers several categories, include each applicable suffix once in table order and omit Wedding and Engagement.

| Category | Filename suffix |
|---|---|
| Birthday | `-birthday-prompt.md` |
| Housewarming | `-housewarming-prompt.md` |
| Wedding Anniversary | `-wedding-anniversary-prompt.md` |
| Relationship Anniversary | `-relationship-anniversary-prompt.md` |
| Grand Opening | `-grand-opening-prompt.md` |
| Business Anniversary | `-business-anniversary-prompt.md` |
| Other Events | `-other-events-prompt.md` |

This convention applies only to prompt filenames. Preserve design IDs, template IDs and database records.

Include a title, short creative introduction and one copyable plain-text block with uppercase metadata and 33 substantial numbered sections. The user prefers detailed, standalone prompts with actionable art briefs, motion timing and testing instructions. Keep the full document even when the chat summary is shorter.

Add or update the matching plan row with a relative Full prompt link, tier, event types, distinguishing features and migration status if known. Never mark a design done on the strength of documentation alone. Verify that the saved text, Khmer, sequential sections, code fence and relative link are intact.

In chat, link the document and planning entry, describe the distinctive scenes and gallery in plain English, and give a short copyable instruction pointing Claude Code or Codex to the full file. Include the full prompt inline when requested. State what changed, any assumptions and what remains unimplemented.

## Screen layout and performance for every template

Apply these requirements to **new templates and improvements**, across **Basic and Premium** and all event categories. Include them in each master prompt and follow them during implementation, including when working from an older prompt.

- Use Chongdai's existing responsive guest layout, breakpoints and safe areas. Keep live invitations responsive on phones, tablets and desktops in both orientations.
- Preserve the existing picker, preview and editor dimensions and scaling. Fit the design to those containers without resizing the shared interface.
- Use the standard **390 × 720** viewport for opening previews. For Premium opening images, follow the project's 640 px wide WebP export convention. Keep the Basic tap cover.
- Optimize WebP and AVIF artwork at appropriate display sizes. Compare file size and visual quality, preserve transparency and keep original host photos intact.
- Prioritize only the visible opening assets. Lazy-load later photographs and animation assets as they approach the viewport. Reserve dimensions to prevent layout shifts.
- Avoid unnecessarily large videos and animated GIFs. Use lightweight motion or short compressed clips with still fallbacks where appropriate.
- Pause offscreen animations, video, playback timers and render loops. Suspend visual work in hidden tabs. Respect manual pauses and reduced motion when the view returns.
- Target **60 FPS** with adaptive quality. Reduce decorative particles, blur and rendering resolution first on slower devices. Preserve readable text, clear photos and responsive controls.
- Minimize storage, memory and mobile data use. Reuse assets, avoid duplicate downloads, limit decoded frames and release unused resources.

Use these eight sections as acceptance criteria within the 33-section prompt. The numbers below are targets for review. Record measured results and exceptions separately.

### 1. Phone and browser compatibility

| Platform | Test target |
|---|---|
| iPhone and iPad | iOS or iPadOS 16.4+ with Safari |
| Android phones and tablets | Android 10+ with a compatible browser, including a budget phone |
| Chrome and Edge | 111+ |
| Safari | 16.4+ |
| Firefox | 128+ |
| Samsung Internet | Recent versions on a compatible device |

Check the oldest available target and a current release where possible. An OS version alone does not guarantee browser support. Recheck [Next.js browser support](https://nextjs.org/docs/architecture/supported-browsers) and [Tailwind CSS compatibility](https://tailwindcss.com/docs/compatibility) when dependencies change. Provide a readable static fallback when advanced animation features are unavailable.

### 2. In-app browsers

Check Telegram, Facebook Messenger, Facebook, Instagram, TikTok, LINE and WhatsApp on Android and iPhone where available. Record whether the link opens inside the app or in an external browser. Verify the cover, user-initiated music, scroll reversal, full-screen photos, RSVP, KHQR saving, map links and return navigation. Provide a clear fallback when the embedded browser blocks a download or external action.

Follow the project's local-only browser testing rules. Use webapp-testing with fictional data. Never share a link externally or use production or real accounts for these checks. List unavailable device and app combinations as untested. A resized desktop window does not verify an in-app browser.

### 3. Adaptive animation performance

| Conditions | Target and behavior |
|---|---|
| High-end device | Full effects, target 60 FPS |
| Mid-range device | Reduce secondary effects, target 45–60 FPS |
| Low-end device | Lightweight motion, target 30 FPS |
| Slow connection or data saver | Prioritize the cover and essential details, defer decorative media |
| Older browser | Use supported transitions or a static composition |
| Reduced motion | Show settled scenes, clear photographs and manual gallery controls |

Use observed frame timing and feature support to adapt quality. Reduce particles, live blur, shadows and rendering resolution before sacrificing text clarity, portrait quality or input responsiveness. Pause offscreen video, animation, playback timers and render loops. Suspend visual work in hidden tabs and respect deliberate pauses when the view returns.

### 4. Storage and loading budgets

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

### 5. Responsive screens and previews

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

### 6. Loading and failure recovery

Show the cover and usable opening action as soon as possible. Prioritize only the visible opening assets. Reserve media dimensions and lazy-load later photos and animations near the viewport. Use lightweight placeholders. Never block the invitation on a complete gallery or wildlife clip.

Test cold loads, slow connections, interrupted downloads, failed images and unavailable animation features. Keep names, date, location and available actions readable. Offer retry where appropriate and preserve typed replies on recoverable errors. Never show a successful submission before confirmation.

### 7. Measurements and reporting

| Metric | Target |
|---|---:|
| Largest Contentful Paint (LCP) | ≤ 2.5 seconds |
| Interaction to Next Paint (INP) | ≤ 200 ms |
| Cumulative Layout Shift (CLS) | ≤ 0.1 |
| Animation frame rate | Use the device targets in section 3 |
| Horizontal overflow, clipped Khmer marks and broken images | None |

Record device or emulator, OS, browser, viewport, network and CPU settings. Measure the opening, fast scrolling, mid-scene reversal, gallery transitions and sheet interactions. Report initial transfer, artwork size, memory where available, frame timing and dropped frames. For improvements compare before and after under the same conditions.

Separate local lab observations from real-user field metrics. Report missing measurements explicitly. Do not claim field INP or universal 60 FPS from a local test.

### 8. Final review checklist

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

## Basic template requests

“Jasmine Basic”, “improve Rumduol” and “new template <name> Basic” follow the same full 33-section workflow. Check the catalog and planning notes for the event type. Preserve the existing tier and event when improving a design. For a new Basic template with no specified event, infer from the brief and state the proposed event type. Avoid automatically creating a Premium pair.

- Use [Jasmine](jasmine-prompt.md), [Classic Ivory](classic-ivory-prompt.md) and [Rumduol](rumduol-prompt.md) as examples. Give each Basic design its own flower, realistic materials, portrait treatment, gallery and closing.
- Keep the shared tap-to-open cover. Start any brief page entrance after the guest opens it. Test waiting five seconds before tapping. Preserve cinematic, reversible scroll effects, shared Lenis, native touch, a return-to-top detail and reduced motion.
- Give each gallery an original scroll-driven reveal with full-size viewing. Test zero, one, two and three photos. Omit an empty gallery and let a single photo stand alone. Keep the server-provided list intact for upgraded invitations.
- Keep the shared sticky RSVP and optional Gift controls, music and language controls, plus the bilingual Good to Know guide. Test open and closed replies with and without a gift QR. Guest KHQR access is separate from the host gift ledger.
- Recheck `PLANS.basic` in `lib/mock-data.ts` each session. Current limits are three photos, 150 replies and three months online. Respect the existing restrictions on animated opening doors, custom music uploads, guest-list downloads, personal links and the host gift ledger. Treat these as project settings, never duplicate them in UI logic.
- Verify the Basic still cover, thumbnails, picker, editor and guest page in Khmer and English. Include the same local motion checks, recordings, responsive review and migration assessment as other templates.

## Design preferences to include

- Give each template a memorable opening, frame, real signature flower, local palette, original icons, environmental motion and closing. Follow the project's flower inventory. Audit existing art, keep strong assets and replace weak physical details with licensed photography or original realistic renders. Specify layered assets, sources, credits and honest fallbacks. Preserve customer photos.
- Premium designs include animated doors, believable wildlife or articulated characters appropriate to the theme, realistic light and materials, an exclusive automatic gallery and a custom bottom bar. For Basic preserve the actual plan limits and plain tap cover. Keep motion and gallery behavior appropriate to the tier.
- Make scrolling feel like a film in both directions. Stop mid-scene, reverse without jumping, replay accents on re-entry and provide a short return-to-top detail after a full trip. Keep animal movement natural. Preserve shared Lenis settings, one scroll owner, native touch, reduced motion, offscreen pauses and no scroll traps. Do not reset audio, photos or replies.
- Premium auto galleries advance only while visible and stationary. Provide Play, Pause, Previous, Next, Replay, manual selection and a full-size viewer. Pause on guest interaction. Never auto-scroll the page. Test all supported photo counts including zero and one. Keep faces clear and photos undistorted.
- Use the existing guest shell and a localized adaptive Premium bottom bar for Home, Photos, Venue, RSVP and Gift. Hide unavailable actions. Keep language and music controls, accessible focus, safe areas and readable Khmer and English on phones and desktop.
- Include **Good to Know / ព័ត៌មានគួរជ្រាប** before the closing, with **Your Reply / ការឆ្លើយតប** and optional **Gift / ចំណងដៃ**. Reuse existing sheets and in-page components. Check open and closed replies independently of gift availability. Hide all gift UI without a configured QR. Preserve KHQR quiet zone, saving and same-phone instructions. Test all four states.
- Cover registration, preview markers, scaled picker, thumbnails, localized opening images, database safety, and project rules from the current workspace. New template migrations stay unapplied unless explicitly requested. Check current IDs and free positions. Do not derive positions from planning numbers.
- Require local verification with synthetic data, both languages and event types, phone and desktop recordings, pause and reverse tests, before/after images for improvements, measured performance and honest reporting of missing assets or unverified behavior. Follow current AGENTS and user instructions for skills, tests and approvals.
