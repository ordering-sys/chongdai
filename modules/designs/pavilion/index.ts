import type { DesignManifest } from "../types";
import { PvBottomNav } from "./BottomNav";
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
  // Its own bottom bar: a small menu (Home, Programme, Venue, Gift) with the RSVP button.
  chrome: { tone: "light", Bar: PvBottomNav, pinnedControls: true },
  // Slow motion: the page glides further and each wheel step moves less, like a camera on a slider.
  scroll: { lerp: 0.055, wheelMultiplier: 0.7 },
};
