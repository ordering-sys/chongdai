# Chongdai

@AGENTS.md

A Cambodian digital invitation app. Hosts build a wedding or engagement invitation in Khmer and English, pay once per invitation by KHQR, share one link (or a personal link per guest on Premium), and collect RSVPs. Guests open the link in a phone browser, with no app and no account.

The full product spec (screens, states, components, data model, sample data) is in [docs/design-prompt.md](docs/design-prompt.md). Read the relevant section before building a screen.

## Design references

The visual source of truth is two prototype exports. Match their layout, spacing, colours and copy, but write clean Next.js + Tailwind code; never copy their HTML. Ignore each folder's `_runtime/` (it only runs the prototypes). Each `*.dc.html` has its markup at the top and its Khmer/English strings and sample data in the `data-dc-script` block at the bottom; `canvas.json` lists the screens.

- [theabka-mobile-resource/](theabka-mobile-resource/) (390 px): `Main` (landing), `SignIn`, `Templates`, `Editor`, `Pay`, `Dashboard`, `Invite` (guest invitation, RSVP, gift), `States` (empty, loading, upload error, payment expired, 404, link preview).
- [theabka-web-resource/](theabka-web-resource/) (desktop, `lg` and up): `Main` (landing), `WebHowItWorks`, `WebEditor`, `WebDashboard`.

Where the spec and a prototype disagree, follow the prototype and say so (e.g. the sample date is Sunday 13 December 2026; 15 December is a Tuesday).

## Current state

All 9 screens and the extra states are built, plus data retention, RSVP limits, Basic → Premium upgrades, personal guest links and the gift ledger. UI code reads and writes data only through `lib/store.ts`, which is backed by Supabase only (`lib/data/`, `lib/auth/`, `app/api/`); `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are required (there is no localStorage fallback). Never import `lib/data` directly from components.

- Invitation designs: one folder per design in `modules/designs/<id>/` (`index.ts` manifest, `Layout.tsx`, `Thumb.tsx`, optional `art.tsx`), images in `public/templates/<id>/`. Each template names its design in `theme.layout` (`TEMPLATE_LAYOUTS` in `lib/mock-data.ts`); templates may share one. Designs are listed in `modules/designs/registry.ts` (manifests), `layouts.tsx` (pages), `guest-designs.tsx` (one at a time, for guests) and `shared/TemplateThumb.tsx` (cards); TypeScript fails if one is missing. The guest and public pages must never import `registry.ts` or `layouts.tsx`: that sends every design to every visitor. How to add a design or an event type: `modules/designs/README.md`. Shared files never check a design's id: a design's own bar/sheet look goes in its manifest's `chrome`. Every layout keeps the `data-preview-section` markers (card, schedule, gallery, venue).
- Event types: all wording per type (labels, headings, invitation sentence) lives in `lib/event-types.ts`; never write `eventType === "wedding" ? … : …`.
- Events about one name instead of a couple (birthday; switched on in the code, but hosts can choose it only once the `birthday-balloon-sky` template row is in the database): `eventForm()` in `lib/event-types.ts` says which form a type uses, and `oneName()` in `lib/event-names.ts` gives the name, or null for a couple. Any new place that shows names must use it. The form is in `modules/event-forms/birthday/`, its optional lines for designs in `wording.ts` there. Store only the age, never a birth date.
- Server-side guest lookups go through `modules/guest/server/published.ts`; both guest routes render `InvitationPageView` from `modules/guest/server/invitation-page.tsx`.
- Storage buckets (`photos`, `music`, `gift-qr`) are private. Database columns hold refs (`storage://<bucket>/<path>`, see `lib/data/storage-refs.ts`), turned into signed URLs on read. Upload size and type limits are in `lib/data/limits.ts`; the buckets enforce the same rules.
- Uploads: the browser puts the file in Storage under a `new-` name, then calls `/api/uploads`. `modules/editor/server/uploads.ts` renames it, reads its first bytes (`modules/editor/lib/file-kind.ts`) and attaches it, or deletes a fake. Only the server may add `photos` rows or set `gift_qr_url` / `custom_music_ref` to a file; the browser can only remove them.
- After a host saves a live invitation, call the `refreshPublishedInvitation` server action (`lib/data/actions.ts`) so guests see the edit at once.
- `proxy.ts` (Next 16's replacement for middleware) keeps the Supabase session cookie fresh on `/app/*` and `/signin` only; guest pages are untouched.
- Google sign-in runs on our own domain (`/auth/google`, `lib/auth/google-oauth.ts`) when `NEXT_PUBLIC_GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` are set, otherwise through Supabase's hosted flow.
- New account alerts: `alertTeamOfSignup()` (`lib/auth/signup-alert.ts`) emails `COMPANY.email` through Resend once per host, at their first completed sign-in (`profiles.signup_alerted_at`). Call it from every new way to sign in. It is off without `RESEND_API_KEY` and `SIGNUP_ALERT_FROM`. Never put Google data (name, email) in it; the privacy policy says no person reads it.
- Activity log (`activity_log`, shown on the admin console's Audit page): database triggers record what hosts and guests do, and `logHostSignIn()` (`lib/auth/activity.ts`) records sign-ins; call it from every new way to sign in. Store only that something happened, never names, messages or gift details: the privacy policy says so. A new table hosts edit needs its own trigger. Kept 12 months (`ACTIVITY_LOG_MONTHS`).
- Link previews (Telegram, WhatsApp, Messenger): tags in `modules/guest/server/invitation-page.tsx`, picture in `link-preview.tsx` beside it (Khmer lines are drawn by `sharp`, because `next/og` can't join Khmer letters; keep it a JPEG under 600 KB for WhatsApp). Chat apps give up on slow pages, so `htmlLimitedBots` in `next.config.ts` lets their bots use the cached page, and `ShareBar` opens both once to warm the cache.
- The Premium guest list download is an Excel file built with `exceljs` (`modules/dashboard/lib/rsvp-xlsx.ts`). Animations use `motion` (`components/motion/`).
- Hiding a template in the admin console (`templates.active = false`) removes it from the picker (`listPickableTemplateIds`) and the home page; invitations already using it keep working. Hosts cannot read hidden rows, so a database function that needs a template's plan must run as `security definer` or call `template_tier()`. Never make `invitations_guard()` `security definer`: its payment locks depend on `current_user`.
- Templates, plans and music tracks are static in `lib/mock-data.ts` (the database seeds the same ids). `sampleFor(template)` gives the sample invitation that suits its event type (a birthday has its own). Its sample couple and RSVPs are only demo content for the landing page and editor placeholders, never a host's data. The sample invitation is `/i/dara-sophea`, with a sample personal link at `/i/dara-sophea/sample`.
- Which designs the home page shows is set in the admin console: `templates.home_place` (`first`, `more` behind "Show all", `hidden`), read by `modules/landing/server/home-templates.ts` and cached under a tag that `/api/admin/revalidate` drops. If it can't be read, `modules/landing/lib/home-designs.ts` has the default list. The pictures in the hero and the guests section are fixed.
- Schema, RLS, storage and database functions live in `supabase/migrations/` (apply them in order; never edit an applied one, add a new migration). `lib/supabase/database.types.ts` is hand-written to match them; update it with every migration.
- Docs: setup steps in `docs/supabase-setup.md`, env vars in `docs/environment.md`.
- Built-in songs: the `music_tracks` table is the source of truth. Each `url` is a direct link to an audio file (e.g. an `.mp3` on a public bucket or CDN), not a local path and not a YouTube page. The editor lists and previews them from the database, new drafts start with the first active track, and the sample invitation plays the `special-someone` track. `musicTracks` in `lib/mock-data.ts` is only a static reference.
- Venue map: `components/ui/VenueMap.tsx` (Leaflet, OpenStreetMap tiles, no API key). Hosts paste a Google Maps link (parsed in `lib/maps-link.ts`; short `maps.app.goo.gl` links are resolved by `/api/maps/resolve`, Google hosts only) and fine-tune by tapping or dragging the pin. Guests see the same map read-only.
- Help chat (`modules/assistant/`, landing page only): a round button at the bottom right. With `DASHSCOPE_API_KEY` set it is an AI sales agent: typed questions go to `/api/assistant`, which streams an answer from Qwen on Alibaba Cloud Model Studio (`modules/assistant/server/`: `answer.ts` the call, `knowledge.ts` its instructions and facts, built from the landing copy, live prices and visible designs, `limits.ts` the per-visitor and daily limits, counted by `take_assistant_turn()`). The AI has no access to accounts, invitations or payments; it can only show buttons (`[[create]]` etc., `lib/chat.ts`). Suggested questions, and every question when the AI is off, over its limit or failing, get our own answers: `lib/match-topic.ts` matches keywords to the landing FAQ (by `id`) and `modules/assistant/content.ts`. Never store or log what visitors type; the privacy policy says so.
- Guided tours (`modules/guide/`): the chat (AI `[[show:create]]`, or its "Show me" buttons) starts a tour that scrolls, moves a pointer, lights up a part of the page and explains it, and Next runs it from the first step to the last without waiting for the visitor. The home page is the real one; everything after it (sign-in to sharing) is the demo page `/guide` (`components/GuideDemo.tsx`): the real editor sections and designs with the sample couple, all `inert`, so no step needs an account and nothing is saved or paid. Steps are in `lib/tours.ts`, words in `content.ts`; each step points at a `data-guide="…"` attribute. When you change sign-in, the editor steps or payment, update the demo page too. `Guide` sits in the root layout and loads the overlay only while a tour runs; its state is in `sessionStorage`.
- shadcn/ui and PostHog are not installed.

Code layout (modular, by feature):

- `app/`: routes only. Pages stay thin and render a module's component.
- `modules/<feature>/`: one folder per feature: `auth`, `landing`, `templates`, `editor`, `event-forms` (the editor's first step for events that aren't a couple's), `payments`, `dashboard`, `guest`, `legal`, `share`, `retention`, `assistant` (help chat), `guide` (guided tours), `marketing` (the other public pages), `designs` (invitation designs). Inside each one: `components/` (UI), `content.ts` (page copy with `km` and `en` objects, read with `useContent`), and only when needed `hooks/`, `lib/` (pure helpers, safe on client and server) and `server/` (server-only code, never imported by client components).
- `components/`: UI shared across modules only: `ui/` (buttons, `BottomSheet`, `Select`, toasts), `motion/`, `invitation/` (lotus, kbach, phone frame).
- `lib/`: core infrastructure shared by every module: `store.ts`, `data/`, `auth/`, `supabase/`, `i18n.tsx`, `khmer.ts`, `mock-data.ts`, `cn.ts`, `company.ts`.

Modules may import from `components/`, `lib/` and, when needed, from another module's files. `lib/` and `components/` never import from `modules/` (so a few types, like guest titles, are duplicated in `lib/`). Import with the `@/` alias across folders and with `./` inside the same folder.

## Commands

- `npm run dev`: start the dev server
- `npm run build`: production build (run it to check types before calling work done). On this machine it can run out of memory during static page generation (Windows paging file); close the dev server first. If it still fails, `npx next typegen && npx tsc --noEmit -p .` checks types without building.
- `npm run lint`: ESLint
- `npx next typegen`: regenerate route types (needed after adding a route, before a standalone `tsc`).
- `npm run check:designs`: check that every template is complete (description, pictures, migration, guide table), that no design imports another, and that public pages don't load every design. Run it after any template work.
- `npm run bakong:check`: check the Bakong KHQR settings and token (never prints secrets). `-- --qr 0.01` writes a real $0.01 test QR and waits for payment; `-- --md5 <md5>` looks up one payment.
- `node --env-file=.env scripts/push-email-templates.mjs [--dry-run]`: push the 6-digit sign-in code email (`supabase/templates/otp-code.html`) to Supabase Auth. Needs `SUPABASE_ACCESS_TOKEN`.

There is no test runner yet.

## Stack

- Next.js 16 (App Router, TypeScript), React 19, Tailwind CSS 4. This Next.js version differs from older ones: check `node_modules/next/dist/docs/` before using an API you are unsure of (see AGENTS.md). `revalidateTag` needs a second argument (`"max"` or `{ expire: 0 }`); `updateTag` works only in Server Actions.
- Import alias `@/*` points to the project root.
- `cacheComponents` is on in `next.config.ts`: anything that reads runtime data (`useParams`, `useSearchParams`, `params`, cookies) must sit inside a `<Suspense>` boundary or the build fails with a "blocking prerender" error. Guest pages instead use `export const instant = false`. Dynamic routes need `generateStaticParams` with at least one entry. Pipe-free `npm run build` exit codes are the real pass/fail signal.
- Guest invitation data is cached with `"use cache"` and tagged `invitation:<slug>` (`invitationTag` in `lib/data/server.ts`). Anything that changes what guests see (host edits, guest list edits, payments, retention) must refresh that tag.
- `cn()` in `lib/cn.ts` only joins class names; it does not merge Tailwind classes, so never pass two conflicting classes (e.g. two `max-w-*`).
- Backend: Supabase (Postgres with row-level security, Storage, Auth). Hosts sign in with a 6-digit email code or Google; there is no phone or password sign-in.
- Payments: KHQR via Bakong only for now (`modules/payments/server/bakong.ts`, QR built in `modules/payments/server/khqr.ts`); ABA PayWay is not supported yet. `PAYMENT_PROVIDER=sandbox` gives fake payments for local development and is always refused in production.
  - The pay screen also offers "Pay through Telegram" (`COMPANY.telegram`; hidden while that is a placeholder). It opens the chat with a ready message and creates an ordinary KHQR payment record, so staff can take the money in the chat and then use "Mark paid" in the admin console.
- Scheduled job: `vercel.json` runs `/api/cron/retention` daily at 03:00 Cambodia time; it needs `CRON_SECRET` and `SUPABASE_SERVICE_ROLE_KEY`.
- Planned: shadcn/ui, PostHog, Vercel.

## Routes

- `/en`: the landing page in English from the server, for search engines (`EnglishPage` in `lib/i18n.tsx`). SEO lives in `modules/seo/` (titles, descriptions, structured data), `app/robots.ts` and `app/sitemap.ts`; link preview pictures are `opengraph-image.jpg` beside each page. Guest invitations are private: keep their `noindex`, never add them to the sitemap, and don't block `/i/` in robots (link previews need it).
- `/templates`, `/templates/[design]`, `/engagement-invitations`, `/khqr-wedding-gifts`, `/guides/khmer-wedding-invitation-wording`: public pages for search engines, each also in English under `/en`. UI and copy in `modules/marketing/` (`content.ts`; one description per design in `design-copy.ts`, add one with every new design), addresses in its `lib/paths.ts`, Google titles in `modules/seo/page-metadata.ts`. A design's address comes from its English name, so renaming one moves its page. Designs hidden in the admin console answer 404 and leave the sitemap. They share the landing page's `SiteHeader` (its Templates and Guides menus list these pages; add a new page there) and `Footer`, which both link to all of them.
- `/`: landing page (pricing, FAQ). `/privacy`, `/terms`: legal pages. `/signin`: sign in.
- `/auth/callback` (Supabase auth callback), `/auth/google` and `/auth/google/callback` (Google sign-in on our own domain).
- `/i/[slug]`: public guest invitation, server-rendered with Open Graph tags. Shows a bilingual "this invitation has ended" page after its online period.
- `/i/[slug]/[code]`: a guest's personal link (Premium): greets them by title and name, pre-fills and links their RSVP. Unknown codes show the general invitation.
- `/app`: host dashboard (list of invitations)
- `/app/new`: pick a template
- `/app/profile`: the host's profile (name, email, sign-in method) and a way to contact the admin
- `/app/[id]/edit`: step-form editor
- `/app/[id]/pay`: preview and pay; for a live Basic invitation, upgrade to Premium
- `/app/[id]/dashboard`: share card, stats, RSVP limit meter (Basic), sidebar sections Overview, Guest replies (`?view=replies`) and Invited by name (`?view=guests`)
- `/app/[id]/gifts`: the gift ledger as a gift book (Premium)
- `/preview`: the guest page inside the tablet and computer previews (`modules/designs/shared/DevicePreview.tsx`); it shows only the invitation posted to it by our own page
- `/api/payments/khqr` (create a charge; `upgrade: true` for upgrades), `/api/payments/status`, `/api/payments/webhook`, `/api/cron/retention`
- `/api/uploads`: checks a file the editor just uploaded and puts it on the invitation
- `/api/assistant`: one streamed answer from the AI sales chat
- `/api/admin/revalidate`, `/api/admin/check-payment` (looks an unconfirmed payment up at Bakong): called only by the admin console, gated by `lib/auth/admin-secret.ts`

## Product rules

- Pricing: Basic $10 (40,000 ៛), Premium $25 (100,000 ៛), paid once per invitation at publish. A live Basic invitation can upgrade to Premium by paying the difference ($15 / 60,000 ៛); the link stays the same. Building, previewing and editing after publishing are free. Always show both USD and riel.
- What each plan includes lives in `PLANS` (`lib/mock-data.ts`) and the `plans` table; keep them in sync, and with the pricing table (`pricing.compare`) in `modules/landing/content.ts`:

  | | Basic | Premium |
  | --- | --- | --- |
  | Photos | 3 | 6 |
  | Own song upload | no | yes |
  | Guest replies (RSVPs) | 150 | unlimited (2,000 abuse cap in the database) |
  | Opening | plain "tap to open" cover | animated doors |
  | Guest list download | no | yes |
  | Personal links per guest | no | yes |
  | Gift ledger | no | yes |
  | Online after the event | 3 months | 6 months |

- One RSVP is one form a guest sends, for up to 10 people; every reply counts toward the limit, including "not coming". In host-facing copy say "guest replies" or "families", not "RSVPs". The database also throttles RSVPs to 40 per invitation per 10 minutes.
- Personal links (`invitation_guests`): the host adds guests with a title (លោក, លោកស្រី, កញ្ញា, ឯកឧត្តម, លោកជំទាវ, លោកគ្រូ, អ្នកគ្រូ, or none), a Khmer name, an optional English name, and who comes with them (family, partner, wife, husband, friend, or no one). Greeting text and keys live in `modules/guest/lib/greeting.ts`. Replies from a personal link are linked to the guest and count toward the RSVP limit.
- The gift section shows the host's own KHQR image. It is optional: an invitation can be published without one, and guests then see no gift button. What publishing needs is decided in `modules/payments/lib/invitation-checks.ts`. The app never handles gift money.
- Gift ledger (`gift_entries`, Premium, spec in `docs/gift-ledger-spec.md`): the host records envelopes and gifts they received (giver, side, cash / KHQR / gold / other, amount, note) and downloads them as Excel. The dashboard's "Gifts" tab is a summary that opens `/app/[id]/gifts`, laid out like a paper gift book (សៀវភៅចំណងដៃ): a green and gold cover, ruled numbered pages of 12 lines with a total per page, one page on phones and a two-page spread from `lg`. Tapping a line edits it. A "Hide totals" / "Show totals" button masks the riel and dollar totals (cover, page totals and the Gifts tab, not each line's amount); the choice is saved per device in `localStorage` and shared by those screens (`modules/dashboard/hooks/useGiftTotalsHidden.ts`, `modules/dashboard/components/GiftTotals.tsx`). This page is the one place in the host app that uses Khmer ornaments, because it imitates the printed book. Who can see and edit it is decided by `giftLedgerAccess()`. Host only, never shown to guests, so it needs no `invitation:<slug>` refresh. Amounts are riel or US cents; never convert or add the two currencies together. Editable while the invitation is online, read-only after it ends, and purged with the rest of the content. UI in `modules/dashboard/components/GiftBook.tsx` (page), `GiftLedger.tsx` (tab) and `GiftEntrySheet.tsx`, helpers in `modules/dashboard/lib/gift-ledger.ts`.
- Invitation statuses: draft and live. A paid payment (webhook or status poll) sets the invitation to live via `mark_payment_paid()`.
- Data retention: a live invitation stays online 3 months (Basic) or 6 months (Premium) after the event date (counted from no later than 12 months after publishing), then shows "ended". 30 days later its content is purged (photos, music, gift QR, RSVPs, views, guest names, event details), keeping only names, date and slug. Unpaid drafts are deleted after 3 months without edits. Unfinished payments are deleted, and raw provider data cleared, after 30 days. Rules live in `modules/retention/lib/policy.ts` and the retention migrations; the privacy policy and terms (`modules/legal/content.ts`, with `LEGAL_UPDATED` in `lib/company.ts`) describe them. Change all of them together.

## Language and design

- Khmer first, English beside it. A language dropdown (`components/ui/LanguageMenu.tsx`) switches the host UI; the guest invitation has its own KH/EN toggle and shows one language at a time (both are rendered; `.guest-one-lang` in `app/globals.css` hides the other one by `<html lang>`). Mark every Khmer and English line with `lang`, give numbers and dates a copy in each language, wrap separators between the two in `.lang-sep`, and use `lang-both` for a line that must show in either.
- Invitations use Khmer numerals and Khmer dates (e.g. ថ្ងៃអាទិត្យ ទី១៥ ខែធ្នូ ឆ្នាំ២០២៦), with the Western date smaller underneath.
- Colours (whole site, tokens in `app/globals.css`): dark green `#1A3F22` (primary), olive `#58761B` (success / attending), gold `#D99201` (accent), brown `#905A01` (small gold text), charcoal `#2B2B2B` (text), red `alert` `#C62828` (errors, deleting and "not coming" only). The token names come from the first palette: `maroon` is the dark green, `jade` the olive, `gold-ink` the brown. Never hard-code hex values. These replace the prototypes' maroon.
- Invitation designs do not follow the brand colours: `.invitation-theme` keeps the original maroon and gold tokens around every design, its thumbnail and the guest page (reply and gift sheets included). Put it around any new place that renders a design outside `InvitationLayout`.
- The landing page (`/`): a white page with frosted glass panels (`.glass-pane` in `app/globals.css`) where there is soft light behind them (`.glass-light`): the navbar, the strip under the hero, guests, pricing, the closing banner and the footer. Templates, steps and FAQ stay open on the plain page. Two linked wedding rings (`LinkedRings`) sit behind the hero's and the closing banner's doors, no photo behind the content. Its signature shape is the arched door with a fine gold line inside (`.door-line` in `app/globals.css`), used for the hero and closing banner; the photo and the Premium column share the arch. Prefer space and thin lines over boxes. Its `#section` links glide (`modules/landing/hooks/useAnchorScroll.ts`). Sections below the hero come in as they are scrolled to: put `data-reveal=""` on a part (`modules/landing/hooks/useScrollReveal.ts`, timing in `--in-delay` and `--in-rise`).
- Landing page hero: the band (`--color-hero`) is pale green in light mode and deep green in dark mode. The text sits beside a green arched door (`bg-hero-door`) with three invitations in front of it. Never let the door or another card cover an invitation.
- Dark mode covers every page except the guests' ones, which carry `.guest-page` and always stay light. It is saved per device (`chongdai.theme`, light by default) and all its colours are in one block in `app/globals.css`. Normal classes adapt on their own: `bg-white`, `bg-ivory`, `text-maroon`, `border-maroon`, `text-charcoal` and `text-alert` change, while `bg-maroon` stays a green fill. Use `night:` for exceptions, and `.light-surface` around anything that must stay light (a KHQR code, printed paper, a frame showing an invitation). Never rename those classes on shared buttons and sheets: the designs' `Sheet.css` files select them. Headers use `components/ui/DisplayControls.tsx` (language dropdown and theme switch); `LanguageToggle` is for guest pages.
- Page and navbar backgrounds are white on every page in light mode (`bg-page`), not ivory. This overrides the prototypes, which use ivory. Cards stand out through `shadow-card`, which includes a hairline edge.
- Fonts (Google Fonts via `next/font`): Moul (Khmer decorative titles only), Noto Serif Khmer (Khmer section headings on the landing page only), Kantumruy Pro (Khmer UI and body), Playfair Display (English invitation titles and landing page headings), Inter (English UI).
- Khmer text needs line height of at least 1.6 so stacked vowels and subscripts don't clip, including inside buttons.
- Mobile-first at 390 px. Tap targets at least 44 px, 12 px corner radius, shadows on cards only.
- Khmer ornaments (kbach borders, lotus, jasmine) go on invitation pages only, used lightly. Keep the host app plain.
- Host UI patterns:
  - `/app`, `/app/new`, the invitation dashboard and the gift book sit in `HostShell` (`modules/dashboard/components/`): a glass sidebar from `lg` (collapsible to an icon rail, remembered per device), and a top bar with a slide-in menu on phones. The editor and pay screens stay full-width without the sidebar. These pages, the editor and the pay screen have a glass look (`.glass-shell` in `app/globals.css`): see-through `bg-white shadow-card` panels over soft green and gold light, never a photo. All of them, and the sign-in page, also carry `.glass-vivid`: clearer `rounded-3xl` panels, `.glass-tile` for a small piece lying on a panel, `.glass-field` for inputs, and richer light with round shapes. The editor's and pay page's top and bottom bars float from `lg`. The editor's navbar and its step progress are two separate bars. Menus are nearly solid; dialogs and the gift book's pages are solid. Don't add `backdrop-filter` to cards: it traps their menus under the next card.
  - Forms and confirmations open in `BottomSheet` with `dialogOnDesktop` (a sheet from the bottom on phones, a centred modal from 640 px).
  - Never use `window.confirm` or `alert`.
  - Use `components/ui/Select`, `DatePicker` and `TimePicker` instead of a native `<select>`, `type="date"` or `type="time"`.
  - Loading: `RouteProgress` (root layout) shows a gold bar while a new page loads, and the page area of `HostShell` turns into the next page's placeholder (`PageSkeleton`, also used by `DashboardSkeleton` on a first load). No spinners in the sidebar.
  - The editor's preview switches between phone, tablet and computer (`DeviceSwitch`). Tablet and computer are a real `/preview` frame at that screen size, because designs change with the window width. The page behind the invitation column (`GuestColumn`) is shared with the guest page.
  - "Contact admin" (`ContactAdmin`, in the sidebar and on the profile page) offers Telegram and Facebook only. The links are `COMPANY.telegram` and `COMPANY.facebook` in `lib/company.ts` (also used by the landing page footer); while both are still placeholders it offers `COMPANY.email` instead.
  - `SiteGuard` (root layout, production only) blocks inspect shortcuts, the mouse's right-click menu and image dragging, and sends visitors of a copied page to `NEXT_PUBLIC_SITE_URL`. It is only a deterrent: never rely on it for security. `next.config.ts` stops other sites from framing ours.
  - Keep one strong (green) button per area; secondary actions go in a quiet button or a ⋯ menu.
  - Show a Premium badge only where a Basic host meets a locked feature, never to Premium hosts.
