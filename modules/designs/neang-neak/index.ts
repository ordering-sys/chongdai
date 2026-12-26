import type { DesignManifest } from "../types";
import { NeangNeakBackdrop } from "./Backdrop";
import { NeangNeakBar, NeangNeakMusicIcon } from "./Bar";
import { NeangNeakCoverCard, NeangNeakNoFrame, NeangNeakPlainCover } from "./cover";
import { neangNeakDoors } from "./Doors";
import { NnGiftQrFrame, NnSheetClose, NnSheetDecor } from "./sheet";
import { neangNeakThumb } from "./Thumb";

export const neangNeak: DesignManifest = {
  id: "neang-neak",
  nameEn: "Neang Neak Legend",
  eventTypes: ["wedding", "engagement"],
  thumb: neangNeakThumb,
  // The Underwater Kingdom: the doors are clear, and the page's own first scene comes up out of the water behind them (scene.css).
  doors: neangNeakDoors,
  CoverCard: NeangNeakCoverCard,
  plainCover: { Frame: NeangNeakNoFrame, Content: NeangNeakPlainCover },
  // Deep teal bar under a gold line, a shell for the music, ivory sheets under the gold cloth (Sheet.css).
  chrome: {
    tone: "light",
    Bar: NeangNeakBar,
    MusicIcon: NeangNeakMusicIcon,
    Backdrop: NeangNeakBackdrop,
    outline: "#0B5054",
    GiftQrFrame: NnGiftQrFrame,
    sheet: { Decor: NnSheetDecor, CloseIcon: NnSheetClose, copyQr: true },
  },
  // The app's own Lenis, a slow glide on the wheel; fingers keep their natural scroll.
  scroll: { lerp: 0.085, wheelMultiplier: 0.9 },
};
