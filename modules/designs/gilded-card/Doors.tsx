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
  // A slow, heavy swing: a pause on the latch while light opens at the seam, then the doors drift open over three seconds.
  opening: { start: 0.6, end: 3.6, total: 3.9 },
  // Navy night doors, moonlight at the top, a blush glow at the foot.
  panelBg: () => "radial-gradient(ellipse 120% 40% at 50% 0%, rgba(246,223,164,0.22), transparent 70%), radial-gradient(ellipse 120% 35% at 50% 100%, rgba(233,183,188,0.3), transparent 70%), linear-gradient(180deg, #121A2E, #1F2A44 50%, #2A3350)",
  Panel: GildedDoorPanel,
  Overlay: GildedDoorsLight,
  Content: GildedDoorsContent,
  seal: ({ fg, accent }) => ({ background: fg, borderColor: accent, ink: accent }),
};
