import type { DesignManifest } from "../types";
import { CrystalPalaceBackdrop } from "./Backdrop";
import { CrystalPalaceBar, CrystalPalaceMusicIcon } from "./Bar";
import { CrystalPalaceCoverCard, CrystalPalaceNoFrame, CrystalPalacePlainCover } from "./cover";
import { crystalPalaceDoors } from "./Doors";
import { CpGiftQrFrame, CpSheetClose, CpSheetDecor } from "./sheet";
import { crystalPalaceThumb } from "./Thumb";

export const crystalPalace: DesignManifest = {
  id: "crystal-palace",
  nameEn: "Crystal Palace",
  eventTypes: ["wedding", "engagement"],
  thumb: crystalPalaceThumb,
  // The First Light: clear doors over a hall that is part of the page (opening.css).
  doors: crystalPalaceDoors,
  CoverCard: CrystalPalaceCoverCard,
  plainCover: { Frame: CrystalPalaceNoFrame, Content: CrystalPalacePlainCover },
  // Slate tab bar with a cut stone over the part in view, midnight controls with silver rims, place-card sheets (Sheet.css), the hall round the column.
  chrome: {
    tone: "light",
    Bar: CrystalPalaceBar,
    MusicIcon: CrystalPalaceMusicIcon,
    Backdrop: CrystalPalaceBackdrop,
    outline: "#334B64",
    GiftQrFrame: CpGiftQrFrame,
    sheet: { Decor: CpSheetDecor, CloseIcon: CpSheetClose, copyQr: true },
  },
  // The browser's own scrolling: nothing in this page is pinned or driven by the wheel.
  scroll: { native: true },
};
