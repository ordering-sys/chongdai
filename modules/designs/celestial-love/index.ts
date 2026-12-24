import type { DesignManifest } from "../types";
import { CelestialLoveBackdrop } from "./Backdrop";
import { CelestialLoveBar, CelestialLoveMusicIcon } from "./Bar";
import { CelestialLoveCoverCard, CelestialLoveNoFrame, CelestialLovePlainCover } from "./cover";
import { celestialLoveDoors } from "./Doors";
import { ClGiftQrFrame, ClSheetClose, ClSheetDecor } from "./sheet";
import { celestialLoveThumb } from "./Thumb";

export const celestialLove: DesignManifest = {
  id: "celestial-love",
  nameEn: "Celestial Love",
  eventTypes: ["wedding", "engagement"],
  thumb: celestialLoveThumb,
  // Two Stars Meet: clear doors over two stars on crossing orbits, part of the page (opening.css).
  doors: celestialLoveDoors,
  CoverCard: CelestialLoveCoverCard,
  plainCover: { Frame: CelestialLoveNoFrame, Content: CelestialLovePlainCover },
  // Midnight bar with a brass line, a blue enamel medallion for the music, atlas-paper sheets (Sheet.css), the dome round the column.
  chrome: {
    tone: "light",
    Bar: CelestialLoveBar,
    MusicIcon: CelestialLoveMusicIcon,
    Backdrop: CelestialLoveBackdrop,
    outline: "#10152D",
    GiftQrFrame: ClGiftQrFrame,
    sheet: { Decor: ClSheetDecor, CloseIcon: ClSheetClose, copyQr: true },
  },
  // The app's own Lenis, a slow glide on the wheel; fingers keep their natural scroll.
  scroll: { lerp: 0.085, wheelMultiplier: 0.9 },
};
