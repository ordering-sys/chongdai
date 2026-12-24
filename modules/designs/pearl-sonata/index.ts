import type { DesignManifest } from "../types";
import { PearlSonataBackdrop } from "./Backdrop";
import { PearlSonataBar, PearlSonataMusicIcon } from "./Bar";
import { PearlSonataCoverCard, PearlSonataNoFrame, PearlSonataPlainCover } from "./cover";
import { pearlSonataDoors } from "./Doors";
import { PsGiftQrFrame, PsSheetClose, PsSheetDecor } from "./sheet";
import { pearlSonataThumb } from "./Thumb";

export const pearlSonata: DesignManifest = {
  id: "pearl-sonata",
  nameEn: "Pearl Sonata",
  eventTypes: ["wedding", "engagement"],
  thumb: pearlSonataThumb,
  // The Jewellery Box: the words over the page's own case, whose lid tips back (case.css).
  doors: pearlSonataDoors,
  CoverCard: PearlSonataCoverCard,
  plainCover: { Frame: PearlSonataNoFrame, Content: PearlSonataPlainCover },
  // Mulberry bar, a nacre music button edged with pearls, ivory sheets bound in blush satin (Sheet.css), the dressing table carried on round the column.
  chrome: {
    tone: "light",
    Bar: PearlSonataBar,
    MusicIcon: PearlSonataMusicIcon,
    Backdrop: PearlSonataBackdrop,
    outline: "#D9CBBE",
    GiftQrFrame: PsGiftQrFrame,
    sheet: { Decor: PsSheetDecor, CloseIcon: PsSheetClose, copyQr: true },
  },
  // The app's own Lenis, a slow glide on the wheel; fingers keep their natural scroll.
  scroll: { lerp: 0.085, wheelMultiplier: 0.9 },
};
