import type { DesignManifest } from "../types";
import { EmeraldDynastyBackdrop } from "./Backdrop";
import { EmeraldDynastyBar, EmeraldDynastyMusicIcon } from "./Bar";
import { EmeraldDynastyCoverCard, EmeraldDynastyNoFrame, EmeraldDynastyPlainCover } from "./cover";
import { emeraldDynastyDoors } from "./Doors";
import { EdGiftQrFrame, EdSheetClose, EdSheetDecor } from "./sheet";
import { emeraldDynastyThumb } from "./Thumb";

export const emeraldDynasty: DesignManifest = {
  id: "emerald-dynasty",
  nameEn: "Emerald Dynasty",
  eventTypes: ["wedding", "engagement"],
  thumb: emeraldDynastyThumb,
  // The Jade Seal: two halves of one jade slab part under the seal, which goes down to its place in the page (scene.css).
  doors: emeraldDynastyDoors,
  CoverCard: EmeraldDynastyCoverCard,
  plainCover: { Frame: EmeraldDynastyNoFrame, Content: EmeraldDynastyPlainCover },
  // Emerald bar, a jade medallion for the music, silk paper sheets with a gold inlay (Sheet.css), jade carried on round the page.
  chrome: {
    tone: "light",
    Bar: EmeraldDynastyBar,
    MusicIcon: EmeraldDynastyMusicIcon,
    Backdrop: EmeraldDynastyBackdrop,
    outline: "#BB975D",
    GiftQrFrame: EdGiftQrFrame,
    sheet: { Decor: EdSheetDecor, CloseIcon: EdSheetClose, copyQr: true },
  },
  // The app's own Lenis, a slow glide on the wheel; fingers keep their natural scroll.
  scroll: { lerp: 0.085, wheelMultiplier: 0.9 },
};
