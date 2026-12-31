import type { DesignManifest } from "../types";
import { FirstSnowBar } from "./Bar";
import { FirstSnowCoverCard } from "./Cover";
import { firstSnowDoors } from "./Doors";
import { MusicIcon } from "./icons";
import { FirstSnowCloseIcon, FirstSnowSheetDecor, FirstSnowThanks } from "./sheet";
import { firstSnowThumb } from "./Thumb";

export const firstSnow: DesignManifest = {
  id: "first-snow",
  nameEn: "First Snow",
  eventTypes: ["wedding", "engagement"],
  thumb: firstSnowThumb,
  // The First Breath: two frosted cabin doors on their outer hinges (Doors.tsx).
  doors: firstSnowDoors,
  CoverCard: FirstSnowCoverCard,
  // A beam of pine for the bar; sheets of cream paper, and the mailbox once a reply is in (Sheet.css).
  chrome: {
    tone: "light",
    Bar: FirstSnowBar,
    MusicIcon,
    outline: "#D8DDD6",
    sheet: { Decor: FirstSnowSheetDecor, CloseIcon: FirstSnowCloseIcon, Thanks: FirstSnowThanks, copyQr: true },
  },
  // The app's own Lenis, a slow glide on the wheel; fingers keep their natural scroll.
  scroll: { lerp: 0.085, wheelMultiplier: 0.9 },
};
