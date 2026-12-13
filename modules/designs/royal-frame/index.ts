import type { DesignManifest } from "../types";
import { royalFrameDoors } from "./Doors";
import { royalFrameThumb } from "./Thumb";

export const royalFrame: DesignManifest = {
  id: "royal-frame",
  nameEn: "Royal Frame",
  eventTypes: ["wedding"],
  thumb: royalFrameThumb,
  doors: royalFrameDoors,
};
