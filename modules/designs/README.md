# Invitation designs

One folder per design. A **design** is the look of an invitation: its page, ornaments, thumbnail and images. A **template** is a row in the `templates` table (and `templates` in `lib/mock-data.ts`) with its own name, colours, plan and event type. It names its design in `theme.layout`, and several templates can share one design (Royal Maroon and Angkor Dusk once shared `royal-frame`).

## Designs

| Design | Wedding | Engagement | Birthday | Templates using it |
| --- | --- | --- | --- | --- |
| `classic` | ✓ | ✓ | | Silk Rose |
| `palm-scroll` | ✓ | ✓ | | None. Kept for saved themes that still name it (Classic Ivory and Rumduol used it) |
| `royal-frame` | ✓ | | | Royal Maroon |
| `modern-minimal` | ✓ | | | Jasmine |
| `pavilion` | ✓ | | | Blush Pavilion |
| `gilded-card` | ✓ | | | Gilded Card |
| `photo-story` | | ✓ | | Jade Garden |
| `sapphire-night` | ✓ | ✓ | | Sapphire Night |
| `angkor-dusk` | ✓ | | | Angkor Dusk |
| `ocean-vows` | ✓ | ✓ | | Ocean Vows (one template per event type: `ocean`, `ocean-engagement`) |
| `khmer-heritage` | ✓ | ✓ | | Khmer Heritage (one template per event type: `heritage`, `heritage-engagement`) |
| `orchid-mist` | ✓ | ✓ | | Orchid Mist (one template per event type: `orchid`, `orchid-engagement`) |
| `parisian-letters` | ✓ | ✓ | | Parisian Letters (one template per event type: `parisian`, `parisian-engagement`) |
| `moonlit-garden` | ✓ | ✓ | | Moonlit Garden (one template per event type: `moonlit`, `moonlit-engagement`) |
| `crystal-palace` | ✓ | ✓ | | Crystal Palace (one template per event type: `crystal`, `crystal-engagement`) |
| `autumn-serenade` | ✓ | ✓ | | Autumn Serenade (one template per event type: `autumn`, `autumn-engagement`) |
| `celestial-love` | ✓ | ✓ | | Celestial Love (one template per event type: `celestial`, `celestial-engagement`) |
| `silk-and-stone` | ✓ | ✓ | | Silk & Stone (one template per event type: `silk-stone`, `silk-stone-engagement`) |
| `lavender-chateau` | ✓ | ✓ | | Lavender Château (one template per event type: `lavender`, `lavender-engagement`) |
| `pearl-sonata` | ✓ | ✓ | | Pearl Sonata (one template per event type: `pearl`, `pearl-engagement`) |
| `emerald-dynasty` | ✓ | ✓ | | Emerald Dynasty (one template per event type: `emerald`, `emerald-engagement`) |
| `scarlet-promise` | ✓ | ✓ | | Scarlet Promise (one template per event type: `scarlet`, `scarlet-engagement`) |
| `golden-harvest` | ✓ | ✓ | | Golden Harvest (one template per event type: `harvest`, `harvest-engagement`) |
| `neang-neak` | ✓ | ✓ | | Neang Neak Legend (one template per event type: `neang-neak`, `neang-neak-engagement`) |
| `khmer-kite` | ✓ | ✓ | | Khmer Kite (one template per event type: `kite`, `kite-engagement`) |
| `first-snow` | ✓ | ✓ | | First Snow (one template per event type: `first-snow`, `first-snow-engagement`) |
| `peacock-dance` | ✓ | ✓ | | Peacock Dance (one template per event type: `peacock-dance`, `peacock-dance-engagement`) |
| `water-moon` | ✓ | ✓ | | Water Moon (one template per event type: `water-moon`, `water-moon-engagement`) |
| `shadow-theatre` | ✓ | ✓ | | Shadow Theatre (one template per event type: `shadow-theatre`, `shadow-theatre-engagement`) |
| `butterfly-waltz` | ✓ | ✓ | | Butterfly Waltz (one template per event type: `butterfly-waltz`, `butterfly-waltz-engagement`) |
| `love-express` | ✓ | | | Love Express (weddings only: `love-express`, no engagement twin) |
| `deco-soiree` | ✓ | ✓ | | Deco Soirée (one template per event type: `deco-soiree`, `deco-soiree-engagement`) |
| `birthday-balloon-sky` | | | ✓ | Balloon Sky (birthdays only: `birthday-balloon-sky`) |
| `golden-lotus` | ✓ | | | Golden Lotus |
| `classic-ivory` | ✓ | | | Classic Ivory |
| `rumduol` | | ✓ | | Rumduol |

Keep this table in step with each design's `eventTypes`.

## Files

```
modules/designs/
  types.ts          DesignManifest, ThumbSpec, LayoutProps
  registry.ts       every design's manifest (DESIGNS, getDesign)
  layouts.tsx       every design's page (InvitationLayout), for the editor, picker, pay page and /preview
  guest-designs.tsx every design for guests, each downloaded only when it is used (WithGuestDesign)
  guest-design.tsx  what a loaded design gives the page (useGuestDesign, GuestInvitation)
  shared/           TemplateThumb, OpeningThumb, InvitationCover, PreviewDialog;
                    for film-like designs: film.ts, reel.ts, quiet.ts, watch.ts, Photographs.tsx
  <id>/
    index.ts        manifest: id, name, eventTypes, thumb, optional doors, chrome and CoverCard
    Layout.tsx      the guest invitation page
    guest.tsx       joins the manifest and the page, for guest-designs.tsx
    Thumb.tsx       its card artwork (cards of Basic templates, and until it has an opening picture)
    Doors.tsx       how its opening doors differ from the shared ones (optional, Premium)
    art.tsx         its ornaments (optional)
    README.md       where the artwork came from, notes (optional)
public/templates/<id>/   its images
```

`registry.ts` and `layouts.tsx` load **every** design at once. The guest page and the public pages (home, templates) must stay light, so they never import those two, or a design directly: they use `WithGuestDesign` and `shared/TemplateThumb.tsx`, which download one design at a time. Breaking this still works and still passes TypeScript, but sends all designs to every guest.

## Rules

- A design's files import shared blocks from `@/modules/guest/components/sections`, `islands` and `reveal`, and its own files with `./`. They never import another design's folder.
- **A new film-like design uses `shared/film.ts`** (scenes wound by the scroll), `reel.ts` (the gallery that scrolls the page by itself, both ways), `quiet.ts` (what runs only on screen), `watch.ts` (finds the scroller) and `Photographs.tsx` (the full-screen viewer; give it your colours and icons as `look`). Never copy them into its folder. `birthday-balloon-sky` uses them; older designs still have their own copies, to be moved over one at a time, each tested before the next.
- In `shared/film.ts`, `always: true` is for a scene that changes something outside its own section (a sky behind the whole page). Without it, one jump right over that section leaves the old picture standing.
- Shared files (`GuestShell`, `opening/Doors`, `sheets/`, `BottomSheet`, `sections/`) never check a design's id. A design that needs different doors says so in its manifest's `doors`; a different bar, sheets or QR frame in `chrome`.
- Decorations are `alt=""` images or sit in an `aria-hidden` element. On invitations they, and all buttons, can't be selected, dragged or copied (`app/globals.css`, `.guest-one-lang`), so never put a tap handler on an `aria-hidden` image: put it on the button around it.
- On computers the reply and gift sheets have a slim scrollbar in the template's own colour. A design whose sheet needs another shade sets `--sheet-scroll` on the panel in its stylesheet.
- The guest page scrolls with Lenis. `scroll` in a design's manifest tunes how that feels; `scroll: { native: true }` leaves scrolling to the browser and starts no Lenis (`crystal-palace`).
- A manifest is read on the server too, so `index.ts`, `Thumb.tsx` and `Doors.tsx` have no `"use client"`. A piece that needs the browser (motion, state) goes in its own `"use client"` file, like `pavilion/DoorsCanopy.tsx`.
- **Every design has its own flower**, a real photograph cut out (not a drawn icon), used for its falling petals and doors. Never reuse another design's flower. Images go in `public/templates/<id>/`, with their source and licence in the design's `README.md`. A photo whose licence asks for credit (CC BY, CC BY-SA) is also listed in `photoCredits` in `modules/legal/content.ts`, shown on `/terms`. Taken so far: white daisy, Bellis perennis (`birthday-balloon-sky`), white calla lily, Zantedeschia aethiopica (`deco-soiree`), lily of the valley, Convallaria majalis (`love-express`), ivory freesia (`classic-ivory`), yellow ylang-ylang, Cananga odorata var. fruticosa (`rumduol`; despite the template's name it is not rumdul, which belongs to `gilded-card`), Arabian jasmine, Jasminum sambac (`modern-minimal`), blue water lily (`sapphire-night`), pink sacred lotus (`angkor-dusk`), cherry blossom (`pavilion`, cut from its own painted cover art rather than a photo, see its README), rumdul (`gilded-card`), white hibiscus (`ocean-vows`), golden shower, Cassia fistula (`khmer-heritage`), white moth orchid, Phalaenopsis (`orchid-mist`), powder-blue hydrangea (`parisian-letters`), lavender wisteria (`moonlit-garden`), white gardenia, Gardenia jasminoides (`crystal-palace`), copper-orange dahlia "David Howard", with maple leaves (`autumn-serenade`), blush cosmos, Cosmos bipinnatus (`celestial-love`), white anthurium, Anthurium andraeanum (`silk-and-stone`), English lavender, Lavandula angustifolia (`lavender-chateau`), blush camellia, Camellia japonica (`pearl-sonata`), ivory Yulan magnolia, Magnolia denudata (`emerald-dynasty`), scarlet carnation, Dianthus caryophyllus (`scarlet-promise`), sunflower, Helianthus annuus, with ears of ripe rice (`golden-harvest`), white crinum lily, Crinum asiaticum (`neang-neak`), blue morning glory, Ipomoea tricolor (`khmer-kite`), red amaryllis, Hippeastrum (`first-snow`), blue plumbago, Plumbago auriculata (`peacock-dance`), white tuberose, Agave amica (`water-moon`), scarlet flame-tree blossom, Delonix regia (`shadow-theatre`), peach and cream sweet pea, Lathyrus odoratus (`butterfly-waltz`), pale yellow American lotus, Nelumbo lutea (`golden-lotus`), burgundy cymbidium orchid, Cymbidium Kiwi Midnight "Geyserland" (`royal-frame`), pale green hellebore, Helleborus odorus (`photo-story`) and champei (the shared error and "ended" pages, `public/guest/`).
- Event wording (titles, the invitation sentence, labels) comes from `lib/event-types.ts`; never write `eventType === "wedding" ? … : …`.
- Every layout keeps the `data-preview-section` markers (`card`, `schedule`, `gallery`, `venue`) so the editor's preview can scroll to them.
- The template picker draws its whole phone smaller. `getBoundingClientRect` includes that, but `clientHeight`, `offsetHeight` and `scrollTop` do not: never compare the two kinds directly (see `heightOf` in a design's `film.ts`), or the scenes and galleries run wrong in the picker only.
- Khmer text needs a line height of at least 1.6.

## Keep old templates safe

1. A new template gets its own folder. Never edit an old design to make a new one.
2. Designs never import from each other.
3. Never rename or delete a design or template that is in the database: invitations store its id. Hide it in the admin console instead.
4. Shared files (`GuestShell`, `sections/`, `app/globals.css`) change every invitation. After editing one, open several old designs too.
5. Never edit a migration that has been applied; add a new one. New columns are optional or have a default, so old invitations keep working.
6. Deploy the code first, then run the template's SQL.
7. Run `npm run check:designs` before every commit that touches a template. It finds what TypeScript can't: a missing description, opening or link preview picture, migration or table row, a design that imports another, and a public page that loads every design.

## Names and categories

All designs stay side by side in `modules/designs/`, never in a folder per category: one design can suit several, and its folder name is also its id in the database and its picture folder.

- A design made for one of the newer categories starts with it, so they sort together: `birthday-balloons`, `home-warm-welcome`, `business-gold-ribbon`.
- A design for several categories has just its name: `golden-years`. The designs from before this rule keep their names.
- Choose the folder name well, because it can't change later. The name customers see (`nameEn`, `nameKm`) is separate.

A category needs its own form only when its fields differ from the couple's. Those forms will go in `modules/event-forms/<form>/` (`birthday` is there; `home`, `business` and `custom` are not yet); create each one when its category is built, not before.

## Add a design

1. Copy a design folder that is close to the new one and rename it, e.g. `lotus-garden/`.
2. Edit `index.ts` (id, name, `eventTypes`), `Layout.tsx` and `Thumb.tsx`. Put images in `public/templates/lotus-garden/`.
3. Add `"lotus-garden"` to `TEMPLATE_LAYOUTS` in `lib/mock-data.ts`, write its `guest.tsx` (copy another design's, four lines), then add the design to `registry.ts`, `layouts.tsx`, `guest-designs.tsx` and `THUMBS` in `shared/TemplateThumb.tsx`. TypeScript fails until all of them agree.
4. Add a template that uses it: a migration in `supabase/migrations/` inserting the row with `theme.layout = "lotus-garden"`, and the same row in `templates` in `lib/mock-data.ts`.
   The planned Premium designs already have their rows (`20261223120000_template_collection.sql`), so they need no insert: use the same ids in `lib/mock-data.ts` (`velvet`, `parisian`, `moonlit`, `crystal`, `autumn`, `celestial`, `silk-stone`, `lavender`, `pearl`, `emerald`, `scarlet`, `harvest`, each with an `-engagement` twin). If the finished design changes a name or colour, `update` those rows in a new migration; an insert with `on conflict do nothing` would change nothing.
5. Add it to the table above.
6. The landing page and the picker show Premium templates by their opening screen: save a picture of it (390 × 720 screen, 640 px wide WebP) as `public/templates/openings/<template id>-km.webp` and `-en.webp`, and add the id to `PICTURES` in `shared/OpeningThumb.tsx`. Until then the card artwork shows. An `-engagement` twin needs its own two pictures but no entry. Retake them when the doors change. Then add the design to `MIDDLE` in `scripts/link-preview-art.mjs` and run it: that cuts the background of its link preview (`assets/link-previews/`) from the English picture, and no sample text may show around the card.
7. Describe it in Khmer and English in `modules/marketing/design-copy.ts`, by its first template's id, for its public page and Google.
8. Run `npm run check:designs` and `npm run build`, then open the new template and two or three old ones.

## Category plan

| Category | Type in the code | Form | Folder name starts with | Status |
| --- | --- | --- | --- | --- |
| Wedding | `wedding` | Two names (in the editor) | Plain name | Done |
| Engagement | `engagement` | Two names (in the editor) | Plain name | Done |
| Wedding Anniversary | `wedding_anniversary` | Two names, to confirm | Plain name | Not started |
| Relationship Anniversary | `relationship_anniversary` | Two names, to confirm | Plain name | Not started |
| Birthday | `birthday` | `birthday` | `birthday-` | Switched on in the code, with one template (`birthday-balloon-sky`). Hosts can choose it once that template's SQL has been run after the deploy. Still to decide: the privacy policy's words about children |
| Housewarming | `housewarming` | `home` | `home-` | Not started |
| Grand Opening | `grand_opening` | `business` | `business-` | Not started |
| Business Anniversary | `business_anniversary` | `business` | `business-` | Not started |
| Other Events | `other` | `custom` | Plain name | Not started |

Update the status when a category starts and when it is live. "Not started" means hosts can't choose it yet. Two things are already written for every category: its wording in `EVENT_TYPES` (`lib/event-types.ts`) and its database type (`supabase/migrations/20261230120000_event_categories.sql`; check that it has been run).

## Turn on a category

Do one category at a time, in this order. Hosts see nothing new until the code is deployed and the template's SQL is run.

1. **Wording:** read its Khmer and English in `lib/event-types.ts` and correct it if needed.
2. **Form:** decide which fields it needs. If the two names are enough, keep the editor's form and only change its labels. If not, create `modules/event-forms/<form>/` and show it in the editor's first step (`modules/editor/components/`).
3. **Database:** if it has new fields, add a migration with optional columns or a default. Add the fields to `lib/supabase/database.types.ts` and `lib/data/`. The data retention purge and the activity log triggers must cover them too.
4. **Switch it on in the code:** add the type to `EVENT_TYPE_IDS` in `lib/event-types.ts` and to `EventType` in `lib/supabase/database.types.ts`, then fix what TypeScript reports.
5. **Publish check:** `modules/payments/lib/invitation-checks.ts` asks for both of a couple's names, or a birthday's one name. Add this category's own needs.
6. **Groom and bride everywhere else:** search `lib/` and `modules/` for `groom` and `bride`. They are in the dashboard, gift book and its Excel file, doors, calendar, greeting, link preview, "ended" page and pay page. TypeScript does not find these. An event about one name uses the `main_name` columns and `oneName()` (`lib/event-names.ts`), which those places already handle: list its form in `EVENT_FORMS` (`lib/event-types.ts`).
7. **First template:** follow "Add a design" above. Use the type in its `eventTypes`, its `lib/mock-data.ts` row and its migration. Add a column for the category to the designs table at the top.
8. **Public pages:** check the home page, templates page and wording guide, which list event types or speak only of weddings.
9. **Test:** run `npm run check:designs` and `npm run build`. Create, preview and publish one invitation with the sandbox payment, then open an old wedding and an old engagement.

## The guest page around a design

```
modules/guest/components/
  GuestShell.tsx        doors state, music, language toggle, the RSVP / gift bar
  opening/              PlainCover (Basic), Doors (Premium), CoverGreeting
  sheets/               RsvpSheet, GiftSheet, sheet-theme (light / navy colours)
  sections/             blocks designs share (names, schedule, photos, map)
  islands.tsx, reveal.tsx
```

## One language at a time

Guests see the invitation in the language picked with the KH/EN toggle. Layouts still render both; the `.guest-one-lang` rule in `app/globals.css` hides the other language by `<html lang>`. So in every design:

- Mark each Khmer and English line with `lang="km"` or `lang="en"`. Text without a `lang` always shows.
- Give numbers, dates and times a copy in each language (Khmer numerals in the `km` one).
- Every heading needs an English line too (e.g. `eventType(...).headingEn`), or it disappears in English.
- Put a separator between a Khmer and an English line in `<span className="lang-sep">`.
- A line that must show in either language takes `lang-both`.
