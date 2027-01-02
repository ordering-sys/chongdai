import type { DesignManifest } from "../types";
import { DecoSoireeBackdrop } from "./Backdrop";
import { DecoSoireeBar } from "./Bar";
import { DecoSoireeCoverCard } from "./Cover";
import { decoSoireeDoors } from "./Doors";
import { MusicIcon } from "./icons";
import { DecoSoireeCloseIcon, DecoSoireeSheetDecor, DecoSoireeThanks } from "./sheet";
import { decoSoireeThumb } from "./Thumb";

export const decoSoiree: DesignManifest = {
  id: "deco-soiree",
  nameEn: "Deco Soirée",
  eventTypes: ["wedding", "engagement"],
  thumb: decoSoireeThumb,
  // The lift at the edge of the ballroom: a call button, a fan of lamps, two golden leaves (Doors.tsx).
  doors: decoSoireeDoors,
  CoverCard: DecoSoireeCoverCard,
  chrome: {
    tone: "light",
    Bar: DecoSoireeBar,
    MusicIcon,
    Backdrop: DecoSoireeBackdrop,
    outline: "#6E5630",
    sheet: { Decor: DecoSoireeSheetDecor, CloseIcon: DecoSoireeCloseIcon, Thanks: DecoSoireeThanks, copyQr: true },
  },
  // `scroll` is left to the app: its own Lenis on the wheel, the natural scroll of a finger.
};
