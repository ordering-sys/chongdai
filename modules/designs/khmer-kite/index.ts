import type { DesignManifest } from "../types";
import { KhmerKiteBackdrop } from "./Backdrop";
import { KhmerKiteBar, KhmerKiteMusicIcon } from "./Bar";
import { KhmerKiteCoverCard, KhmerKiteNoFrame, KhmerKitePlainCover } from "./cover";
import { khmerKiteDoors } from "./Doors";
import { KkGiftQrFrame, KkSheetClose, KkSheetDecor } from "./sheet";
import { khmerKiteThumb } from "./Thumb";

export const khmerKite: DesignManifest = {
  id: "khmer-kite",
  nameEn: "Khmer Kite",
  eventTypes: ["wedding", "engagement"],
  thumb: khmerKiteThumb,
  // The Wind Arrives: the doors are clear, and behind them the page's own first scene, where both kites go up (heroFilm.ts).
  doors: khmerKiteDoors,
  CoverCard: KhmerKiteCoverCard,
  plainCover: { Frame: KhmerKiteNoFrame, Content: KhmerKitePlainCover },
  // A white paper bar with a bamboo edge, the sounding bow for the music, sheets of thin paper hung from bamboo (Sheet.css).
  chrome: {
    tone: "light",
    Bar: KhmerKiteBar,
    MusicIcon: KhmerKiteMusicIcon,
    Backdrop: KhmerKiteBackdrop,
    outline: "#D9E6EE",
    GiftQrFrame: KkGiftQrFrame,
    sheet: { Decor: KkSheetDecor, CloseIcon: KkSheetClose, copyQr: true },
  },
  // The app's own Lenis, a slow glide on the wheel; fingers keep their natural scroll.
  scroll: { lerp: 0.085, wheelMultiplier: 0.9 },
};
