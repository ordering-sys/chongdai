import type { DesignManifest } from "../types";
import { MoonlitGardenBackdrop } from "./Backdrop";
import { MoonlitGardenBar, MoonlitGardenMusicIcon } from "./Bar";
import { MoonlitGardenCoverCard, MoonlitGardenNoFrame, MoonlitGardenPlainCover } from "./cover";
import { moonlitGardenDoors } from "./Doors";
import { MgGiftQrFrame, MgSheetClose, MgSheetDecor } from "./sheet";
import { moonlitGardenThumb } from "./Thumb";

export const moonlitGarden: DesignManifest = {
  id: "moonlit-garden",
  nameEn: "Moonlit Garden",
  eventTypes: ["wedding", "engagement"],
  thumb: moonlitGardenThumb,
  // Fireflies: clear doors over a pond that is part of the page (opening.css).
  doors: moonlitGardenDoors,
  CoverCard: MoonlitGardenCoverCard,
  plainCover: { Frame: MoonlitGardenNoFrame, Content: MoonlitGardenPlainCover },
  // Midnight tab bar with a firefly over the part in view, controls with silver edges, pearl sheets under a hanging raceme (Sheet.css), the garden round the column.
  chrome: {
    tone: "light",
    Bar: MoonlitGardenBar,
    MusicIcon: MoonlitGardenMusicIcon,
    Backdrop: MoonlitGardenBackdrop,
    outline: "#3A3558",
    GiftQrFrame: MgGiftQrFrame,
    sheet: { Decor: MgSheetDecor, CloseIcon: MgSheetClose, copyQr: true },
  },
  scroll: { lerp: 0.08 },
};
