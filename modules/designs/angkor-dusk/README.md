# Angkor Dusk

Angkor Wat at sunset, and the pink sacred lotus (ឈូក).

## Angkor Wat at dusk

`angkor-wat-640.webp`, `angkor-wat-1200.webp` and `angkor-wat-2400.webp` are a crop, centred on the temple, of "DSC 1038 00001 - Flickr - Gabriele Spalla.jpg" (5468 × 3645) on Wikimedia Commons, public domain.
https://commons.wikimedia.org/wiki/File:DSC_1038_00001_-_Flickr_-_Gabriele_Spalla.jpg

Used on the cover (`AdHorizon`), behind the thanks (where night falls over it), along the bottom of the doors and on the template card.

## The Apsara lintel

`apsara-800.webp` and `apsara-1600.webp` are a crop (the two faces and raised hands) of "WLA haa Dancing Apsaras Cambodia Bayon period.jpg", a Khmer sandstone relief, on Wikimedia Commons, CC0.
https://commons.wikimedia.org/wiki/File:WLA_haa_Dancing_Apsaras_Cambodia_Bayon_period.jpg

## The night sky

`stars.webp` is a patch of sky from "February -conservationlands15 Social Media Takeover- Top 15 Places on National Conservation Lands for Night Sky Viewing (16358792937).jpg" on Wikimedia Commons, public domain (Bureau of Land Management). Its dark is made transparent so only the stars show, and it is mirrored into a seamless tile.
https://commons.wikimedia.org/wiki/File:February_-conservationlands15_Social_Media_Takeover-_Top_15_Places_on_National_Conservation_Lands_for_Night_Sky_Viewing_(16358792937).jpg

## Its flower: pink sacred lotus (ឈូក)

Photographs on Wikimedia Commons, cut out for this design:

- `pond-flower.webp`, `pond-stem.webp` and `pond-pads.webp` are AI-generated botanical illustrations based on lotus references.
- `lotus.webp` (the open flower): "Nelumbo nucifera2.jpg", public domain.
  https://commons.wikimedia.org/wiki/File:Nelumbo_nucifera2.jpg
- `lotus-bud.webp` (the closed bud): "Nelumbo nucifera3.jpg", public domain.
  https://commons.wikimedia.org/wiki/File:Nelumbo_nucifera3.jpg

## Where things are

- `art.tsx`: colours (`DUSK`), the lotus (`AdLotus`), the page's dusk sky (`DuskSky`), the photograph of Angkor Wat (`AngkorPhoto`, 640, 1200 and 2400 px wide) and the temple-window arch (`ARCH_PATH`).
- `scenes.tsx`: the page's pieces and their motion. The pinned cover (`AdHero`, its lotuses in `HERO_LOTUSES`), the pinned gallery (`AdGateways`), night falling (`AdNightfall`), blocks rising out of the water (`AdEmerge`), lotus buds that bloom (`AdBloom`), section heads (`AdSectionHead`), the schedule's lit times (`AdLamp`), photos in the arch (`AdArch`), the carved Apsara lintel (`AdApsaraLintel`) and the card (`AdCard`).
- `motion.tsx`: `AdCalmScroll` (client), which holds ambient motion still while the guest scrolls.
- `Doors.tsx`: a dusk sky across both leaves, the photograph along the bottom, split at the seam. `Thumb.tsx`: the card, a small copy of the cover.

## Its motion: night falls over Angkor Wat

Its own, shared with no other design. All CSS in app/globals.css (`.ad-*`), driven by the scroll (`animation-timeline`), on top of the smooth scrolling every invitation has (Lenis):

- **The cover holds** (`.ad-hero`, sticky, about a screen and a quarter of scrolling) and plays like a film: the couple rises out of the moat below the temple, one lotus on each side comes up from the water as a bud and opens, the view draws closer to Angkor Wat, night falls and the stars come out.
- **The gallery holds** (`.ad-gates`) while the guest walks through temple gateways: the photo in front comes towards them and passes, the next steps forward, a gold line shows how far they have walked.
- Real stars come out over the whole page as the guest scrolls down (`.ad-nightfall`, `.ad-dusk`; one sticky screen-sized layer).
- Blocks rise out of the water, uncovered from the bottom up (`.ad-emerge`).
- The carved Apsaras come out of shadow as low sunlight crosses them (`.ad-shade`, `.ad-rake`).
- Each time in the schedule lights up in gold as it reaches the middle of the screen (`.ad-lamp`, opacity only).
- Lotus buds open at each section (`.ad-bloom-*`); at the end night falls over the photograph of Angkor Wat (`.ad-night-*`).

Screen-tall parts are sized in `cqh` (the phone's screen, or a preview's scroller) divided back by a preview's zoom (`--sn-zoom`). Without scroll-driven animations, or with "reduce motion", the page rests in its finished state: the couple and the lotuses in place, the gallery a column.
