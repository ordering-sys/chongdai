import type { DesignManifest } from "../types";
import { KhmerHeritageBackdrop } from "./Backdrop";
import { KhmerHeritageBar, KhmerHeritageMusicIcon } from "./Bar";
import { KhmerHeritageCoverCard } from "./cover";
import { khmerHeritageDoors } from "./Doors";
import { KhGiftQrFrame, KhSheetClose, KhSheetDecor } from "./sheet";
import { khmerHeritageThumb } from "./Thumb";

export const khmerHeritage: DesignManifest = {
  id: "khmer-heritage",
  nameEn: "Khmer Heritage",
  eventTypes: ["wedding", "engagement"],
  thumb: khmerHeritageThumb,
  // The Royal Khmer Gates: carved teak doors swing open after the gold seal is tapped.
  doors: khmerHeritageDoors,
  CoverCard: KhmerHeritageCoverCard,
  // Parchment and teak chrome: the crested bar, the gold music medallion, silk-cream sheets (Sheet.css) and a carved teak QR frame.
  chrome: {
    tone: "light",
    Bar: KhmerHeritageBar,
    MusicIcon: KhmerHeritageMusicIcon,
    Backdrop: KhmerHeritageBackdrop,
    outline: "#B49351",
    GiftQrFrame: KhGiftQrFrame,
    sheet: { Decor: KhSheetDecor, CloseIcon: KhSheetClose },
  },
  // Unhurried, like a heavy door settling.
  scroll: { lerp: 0.072 },
};
