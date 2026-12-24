import type { DoorsSpec } from "../types";
import { WaitingWindow } from "./Cue";

/**
 * "The French Windows". The casements that swing are the page's own (Hero.tsx, scene.css),
 * so the shared doors are left clear and only carry the words. `total` is the end of the
 * time line in scene.css: change both together.
 */
export const lavenderChateauDoors: DoorsSpec = {
  opening: { start: 0.35, end: 1.35, total: 2.62 },
  panelBg: () => "transparent",
  Panel: () => null,
  Content: WaitingWindow,
};
