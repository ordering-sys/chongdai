import type { DesignManifest } from "../types";
import { ButterflyWaltzBackdrop } from "./Backdrop";
import { ButterflyWaltzBar } from "./Bar";
import { ButterflyWaltzCoverCard } from "./Cover";
import { butterflyWaltzDoors } from "./Doors";
import { MusicIcon } from "./icons";
import { ButterflyWaltzCloseIcon, ButterflyWaltzSheetDecor, ButterflyWaltzThanks } from "./sheet";
import { butterflyWaltzThumb } from "./Thumb";

export const butterflyWaltz: DesignManifest = {
  id: "butterfly-waltz",
  nameEn: "Butterfly Waltz",
  eventTypes: ["wedding", "engagement"],
  thumb: butterflyWaltzThumb,
  // Lift Off: two painted paper doors that open on the page's own living meadow (Doors.tsx).
  doors: butterflyWaltzDoors,
  CoverCard: ButterflyWaltzCoverCard,
  chrome: {
    tone: "light",
    Bar: ButterflyWaltzBar,
    MusicIcon,
    Backdrop: ButterflyWaltzBackdrop,
    outline: "#C7E8DF",
    sheet: { Decor: ButterflyWaltzSheetDecor, CloseIcon: ButterflyWaltzCloseIcon, Thanks: ButterflyWaltzThanks, copyQr: true },
  },
  // `scroll` is left to the app: its own Lenis on the wheel, the natural scroll of a finger.
};
