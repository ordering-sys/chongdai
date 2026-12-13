import type { DesignManifest } from "../types";
import { PavilionCoverCard } from "./Cover";
import { pavilionDoors } from "./Doors";
import { pavilionThumb } from "./Thumb";

export const pavilion: DesignManifest = {
  id: "pavilion",
  nameEn: "Blush Pavilion",
  eventTypes: ["wedding"],
  thumb: pavilionThumb,
  doors: pavilionDoors,
  CoverCard: PavilionCoverCard,
};
