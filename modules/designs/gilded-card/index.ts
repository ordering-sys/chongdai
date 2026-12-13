import type { DesignManifest } from "../types";
import { gildedCardDoors } from "./Doors";
import { gildedCardThumb } from "./Thumb";

export const gildedCard: DesignManifest = {
  id: "gilded-card",
  nameEn: "Gilded Card",
  eventTypes: ["wedding"],
  thumb: gildedCardThumb,
  doors: gildedCardDoors,
};
