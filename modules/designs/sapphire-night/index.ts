import type { DesignManifest } from "../types";
import { SnBottomNav, SnMusicIcon } from "./BottomNav";
import { SapphireNightCoverCard } from "./cover";
import { sapphireNightDoors } from "./Doors";
import { SnGiftQrFrame } from "./Gift";
import { sapphireNightThumb } from "./Thumb";

export const sapphireNight: DesignManifest = {
  id: "sapphire-night",
  nameEn: "Sapphire Night",
  eventTypes: ["engagement", "wedding"],
  thumb: sapphireNightThumb,
  doors: sapphireNightDoors,
  CoverCard: SapphireNightCoverCard,
  chrome: { tone: "navy", Bar: SnBottomNav, MusicIcon: SnMusicIcon, GiftQrFrame: SnGiftQrFrame },
  // The app's own Lenis, a slow glide on the wheel; fingers keep their natural scroll.
  scroll: { lerp: 0.085, wheelMultiplier: 0.9 },
};
