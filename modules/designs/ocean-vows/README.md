# Ocean Vows

សច្ចាស្នេហ៍មាត់សមុទ្រ: a luxury wedding or engagement beside a tropical sea. White silk parts on a mother-of-pearl seal ("The Silk Tide"), the couple stands in a pearl arch on the shore, the story continues on pearl stationery and ends at sunset. Its flower is the white hibiscus. Premium, for weddings and engagements (templates `ocean` and `ocean-engagement`).

## Artwork

The four photographs were generated for this design with Canva's AI image generator, then upscaled in Canva (the content is used under Canva's terms for AI-generated content). They show no real people or places. Each was processed in this repository's tooling (sharp) into the files in `public/templates/ocean-vows/`.

| File | What it is | Canva image (upscaled) |
| --- | --- | --- |
| `ocean-720.webp`, `ocean-1080.webp`, `ocean-1440.webp` | A calm turquoise shore under a pale morning sky, 9 : 16 | MAHegajBrbo (MAHegds10bU) |
| `sunset-720.webp`, `sunset-1080.webp`, `sunset-1440.webp` | The same kind of shore at sunset, for the closing chapter | MAHegRMRIsI (MAHegWnk4p8) |
| `hibiscus.webp` (900 px), `hibiscus-360.webp` | A white hibiscus with leaves, cut out from a flat teal background | MAHegVQnEgw (MAHegbDp4EM) |
| `silk.webp` | A length of sheer white silk, its background removed so only the cloth shows | MAHegbolygw (MAHegQBCenM) |
| `petal-1.webp`, `petal-2.webp`, `petal-3.webp` | Single petals cut from the hibiscus photograph above, not generated separately | from MAHegbDp4EM |

How they were cut out: the hibiscus with a matte from how teal each pixel is, then the teal spill taken off its white edges; the silk by unmixing white cloth from the blue backdrop; the petals with teardrop-shaped masks that leave out the leaves.

Drawn in code (`art.tsx`), not images: the pearl arch and its beads, pearl strands, single pearls, the scallop shell, the mother-of-pearl wax seal (wavy edge, nacre gradient, pressed ring, initials), the tide lines and the paper grain of the stationery.

Seven more images were generated in Canva (a seal, a shell, a pearl strand, paper, a hibiscus corner, light caustics, petals) but only as small previews before the account's AI credits ran out. None of them is used; the pieces they would have been are drawn in code or cut from the hibiscus.

## Where things are

- `palette.ts`: colours (`OV`), the image paths (`ART`, `srcSet`), the ease (`TIDE`) and `fitWords`, which shrinks very long names so they never run off a phone.
- `art.tsx`: everything drawn in code (above). Server-safe, no hooks.
- `icons.tsx`: the design's own line icons (letter, gift, calendar, clock, pin, directions, rings, toast, flower, camera, wave, close, chevron, play, pause, music) and `scheduleIcon`, which picks one for a schedule item from its English title.
- `Ocean.tsx`: the living sea (`OceanScene`: the photograph, a second copy that washes slowly, glints and a sweep of light) and the blurred shore beside the invitation on wide screens (`OceanBackdrop`). Imports `ocean.css`.
- `SilkTide.tsx`, `Doors.tsx`: the opening (silk panels, the shore and seal behind them).
- `Hero.tsx`: chapter 2, the couple in the pearl arch.
- `sections.tsx`: headings, families, the invitation card, save the date (pearl ring), schedule (shoreline timeline), venue.
- `Countdown.tsx`, `Gallery.tsx` (with the fullscreen viewer `OvViewer`), `Celebrate.tsx`, `Closing.tsx`, `Petals.tsx`.
- `Bar.tsx` and `Controls.css`: the bottom bar and the language and music controls. `sheet.tsx` and `Sheet.css`: how the RSVP and gift sheets look, and the pearl frame around the gift QR.
- `Thumb.tsx`: the template card. `cover.tsx`: the cover used in previews.

## The opening: The Silk Tide

About three seconds from the guest's tap on the seal: the seal presses and lifts (the first second) while the words drift up and the silk ribbon slips off; the two silk panels part and slide away (about 0.6 to 2 s); sunlight opens over the shore (from 1.5 s); the couple rises in the pearl arch (from about 2.2 s) and the controls appear (3.1 s). Timings are in `Doors.tsx`, `SilkTide.tsx` and `Hero.tsx`; with "reduce motion" the invitation opens at once.

## Motion

Slow and quiet: the sea washes and glints (9 to 22 s cycles), silk sways, at most six hibiscus petals fall over the hero and the closing, and the countdown digits roll. The sea, the petals and the countdown stop while off screen or when the tab is hidden. With "reduce motion" nothing moves and the petals are not drawn (`ocean.css`).
