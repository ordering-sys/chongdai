import type { DesignManifest } from "../types";
import { oceanVowsDoors } from "./Doors";
import { oceanVowsThumb } from "./Thumb";
import { OceanBar } from "./Bar";
import { OceanCoverCard } from "./cover";
import { OvMusicIcon } from "./icons";
import { OceanBackdrop } from "./Backdrop";
import { OvGiftQrFrame, OvSheetClose, OvSheetDecor } from "./sheet";

export const oceanVows: DesignManifest = {
  id: "ocean-vows",
  nameEn: "Ocean Vows",
  eventTypes: ["wedding", "engagement"],
  thumb: oceanVowsThumb,
  // The Silk Tide: silk drapes part over the shore after the pearl seal is tapped.
  doors: oceanVowsDoors,
  CoverCard: OceanCoverCard,
  // Pearl paper chrome: the tab bar, the nacre music medallion, pearl sheets (Sheet.css) and a mother-of-pearl QR frame.
  chrome: {
    tone: "light",
    Bar: OceanBar,
    MusicIcon: OvMusicIcon,
    Backdrop: OceanBackdrop,
    outline: "#B8A078",
    GiftQrFrame: OvGiftQrFrame,
    sheet: { Decor: OvSheetDecor, CloseIcon: OvSheetClose },
  },
  // A long, calm glide, like water: shorter steps of the wheel, and a softer end to each.
  scroll: { lerp: 0.06, wheelMultiplier: 0.8 },
};
