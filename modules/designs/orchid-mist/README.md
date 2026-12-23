# Orchid Mist (អ័រគីដេក្នុងអ័ព្ទ)

Premium, for weddings and engagements (templates `orchid` and `orchid-engagement`). One morning in a secret garden: iron gates open on a glasshouse of white moth orchids, the mist clears, and the walk ends at the same spot at golden hour.

## How it is built

| File | What it holds |
| --- | --- |
| `Doors.tsx`, `Gates.tsx` | The gate: its panels are transparent, so the page's own first chapter shows between the bars |
| `Hero.tsx` | The conservatory, the mist that parts as the gate opens, the couple under the arch |
| `sections.tsx` | Families, letter, date, schedule, venue (server-rendered) |
| `Countdown.tsx`, `Gallery.tsx`, `Viewer.tsx`, `Reply.tsx`, `Closing.tsx` | The other chapters and the full-screen photo viewer |
| `Bar.tsx`, `Controls.css`, `sheet.tsx`, `Sheet.css`, `Backdrop.tsx` | The guest page's own bar, controls, sheets and wide-screen backdrop |
| `art.tsx`, `icons.tsx`, `palette.ts`, `theme.css`, `useSceneProgress.ts` | Arch, paper and leaf shade, the icon family, colours and image paths, ambient motion, scroll-linked motion |

Notes:

- The gate leaves, the silk and the seal share one line (`RAIL` in `Gates.tsx`). Move them together.
- `conservatory-*` and `evening-*` are the same picture, so the closing matches the opening. Replace both or neither.
- `GlassArch` has the opening of `portrait-arch.webp` measured into it. Measure again if the image changes.
- Previews show the invitation in a box narrower than the window, with its own scroll. So chapters size themselves with `cqw` (the page is a size container, see `Layout.tsx`), never `vw`, and scroll-linked motion uses `useSceneProgress`, never `useScroll` directly. Only the gate, which always covers the screen, uses `vw`.
- Flowers stay outside photos and off faces. Petals fall only near the edges.
- The gallery's order of frames per number of photos is `sequence()` in `Gallery.tsx`.

## Artwork (`public/templates/orchid-mist/`)

| Files | Source | Rights |
| --- | --- | --- |
| `conservatory-*` | Generated with Canva AI for this design ([MAHehpaaNZU](https://www.canva.com/M/MAHehpaaNZU)) | Canva's AI product terms |
| `evening-*` | The same picture, regraded to golden hour in code, with drawn lights | as above |
| `gate-left`, `gate-right`, `portrait-arch*` | Original 3D models made for this design, rendered with three.js | Chongdai |
| `silk-sash`, `cotton-paper`, `mist` | Original, drawn in code | Chongdai |
| `orchid-cascade*`, `orchid-bud` | [Orchidee (phalaenopsis) (actm) 03](https://commons.wikimedia.org/wiki/File:Orchidee_(phalaenopsis)_(actm)_03.jpg), Agnes Monkelbaan | CC BY-SA 4.0 |
| `orchid-cluster` | [Phalaenopsis white cultivar 1](https://commons.wikimedia.org/wiki/File:Phalaenopsis_white_cultivar_1.jpg), Ianaré Sévi | CC BY-SA 3.0 |
| `orchid-bloom`, `petal-*`, the relief on `wax-seal` | [Phalaenopsis c.v. orchid](https://commons.wikimedia.org/wiki/File:Phalaenopsis_c.v._orchid_(49376467972).jpg), geoff mckay | CC BY 2.0 |
| `eucalyptus-*`, `leaf-shadow` | [Eucalyptus Cinerea](https://commons.wikimedia.org/wiki/File:Eucalyptus_Cinerea_(40335349065).jpg), Steve McDonald | CC BY 2.0 |
| `date-wreath` | Composed from the cluster, bloom, bud and eucalyptus above | CC BY-SA (from its parts) |

Changes made to the photos: background removed, cropped, whitened or recoloured. The credits are also on `/terms` (`orchidPhotoCredits` in `modules/legal/content.ts`).
