import type { DesignManifest } from "../types";
import { OrchidMistBackdrop } from "./Backdrop";
import { OrchidMistBar, OrchidMistMusicIcon } from "./Bar";
import { OrchidMistCoverCard } from "./cover";
import { orchidMistDoors } from "./Doors";
import { OmGiftQrFrame, OmSheetClose, OmSheetDecor } from "./sheet";
import { orchidMistThumb } from "./Thumb";

export const orchidMist: DesignManifest = {
  id: "orchid-mist",
  nameEn: "Orchid Mist",
  eventTypes: ["wedding", "engagement"],
  thumb: orchidMistThumb,
  // The Secret Garden: open iron gates that swing after the wax seal is tapped.
  doors: orchidMistDoors,
  CoverCard: OrchidMistCoverCard,
  // Vellum chrome: the floating bar, the pressed-orchid music button, guest-book sheets (Sheet.css).
  chrome: {
    tone: "light",
    Bar: OrchidMistBar,
    MusicIcon: OrchidMistMusicIcon,
    Backdrop: OrchidMistBackdrop,
    outline: "#D7E3D9",
    GiftQrFrame: OmGiftQrFrame,
    sheet: { Decor: OmSheetDecor, CloseIcon: OmSheetClose },
  },
  // A slow walk.
  scroll: { lerp: 0.075 },
};
