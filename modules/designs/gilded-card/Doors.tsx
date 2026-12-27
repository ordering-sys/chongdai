import type { DoorsSpec } from "../types";
import { GildedDoorPanel, GildedDoorsLight } from "./DoorsArt";
import { GildedDoorsContent } from "./cover";

/**
 * Gilded Card's doors: navy lacquer under a night sky with a fine gilt edge, and
 * across the two leaves the opening's own frame, the rumdul wreath round a gold
 * arch, half on each (./carving), with a gold ring pull each side of the seam,
 * the two tied together with a blush silk ribbon (./tie). The invitation hangs from
 * the bow as a gilded card (./cover). On the tap the bow pulls loose, then the
 * doors swing open on hinges (3D) after light opens along the seam, each half of
 * the wreath going with its door, and the couple's photo is found standing in
 * the same wreath behind them.
 */
export const gildedCardDoors: DoorsSpec = {
  hinged: true,
  // "The Silk Knot": the knot is untied by 0.9 s, the leaves swing until 1.9 s, the portrait settles by 2.4 s (./tie, ./DoorsArt, ./hero follow this).
  opening: { start: 0.9, end: 1.9, total: 2.4 },
  // Navy night doors, moonlight at the top, a blush glow at the foot.
  panelBg: () => "radial-gradient(ellipse 120% 40% at 50% 0%, rgba(246,223,164,0.22), transparent 70%), radial-gradient(ellipse 120% 35% at 50% 100%, rgba(233,183,188,0.3), transparent 70%), linear-gradient(180deg, #121A2E, #1F2A44 50%, #2A3350)",
  Panel: GildedDoorPanel,
  Overlay: GildedDoorsLight,
  Content: GildedDoorsContent,
  seal: ({ fg, accent }) => ({ background: fg, borderColor: accent, ink: accent }),
};
