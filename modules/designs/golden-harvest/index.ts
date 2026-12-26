import type { DesignManifest } from "../types";
import { GoldenHarvestBackdrop } from "./Backdrop";
import { GoldenHarvestBar, GoldenHarvestMusicIcon } from "./Bar";
import { GoldenHarvestCoverCard, GoldenHarvestNoFrame, GoldenHarvestPlainCover } from "./cover";
import { goldenHarvestDoors } from "./Doors";
import { GhGiftQrFrame, GhSheetClose, GhSheetDecor } from "./sheet";
import { goldenHarvestThumb } from "./Thumb";

export const goldenHarvest: DesignManifest = {
  id: "golden-harvest",
  nameEn: "Golden Harvest",
  eventTypes: ["wedding", "engagement"],
  thumb: goldenHarvestThumb,
  // The Sun Comes Up: the doors are clear, and the page's own first scene goes from blue to morning behind them (scene.css).
  doors: goldenHarvestDoors,
  CoverCard: GoldenHarvestCoverCard,
  plainCover: { Frame: GoldenHarvestNoFrame, Content: GoldenHarvestPlainCover },
  // Palm-green bar with a woven edge, a small tray for the music, rice-paper sheets under a krama check (Sheet.css).
  chrome: {
    tone: "light",
    Bar: GoldenHarvestBar,
    MusicIcon: GoldenHarvestMusicIcon,
    Backdrop: GoldenHarvestBackdrop,
    outline: "#875410",
    GiftQrFrame: GhGiftQrFrame,
    sheet: { Decor: GhSheetDecor, CloseIcon: GhSheetClose, copyQr: true },
  },
  // The app's own Lenis, a slow glide on the wheel; fingers keep their natural scroll.
  scroll: { lerp: 0.085, wheelMultiplier: 0.9 },
};
