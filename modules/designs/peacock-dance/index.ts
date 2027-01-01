import type { DesignManifest } from "../types";
import { PeacockDanceBar } from "./Bar";
import { PeacockDanceCoverCard } from "./Cover";
import { peacockDanceDoors } from "./Doors";
import { MusicIcon } from "./icons";
import { PeacockDanceCloseIcon, PeacockDanceSheetDecor, PeacockDanceThanks } from "./sheet";
import { peacockDanceThumb } from "./Thumb";

export const peacockDance: DesignManifest = {
  id: "peacock-dance",
  nameEn: "Peacock Dance",
  eventTypes: ["wedding", "engagement"],
  thumb: peacockDanceThumb,
  // The First Display: two cobalt garden doors, and a real peacock behind them (Doors.tsx).
  doors: peacockDanceDoors,
  CoverCard: PeacockDanceCoverCard,
  chrome: {
    tone: "light",
    Bar: PeacockDanceBar,
    MusicIcon,
    outline: "#D9D6C8",
    sheet: { Decor: PeacockDanceSheetDecor, CloseIcon: PeacockDanceCloseIcon, Thanks: PeacockDanceThanks, copyQr: true },
  },
  // The app's own Lenis, a long soft glide on the wheel; fingers keep their natural scroll.
  scroll: { lerp: 0.065, wheelMultiplier: 0.85 },
};
