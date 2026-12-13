import type { DesignManifest } from "../types";
import { SapphireCrests } from "./art";
import { sapphireNightThumb } from "./Thumb";

export const sapphireNight: DesignManifest = {
  id: "sapphire-night",
  nameEn: "Sapphire Night",
  eventTypes: ["engagement", "wedding"],
  thumb: sapphireNightThumb,
  chrome: { tone: "navy", GiftQrFrame: SapphireCrests },
};
