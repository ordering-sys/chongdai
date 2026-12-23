import type { DoorsSpec } from "../types";
import { SealCue } from "./Cue";

/**
 * Parisian Letters has no doors to see: they are clear, and hold only the call to
 * tap. The sealed envelope lies in the page's own first chapter (./Hero), so the
 * postcard that slides out of it is the real portrait, not a copy that is swapped.
 */
export const parisianLettersDoors: DoorsSpec = {
  // Everything that moves is in opening.css; the doors stay until it has finished.
  opening: { start: 0, end: 3.2, total: 3.3 },
  panelBg: () => "transparent",
  Panel: () => null,
  Content: SealCue,
};
