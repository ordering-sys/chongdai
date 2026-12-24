import { animate } from "motion/react";
import { clamp } from "./film";
import { ART } from "./palette";

/** The frames of the moving light (ART.ripple): 14 of them, seven to a row. */
const FRAMES = 14, ACROSS = 7, WIDE = 480, HIGH = 643;
export const LAST = FRAMES - 1;

export type Light = {
  /** Shows the light at a place on the strand (0 at the clasp, `LAST` on the pendant), this bright. */
  at: (frame: number, strength: number) => void;
  /** Lets it run from one place to another by itself. */
  run: (from: number, to: number, seconds: number) => void;
  stop: () => void;
};

/**
 * One light travelling down the strand of pearls. The frames were lit in the 3D scene the
 * necklace comes from, with only that light on, so every pearl takes it where it really
 * would; two neighbouring frames are laid over each other for a place between them. Without
 * the picture (not loaded yet, or failed) nothing is drawn.
 */
export function strandLight(canvas: HTMLCanvasElement): Light {
  const pen = canvas.getContext("2d");
  const film = new Image();
  film.decoding = "async";
  film.src = ART.ripple;
  let running: ReturnType<typeof animate> | null = null, shown = false;

  const draw = (frame: number, strength: number) => {
    if (!pen) return;
    if (strength <= 0.01 || !film.complete || !film.naturalWidth) {
      if (shown) canvas.style.visibility = "";
      shown = false;
      return;
    }
    const place = clamp(frame, 0, LAST), first = Math.floor(place), part = place - first;
    pen.clearRect(0, 0, WIDE, HIGH);
    for (const [i, share] of [[first, 1 - part], [first + 1, part]]) {
      if (i > LAST || share < 0.01) continue;
      pen.globalAlpha = share * strength;
      pen.drawImage(film, (i % ACROSS) * WIDE, Math.floor(i / ACROSS) * HIGH, WIDE, HIGH, 0, 0, WIDE, HIGH);
    }
    if (!shown) canvas.style.visibility = "visible";
    shown = true;
  };
  const stop = () => {
    running?.stop();
    running = null;
    draw(0, 0);
  };
  return {
    at: (frame, strength) => { if (!running) draw(frame, strength); },
    run: (from, to, seconds) => {
      stop();
      running = animate(0, 1, {
        duration: seconds,
        ease: [0.35, 0.1, 0.45, 1],
        // It is there almost at once, and rests on the pendant before it goes.
        onUpdate: (t) => draw(from + (to - from) * t, Math.min(1, t * 9, (1 - t) * 5)),
        onComplete: () => { running = null; draw(0, 0); },
      });
    },
    stop,
  };
}
