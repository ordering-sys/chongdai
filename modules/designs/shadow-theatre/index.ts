import type { DesignManifest } from "../types";
import { ShadowTheatreBackdrop } from "./Backdrop";
import { ShadowTheatreBar } from "./Bar";
import { ShadowTheatreCoverCard } from "./Cover";
import { shadowTheatreDoors } from "./Doors";
import { MusicIcon } from "./icons";
import { ShadowTheatreCloseIcon, ShadowTheatreSheetDecor, ShadowTheatreThanks } from "./sheet";
import { shadowTheatreThumb } from "./Thumb";

export const shadowTheatre: DesignManifest = {
  id: "shadow-theatre",
  nameEn: "Shadow Theatre",
  eventTypes: ["wedding", "engagement"],
  thumb: shadowTheatreThumb,
  // The First Flame: two pierced doors that open on the page's own lit screen (Doors.tsx).
  doors: shadowTheatreDoors,
  CoverCard: ShadowTheatreCoverCard,
  chrome: {
    tone: "light",
    Bar: ShadowTheatreBar,
    MusicIcon,
    Backdrop: ShadowTheatreBackdrop,
    outline: "#5A3A22",
    sheet: { Decor: ShadowTheatreSheetDecor, CloseIcon: ShadowTheatreCloseIcon, Thanks: ShadowTheatreThanks, copyQr: true },
  },
  // `scroll` is left to the app: its own Lenis on the wheel, the natural scroll of a finger.
};
