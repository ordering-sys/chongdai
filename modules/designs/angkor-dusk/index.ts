import type { DesignManifest } from "../types";
import { angkorDuskDoors } from "./Doors";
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
    palette: { bg: "#24172F", panel: "#3B2A4A", line: "#5A4268", muted: "#C9B8CF", faint: "#8E7A96", choice: "#4A3460" },
  },
};
