import type { DesignManifest } from "../types";
import { ScarletPromiseBackdrop } from "./Backdrop";
import { ScarletPromiseBar, ScarletPromiseMusicIcon } from "./Bar";
import { ScarletPromiseCoverCard, ScarletPromiseNoFrame, ScarletPromisePlainCover } from "./cover";
import { scarletPromiseDoors } from "./Doors";
import { SpGiftQrFrame, SpSheetClose, SpSheetDecor } from "./sheet";
import { scarletPromiseThumb } from "./Thumb";

export const scarletPromise: DesignManifest = {
  id: "scarlet-promise",
  nameEn: "Scarlet Promise",
  eventTypes: ["wedding", "engagement"],
  thumb: scarletPromiseThumb,
  // The Red Silk Scroll: a tied cord lets go, the lower roller comes down and the silk unrolls over the couple in their round gate (scene.css).
  doors: scarletPromiseDoors,
  CoverCard: ScarletPromiseCoverCard,
  plainCover: { Frame: ScarletPromiseNoFrame, Content: ScarletPromisePlainCover },
  // Cinnabar bar, a lacquer medallion for the music, cream cards in a scarlet binding (Sheet.css), silk carried on round the page.
  chrome: {
    tone: "light",
    Bar: ScarletPromiseBar,
    MusicIcon: ScarletPromiseMusicIcon,
    Backdrop: ScarletPromiseBackdrop,
    outline: "#B58B4B",
    GiftQrFrame: SpGiftQrFrame,
    sheet: { Decor: SpSheetDecor, CloseIcon: SpSheetClose, copyQr: true },
  },
  // The app's own Lenis, a slow glide on the wheel; fingers keep their natural scroll.
  scroll: { lerp: 0.085, wheelMultiplier: 0.9 },
};
