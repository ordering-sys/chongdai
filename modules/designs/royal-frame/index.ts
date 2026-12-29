import type { DesignManifest } from "../types";
import { RfBottomNav, RfMusicIcon } from "./BottomNav";
import { RoyalMaroonCoverCard } from "./cover";
import { royalFrameDoors } from "./Doors";
import { RfCloseIcon, RfGiftQrFrame, RfSheetDecor } from "./sheet";
import { royalFrameThumb } from "./Thumb";

export const royalFrame: DesignManifest = {
  id: "royal-frame",
  nameEn: "Royal Frame",
  eventTypes: ["wedding"],
  thumb: royalFrameThumb,
  doors: royalFrameDoors,
  CoverCard: RoyalMaroonCoverCard,
  chrome: { tone: "light", Bar: RfBottomNav, MusicIcon: RfMusicIcon, GiftQrFrame: RfGiftQrFrame, outline: "transparent", sheet: { Decor: RfSheetDecor, CloseIcon: RfCloseIcon } },
  // The app's own Lenis, a slow glide on the wheel; fingers keep their natural scroll.
  scroll: { lerp: 0.085, wheelMultiplier: 0.9 },
};
