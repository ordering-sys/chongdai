import type { DesignManifest } from "../types";
import { gildedCardDoors } from "./Doors";
import { gildedCardThumb } from "./Thumb";
import { GildedBar } from "./Bar";
import { GcMusicIcon } from "./icons";
import { GildedCoverFrame } from "./PlainCoverArt";
import { GildedCoverCard } from "./cover";
import { GcCloseIcon, GcGiftQrFrame, GcSheetDecor } from "./sheet";
import { GildedBackdrop } from "./night";

export const gildedCard: DesignManifest = {
  id: "gilded-card",
  nameEn: "Gilded Card",
  eventTypes: ["wedding"],
  thumb: gildedCardThumb,
  doors: gildedCardDoors,
  // Basic's still cover: the carved doors, closed, their ring pulls tied with silk and the gilded card hanging from the bow (no motion).
  plainCover: { Frame: GildedCoverFrame, Content: GildedCoverCard },
  // The card's own tab bar and controls, and the RSVP and gift sheets as ivory cards (Sheet.css), in the template's inks.
  chrome: {
    tone: "navy",
    palette: { bg: "#1F2A44", panel: "#2A3757" },
    Bar: GildedBar,
    MusicIcon: GcMusicIcon,
    Backdrop: GildedBackdrop,
    outline: "#B08D3C",
    GiftQrFrame: GcGiftQrFrame,
    sheet: { Decor: GcSheetDecor, CloseIcon: GcCloseIcon },
  },
};
