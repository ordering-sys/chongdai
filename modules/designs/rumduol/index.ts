import type { DesignManifest } from "../types";
import { RumduolBar, RumduolMusicIcon } from "./Bar";
import { RumduolCoverCard, RumduolCoverContent, RumduolCoverFrame } from "./Cover";
import { RumduolCloseIcon, RumduolSheetDecor } from "./sheet";
import { rumduolThumb } from "./Thumb";

export const rumduol: DesignManifest = {
  id: "rumduol",
  nameEn: "Rumduol",
  eventTypes: ["engagement"],
  thumb: rumduolThumb,
  plainCover: { Frame: RumduolCoverFrame, Content: RumduolCoverContent },
  CoverCard: RumduolCoverCard,
  chrome: { tone: "light", Bar: RumduolBar, MusicIcon: RumduolMusicIcon, outline: "transparent", sheet: { Decor: RumduolSheetDecor, CloseIcon: RumduolCloseIcon, copyQr: true } },
};
