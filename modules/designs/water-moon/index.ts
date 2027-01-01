import type { DesignManifest } from "../types";
import { WaterMoonBackdrop } from "./Backdrop";
import { WaterMoonBar } from "./Bar";
import { WaterMoonCoverCard } from "./Cover";
import { waterMoonDoors } from "./Doors";
import { MusicIcon } from "./icons";
import { WaterMoonCloseIcon, WaterMoonSheetDecor, WaterMoonThanks } from "./sheet";
import { waterMoonThumb } from "./Thumb";

export const waterMoon: DesignManifest = {
  id: "water-moon",
  nameEn: "Water Moon",
  eventTypes: ["wedding", "engagement"],
  thumb: waterMoonThumb,
  // The Lantern Arrival: two pavilion doors that open on the page's own river (Doors.tsx).
  doors: waterMoonDoors,
  CoverCard: WaterMoonCoverCard,
  chrome: {
    tone: "light",
    Bar: WaterMoonBar,
    MusicIcon,
    Backdrop: WaterMoonBackdrop,
    outline: "#2A3560",
    sheet: { Decor: WaterMoonSheetDecor, CloseIcon: WaterMoonCloseIcon, Thanks: WaterMoonThanks, copyQr: true },
  },
  // A long soft glide on the wheel, like a boat; fingers keep their natural scroll.
  scroll: { lerp: 0.065, wheelMultiplier: 0.85 },
};
