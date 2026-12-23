import type { DesignManifest } from "../types";
import { ParisianLettersBackdrop } from "./Backdrop";
import { ParisianLettersBar, ParisianLettersMusicIcon } from "./Bar";
import { ParisianLettersCoverCard, ParisianLettersNoFrame, ParisianLettersPlainCover } from "./cover";
import { parisianLettersDoors } from "./Doors";
import { PlGiftQrFrame, PlSheetClose, PlSheetDecor } from "./sheet";
import { parisianLettersThumb } from "./Thumb";

export const parisianLetters: DesignManifest = {
  id: "parisian-letters",
  nameEn: "Parisian Letters",
  eventTypes: ["wedding", "engagement"],
  thumb: parisianLettersThumb,
  // The Letter Arrives: clear doors over a sealed envelope that is part of the page (opening.css).
  doors: parisianLettersDoors,
  CoverCard: ParisianLettersCoverCard,
  plainCover: { Frame: ParisianLettersNoFrame, Content: ParisianLettersPlainCover },
  // A writing case: the leather bar, the enamel music button, reply-card sheets (Sheet.css), the desk around the column.
  chrome: {
    tone: "light",
    Bar: ParisianLettersBar,
    MusicIcon: ParisianLettersMusicIcon,
    Backdrop: ParisianLettersBackdrop,
    outline: "#D6C09A",
    GiftQrFrame: PlGiftQrFrame,
    sheet: { Decor: PlSheetDecor, CloseIcon: PlSheetClose },
  },
  scroll: { lerp: 0.08 },
};
