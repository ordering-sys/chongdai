import type { DesignManifest } from "../types";
import { JadeBar } from "./Bar";
import { JadeCoverCard } from "./Cover";
import { photoStoryDoors } from "./Doors";
import { JadeCloseIcon, JadeSheetDecor } from "./sheet";
import { photoStoryThumb } from "./Thumb";

export const photoStory: DesignManifest = {
  id: "photo-story",
  nameEn: "Photo Story",
  eventTypes: ["engagement"],
  thumb: photoStoryThumb,
  doors: photoStoryDoors,
  CoverCard: JadeCoverCard,
  // A longer, softer glide than the app's own.
  scroll: { lerp: 0.07, wheelMultiplier: 0.85 },
  chrome: { tone: "light", Bar: JadeBar, sheet: { Decor: JadeSheetDecor, CloseIcon: JadeCloseIcon, copyQr: true } },
};
