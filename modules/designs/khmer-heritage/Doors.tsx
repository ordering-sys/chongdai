import type { DoorsSpec } from "../types";
import { GateContent, GateLeaf, GateLight } from "./Gates";
import { KH } from "./palette";

/**
 * Khmer Heritage's doors are the Royal Khmer Gates (./Gates): two carved teak
 * leaves with real kbach panels, hung on hinges (the shared doors' 3D swing),
 * under a teak transom bearing the couple's names, held by an emerald silk sash
 * and the couple's gold seal. The courtyard beyond is the page's first chapter.
 */
export const khmerHeritageDoors: DoorsSpec = {
  hinged: true,
  // The seal gives and lifts and the sash slips (0–0.8 s), the leaves swing by 2.6 s, the courtyard is revealed by 3.4 s.
  opening: { start: 0.8, end: 2.6, total: 3.4 },
  // The teak is drawn by each leaf (book-matched); this is only what shows before its image loads.
  panelBg: () => KH.rosewood,
  Panel: GateLeaf,
  Overlay: GateLight,
  Content: GateContent,
};
