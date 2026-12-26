import { clamp, ease, held, mix } from "./film";
import { arm } from "./trip";

/** How long the ring takes once the scene is clear, in screens of scroll: `--len` of `.nn-closing` in theme.css. */
const RING = 1.3;

/**
 * "One Circle on the Water". The reply's paper goes up and shows the pool from close over the
 * water (`at` counts from when the scene is clear). Two wakes come in from both sides under the
 * couple's names, go round each other and close into one ring; in it the pearl comes up, and
 * their mark on it. Backwards the ring opens and the wakes go out again. Reaching the closed
 * ring arms the pearl's return at the top (./trip.ts). Returns how to stop it.
 */
export function closeFilm(reel: HTMLElement, stage: HTMLElement) {
  const part = (name: string) => stage.querySelector<HTMLElement>(name)!;
  const far = part(".nn-far"), glow = part(".nn-ring-glow"), pearl = part(".nn-last-pearl"), mark = part(".nn-mark"), lily = part(".nn-last-lily"), words = part(".nn-thanks-words"), ways = part(".nn-last-ways");
  const wakes = [...stage.querySelectorAll<SVGPathElement>(".nn-wake")], rounds = [...stage.querySelectorAll<SVGPathElement>(".nn-round, .nn-round-low")];
  let high = 0;
  const stop = held(reel, stage, {
    measure: () => { high = stage.offsetHeight; },
    draw: (since) => {
      const at = since - 1, all = clamp((at + 1) / (RING + 1));
      far.style.transform = `translate3d(0, ${mix(-0.045, 0, ease(0, 1, all)) * high}px, 0) scale(${mix(1.12, 1, all).toFixed(4)})`;
      const come = ease(-0.75, 0.5, at), close = ease(0.42, 0.98, at), rise = ease(0.3, 0.9, at);
      wakes.forEach((w) => { w.style.strokeDashoffset = `${1 - come}`; w.style.opacity = `${mix(1, 0.3, ease(0.9, 1.24, at))}`; });
      rounds.forEach((r) => { r.style.strokeDashoffset = `${1 - close}`; r.style.opacity = close > 0 ? "1" : "0"; });
      glow.style.opacity = `${ease(0.5, 1.1, at)}`;
      pearl.style.opacity = `${clamp(rise * 2.4)}`;
      pearl.style.transform = `translate3d(0, ${(1 - rise) * high * 0.075}px, 0) scale(${mix(0.5, 1, rise).toFixed(4)})`;
      mark.style.opacity = `${ease(0.78, 1.08, at)}`;
      const read = ease(-0.55, 0.05, at);
      words.style.opacity = `${read}`;
      words.style.transform = `translate3d(0, ${(1 - read) * 30}px, 0)`;
      ways.style.opacity = `${ease(0.1, 0.6, at)}`;
      lily.style.transform = `translate3d(${mix(-34, 0, ease(-0.6, 0.7, at)).toFixed(1)}px, 0, 0) rotate(${mix(-7, 0, ease(-0.6, 1.1, at)).toFixed(2)}deg)`;
      if (close > 0.96) arm(stage);
    },
  });
  return () => { stop(); for (const el of [far, glow, pearl, mark, lily, words, ways, ...wakes, ...rounds]) el.removeAttribute("style"); };
}
