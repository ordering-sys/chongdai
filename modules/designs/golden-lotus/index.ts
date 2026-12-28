import type { DesignManifest } from "../types";
import { GlBottomNav, GlMusicIcon } from "./BottomNav";
import { GoldenLotusCoverCard } from "./cover";
import { goldenLotusDoors } from "./Doors";
import { GlCloseIcon, GlGiftQrFrame, GlSheetDecor } from "./sheet";
import { goldenLotusThumb } from "./Thumb";

export const goldenLotus: DesignManifest = {
  id: "golden-lotus",
  nameEn: "Golden Lotus",
  eventTypes: ["wedding"],
  thumb: goldenLotusThumb,
  doors: goldenLotusDoors,
  CoverCard: GoldenLotusCoverCard,
  chrome: { tone: "light", Bar: GlBottomNav, MusicIcon: GlMusicIcon, GiftQrFrame: GlGiftQrFrame, outline: "transparent", sheet: { Decor: GlSheetDecor, CloseIcon: GlCloseIcon } },
  // The app's own Lenis, a slow glide on the wheel; fingers keep their natural scroll.
  scroll: { lerp: 0.085, wheelMultiplier: 0.9 },
};
