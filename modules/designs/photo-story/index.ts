import type { DesignManifest } from "../types";
import { photoStoryThumb } from "./Thumb";

export const photoStory: DesignManifest = {
  id: "photo-story",
  nameEn: "Photo Story",
  eventTypes: ["engagement"],
  thumb: photoStoryThumb,
};
