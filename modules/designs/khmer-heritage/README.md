# Khmer Heritage

មរតកខ្មែរ: a royal Cambodian wedding or engagement, told in the materials of a Khmer house: carved teak, kbach in gold leaf, emerald silk, parchment and the golden shower tree. Carved teak gates swing open on the couple's gold seal ("The Royal Khmer Gates") onto a courtyard where the couple stand under a carved Khmer gable. The story continues on parchment and ends at sunset over the rice fields. Its flower is the golden shower (Cassia fistula, ផ្ការាជព្រឹក្ស). Premium, for weddings and engagements (templates `heritage` and `heritage-engagement`).

## Artwork

Every image is an openly licensed photograph from Wikimedia Commons, processed in this repository's tooling (sharp) into the files in `public/templates/khmer-heritage/`. No image was generated. Canva's AI credits ran out before any usable image came back: the one carved-door image it made exists only as a 112 × 198 preview and is not used.

| File | What it is | Source (author, licence) |
| --- | --- | --- |
| `cassia-spray.webp` (1080 px), `cassia-spray-540.webp` | A hanging spray of golden shower, cut out from the sky | [Cassia fistula (Golden rain tree) flowers](https://commons.wikimedia.org/wiki/File:Cassia_fistula_(Golden_rain_tree)_flowers.jpg), Basile Morin, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0). Photographed in Don Tao, Si Phan Don, Laos. |
| `petal-1.webp`, `petal-2.webp`, `petal-3.webp` | Single blossoms and petals cut from the same photograph | same as above |
| `kbach-panel.webp` | The kbach carving toned to oiled teak with gold leaf on its high relief, for the gate panels | [Khmer motifs chan flower](https://commons.wikimedia.org/wiki/File:Khmer_motifs_chan_flower.jpg), Alex.ch ([Flickr](https://www.flickr.com/photos/alex-photos/420123438/)), uploaded by Dara at English Wikipedia, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0). A sandstone pilaster carved with the kbach chan (chan flower) motif. |
| `kbach-crest.webp` | The same carving gilded and cut to its lozenge: the crest on the transom, the lintel and the headings | same as above |
| `kbach-rosette.webp` | Its central flower as a round gilded rosette: the seal, the corners and the timeline | same as above |
| `teak.webp` | Dark oiled wood grain for the gates, lintel, frames and bar | [Egetræ colorolie1](https://commons.wikimedia.org/wiki/File:Egetr%C3%A6_colorolie1.jpg), Jorgenmj, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0). It is an oak board; the product labels were cropped off and it was toned to the colour of oiled teak. |
| `sunset-720.webp`, `sunset-1080.webp`, `sunset-1440.webp` | A sugar palm over the paddies at golden hour, 2 : 3, for the closing | [Ang Kep Nam Huai San - Asian palmyra palm (MGK20549)](https://commons.wikimedia.org/wiki/File:Ang_Kep_Nam_Huai_San_-_Asian_palmyra_palm_(MGK20549).jpg), Markus G. Klötzer, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0). Photographed at Huai San Reservoir, Sisaket province, Thailand, a Khmer-speaking border province; the scene (a lone sugar palm over rice fields) is the one Cambodians know as their own. |

The processed files are adaptations of these photographs and are shared under the same licences (CC BY-SA files under CC BY-SA). The licences ask for public credit: it is in the terms page's "Photo credits" section (`photoCredits` in `modules/legal/content.ts`). Change both together.

How they were made:

- **Golden shower**: matted from the blue sky by how blue each pixel is (blue minus the larger of red and green), the sky unmixed from the soft edges, and the alpha slightly hardened. The photograph cuts the spray off at its right and top, so the page always hangs it with the right side off screen and the top behind a beam (or the scene's edge); the sawn branch ends on the left are tapered. The petals were picked out by a yellow-against-green key and kept as connected pieces.
- **Kbach**: the carving's right half mirrored about its axis (the motif is symmetric, the photograph not quite square-on), smoothed, contrast-equalised (CLAHE) and gradient-mapped either to a teak ramp (dark sunken ground, gold on the highest relief) or a gold ramp. The crest is cut to the lozenge, the rosette to a circle round the central flower.
- **Wood**: cropped and toned. The right gate leaf uses it mirrored, book-matched as a joiner would cut it.
- **Sunset**: a warm split-tone grade.

Drawn in code (`art.tsx`), not images: plain geometry and material only. The outline of the gable, beam and columns round the portrait (steep, nearly straight bargeboards with small plain upturned tips, after photographs of the National Museum of Cambodia's porches; those photographs were only looked at, none is used), the bead moulding round the seal, the gold rules and lozenges, the silk weave and the paper grain. **No kbach is drawn in SVG**: every kbach shape on the page is the carving above.

### What could not be made

- **Illustrated ceremonies**: the brief asked for illustrations of the ceremonies. No openly licensed artwork was found that shows them faithfully without sacred figures, and drawing them by hand risked inventing details. The timeline uses refined line icons of objects instead (a footed tray, rings, a red thread, scissors for the hair-cutting, a lotus for the blessing), chosen from the host's own titles; titles that match nothing get a plain blossom.
- **A Khmer house courtyard photograph**: none was found under an open licence that fits (photos of carved temple doors show deities, Kala or naga, which are sacred and not decoration). The courtyard is drawn as emerald silk, morning light, teak columns and the real golden shower.
- **Carved door photographs**: the gates are composed from the real carving and the real wood above, with mouldings in CSS.

## Cultural notes

- Kbach chan (chan flower) is a non-religious ornamental motif, used here as ornament. No Buddha, deity, Apsara, Kala, naga, garuda, temple silhouette, royal or government emblem appears anywhere.
- Khmer wording uses the app's existing event-type sentences (`lib/event-types.ts`) and plain phrases (សូមគោរពអញ្ជើញ, មាតាបិតាទាំងសងខាង, ថ្ងៃដ៏មានសិរីមង្គល, កម្មវិធីពិធី, ទីកន្លែងប្រារព្ធពិធី, សូមឆ្លើយតប, ដោយក្ដីដឹងគុណ, សូមអរគុណ). No lunar date is invented: the date shows the Khmer solar date and the English date.
- Ceremonies are shown only as the host wrote them; the icons are chosen from their titles and never add a ceremony.
- The golden shower (ផ្ការាជព្រឹក្ស) blooms yellow in the hot season and grows widely in Cambodia. The photograph was taken in southern Laos, where the same tree grows along the Mekong.

## Where things are

- `palette.ts`: colours (`KH`, with `goldInk` for small text on parchment, 5.1 : 1), the image paths (`ART`, `sunsetSrcSet`), the ease (`GRACE`), `fitWords` (shrinks very long names so they never run off a phone), `lastName` and `initials`.
- `art.tsx`: server-safe pieces: `PAPER`, `SILK`, `SilkBand`, `BeadRing`, `Medallion` (the couple's seal), `Crest`, `Rosette`, `GoldRule`, `TeakBoard`, the gable (`GableFrame`, with `GABLE_OPENING` for the photo), `GateLeafArt` (one still gate leaf) and `CrestRule`.
- `icons.tsx`: the design's own line icons (letter, gift, calendar, clock, pin, directions, close, chevron, expand, play, pause, copy, music) and ceremony icons with `ceremonyIcon`, which picks one from a schedule item's Khmer or English title.
- `theme.css`: the slow motion (flowers swaying, sunbeams, dust, seal hint and sheen, petals, music arcs), paused off screen (`data-kh-paused`) and stopped for "reduce motion".
- `Gates.tsx`, `Doors.tsx`: the opening (leaves, light, transom, sash and seal, the guest's nameplate).
- `Hero.tsx`: chapter 2, the couple under the gable in the courtyard.
- `sections.tsx`: headings, families, the formal invitation, the auspicious day (gilded lozenge and week strip), the ceremonies (silk ribbon timeline), the venue.
- `Countdown.tsx`, `Gallery.tsx` (Memories of the Kingdom, with the fullscreen viewer `KhViewer`), `Reply.tsx` (the guest book and the gift), `Closing.tsx` (Golden Blessings), `Petals.tsx`.
- `Bar.tsx` and `Controls.css`: the bottom bar, the music medallion and the language plaque. `sheet.tsx` and `Sheet.css`: the RSVP and gift sheets, and the carved teak frame round the gift QR (outside the QR card: the code and its quiet zone are never covered).
- `Backdrop.tsx`: the scene beside the invitation on wide screens. `Thumb.tsx`: the template card. `cover.tsx`: the gates held still, for previews.

## The opening: The Royal Khmer Gates

About 3.4 seconds from the guest's tap on the gold seal (`Gates.tsx`, `Doors.tsx`):

| Seconds | What happens |
| --- | --- |
| 0 – 0.3 | The seal gives under the finger and light runs across its gold |
| 0.3 – 0.8 | The seal lifts away, the silk sash slips loose to both sides, the names and nameplate fade, a thread of sun opens at the seam |
| 0.8 – 2.6 | Each leaf swings in on its hinge, catching the light then turning into shade, its thickness showing; sunlight floods through, the transom and flowers drift up past the guest, petals fall through the doorway |
| 2.2 – 3.4 | The courtyard: the couple rise under the gable, then their names and the date |

With "reduce motion" the invitation opens at once.

## Motion

Slow and dignified (`GRACE`, a heavy door settling): golden shower sways (9 to 11.5 s), sunbeams drift, at most six petals fall over the courtyard and the closing, the countdown digits settle into place, the music medallion never spins (only two small arcs breathe while a song plays). Everything stops while off screen or when the tab is hidden, and nothing moves for "reduce motion".
