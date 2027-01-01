import type { DesignManifest } from "../types";
import { LoveExpressBackdrop } from "./Backdrop";
import { LoveExpressBar } from "./Bar";
import { LoveExpressCoverCard } from "./Cover";
import { loveExpressDoors } from "./Doors";
import { MusicIcon } from "./icons";
import { LoveExpressCloseIcon, LoveExpressSheetDecor, LoveExpressThanks } from "./sheet";
import { loveExpressThumb } from "./Thumb";

export const loveExpress: DesignManifest = {
  id: "love-express",
  nameEn: "Love Express",
  eventTypes: ["wedding"],
  thumb: loveExpressThumb,
  // Punched: the conductor punches the couple's ticket and two carriage doors slide apart (Doors.tsx).
  doors: loveExpressDoors,
  CoverCard: LoveExpressCoverCard,
  chrome: {
    tone: "light",
    Bar: LoveExpressBar,
    MusicIcon,
    Backdrop: LoveExpressBackdrop,
    outline: "#2C130F",
    sheet: { Decor: LoveExpressSheetDecor, CloseIcon: LoveExpressCloseIcon, Thanks: LoveExpressThanks, copyQr: true },
  },
  // `scroll` is left to the app: its own Lenis on the wheel, the natural scroll of a finger.
};
