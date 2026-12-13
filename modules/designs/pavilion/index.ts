import type { DesignManifest } from "../types";
import { PavilionCoverCard } from "./Cover";
import { pavilionThumb } from "./Thumb";

export const pavilion: DesignManifest = {
  id: "pavilion",
  nameEn: "Blush Pavilion",
  eventTypes: ["wedding"],
  thumb: pavilionThumb,
  CoverCard: PavilionCoverCard,
};
