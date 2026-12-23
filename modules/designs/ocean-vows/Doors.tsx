import type { DoorsSpec } from "../types";
import { SilkPanel, TideContent } from "./SilkTide";

/**
 * Ocean Vows' doors are the Silk Tide (./SilkTide): two drapes of white silk in
 * place of door leaves, the shore behind them, and a mother-of-pearl seal on a
 * silk ribbon. The drapes slide out to the sides (the shared doors' slide) while
 * billowing; the cover then dissolves into the page's first chapter.
 */
export const oceanVowsDoors: DoorsSpec = {
  // The ribbon slips and the seal lifts first (0–0.7 s); the silk draws open by 2 s; the shore dissolves by 3.1 s.
  opening: { start: 0.7, end: 2.0, total: 3.1 },
  // The silk is see-through: the panels themselves have no colour, the shore is drawn behind them.
  panelBg: () => "transparent",
  Panel: SilkPanel,
  Content: TideContent,
};
