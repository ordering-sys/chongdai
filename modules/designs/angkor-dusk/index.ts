import { DuskGiftFrame } from "./GiftFrame";
import { DuskBottomNav } from "./BottomNav";
import type { DesignManifest } from "../types";
import { angkorDuskDoors } from "./Doors";
import { SongIcon } from "./icons";
import { angkorDuskThumb } from "./Thumb";

export const angkorDusk: DesignManifest = {
  id: "angkor-dusk",
  nameEn: "Angkor Dusk",
  eventTypes: ["wedding"],
  thumb: angkorDuskThumb,
  doors: angkorDuskDoors,
  // The RSVP and gift sheets in the page's plum dusk instead of the shared navy.
  chrome: {
    tone: "navy",
    Bar: DuskBottomNav,
    GiftQrFrame: DuskGiftFrame,
    MusicIcon: SongIcon,
    outline: "transparent",
    palette: { bg: "#24172F", panel: "#3B2A4A", line: "#826689", muted: "#C9B8CF", faint: "#c2acc8", choice: "#57304c" },
  },
};
