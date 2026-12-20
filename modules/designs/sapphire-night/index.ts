import type { DesignManifest } from "../types";
import { SnGiftQrFrame } from "./ornaments";
import { SnBottomNav } from "./BottomNav";
import { sapphireNightDoors } from "./Doors";
import { sapphireNightThumb } from "./Thumb";

export const sapphireNight: DesignManifest = {
  id: "sapphire-night",
  nameEn: "Sapphire Night",
  eventTypes: ["engagement", "wedding"],
  thumb: sapphireNightThumb,
  doors: sapphireNightDoors,
  chrome: { tone: "navy", Bar: SnBottomNav, GiftQrFrame: SnGiftQrFrame },
};
