import type { DesignManifest } from "../types";
import { SilkAndStoneBackdrop } from "./Backdrop";
import { SilkAndStoneBar, SilkAndStoneMusicIcon } from "./Bar";
import { SilkAndStoneCoverCard, SilkAndStoneNoFrame, SilkAndStonePlainCover } from "./cover";
import { silkAndStoneDoors } from "./Doors";
import { SsGiftQrFrame, SsSheetClose, SsSheetDecor } from "./sheet";
import { silkAndStoneThumb } from "./Thumb";

export const silkAndStone: DesignManifest = {
  id: "silk-and-stone",
  nameEn: "Silk & Stone",
  eventTypes: ["wedding", "engagement"],
  thumb: silkAndStoneThumb,
  // The Sliding Walls: two halves of one marble slab over the page's own courtyard (scene.css).
  doors: silkAndStoneDoors,
  CoverCard: SilkAndStoneCoverCard,
  plainCover: { Frame: SilkAndStoneNoFrame, Content: SilkAndStonePlainCover },
  // Deep olive bar and controls with a bronze edge, cotton-paper sheets (Sheet.css), the courtyard's wall carried on round the column.
  chrome: {
    tone: "light",
    Bar: SilkAndStoneBar,
    MusicIcon: SilkAndStoneMusicIcon,
    Backdrop: SilkAndStoneBackdrop,
    outline: "#B5A792",
    GiftQrFrame: SsGiftQrFrame,
    sheet: { Decor: SsSheetDecor, CloseIcon: SsSheetClose, copyQr: true },
  },
  // The app's own Lenis, a slow glide on the wheel; fingers keep their natural scroll.
  scroll: { lerp: 0.085, wheelMultiplier: 0.9 },
};
