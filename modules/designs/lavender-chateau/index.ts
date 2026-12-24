import type { DesignManifest } from "../types";
import { LavenderChateauBackdrop } from "./Backdrop";
import { LavenderChateauBar, LavenderChateauMusicIcon } from "./Bar";
import { LavenderChateauCoverCard, LavenderChateauNoFrame, LavenderChateauPlainCover } from "./cover";
import { lavenderChateauDoors } from "./Doors";
import { LcGiftQrFrame, LcSheetClose, LcSheetDecor } from "./sheet";
import { lavenderChateauThumb } from "./Thumb";

export const lavenderChateau: DesignManifest = {
  id: "lavender-chateau",
  nameEn: "Lavender Château",
  eventTypes: ["wedding", "engagement"],
  thumb: lavenderChateauThumb,
  // The French Windows: the words over the page's own window, whose casements swing open (scene.css).
  doors: lavenderChateauDoors,
  CoverCard: LavenderChateauCoverCard,
  plainCover: { Frame: LavenderChateauNoFrame, Content: LavenderChateauPlainCover },
  // Deep cypress bar, an enamel music button with a brass edge, linen-paper sheets (Sheet.css), the house's wall carried on round the column.
  chrome: {
    tone: "light",
    Bar: LavenderChateauBar,
    MusicIcon: LavenderChateauMusicIcon,
    Backdrop: LavenderChateauBackdrop,
    outline: "#C9B793",
    GiftQrFrame: LcGiftQrFrame,
    sheet: { Decor: LcSheetDecor, CloseIcon: LcSheetClose, copyQr: true },
  },
  // The app's own Lenis, a slow glide on the wheel; fingers keep their natural scroll.
  scroll: { lerp: 0.085, wheelMultiplier: 0.9 },
};
