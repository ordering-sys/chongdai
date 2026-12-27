import { clamp, ease, held, mix } from "./film";
import { spend } from "./trip";

/** How long the light takes round the rim, and when the letter lies over everything (in screens of scroll; the letter's place is in scene.css). */
const ROUND = 0.62, COVERED = 1.3;
/** "The Second Glint", once at the top after a whole trip. */
const GLINT = 650;

/**
 * From the portrait to the letter. The moon's reflection leaves the crown, runs along the gold
 * rim down to the foot of the frame, and goes on along the letter's upper rule, while the
 * lilies part to both sides and the frame sinks back into the hall. At 0 everything stands just
 * where the opening left it. Returns how to stop it.
 */
export function heroFilm(reel: HTMLElement, stage: HTMLElement) {
  const part = (name: string) => stage.querySelector<HTMLElement>(name)!;
  const frame = part(".sn-frame"), light = part(".sn-rim-light > i"), words = [...stage.querySelectorAll<HTMLElement>(".sn-first-words")], lilies = [...stage.querySelectorAll<HTMLElement>(".sn-corner")], scene = part(".sn-first-in"), jewel = part(".sn-crown-jewel");
  const rule = reel.parentElement?.querySelector<HTMLElement>(".sn-letter-rule > i");
  let w = 1, h = 1, wide = 1, glint: Animation | undefined;

  const stop = held(reel, stage, {
    measure: () => { w = frame.offsetWidth; h = frame.offsetHeight; wide = stage.offsetWidth; },
    draw: (at) => {
      // Half of the rim: from the crown to the right, down, and back to the middle of the foot.
      const all = w + h, go = ease(0, ROUND, at) * all;
      const x = go < w / 2 ? w / 2 + go : go < w / 2 + h ? w : w - (go - w / 2 - h), y = go < w / 2 ? 0 : go < w / 2 + h ? go - w / 2 : h;
      light.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      light.style.opacity = `${Math.min(1, ease(0, 0.06, at), 1 - ease(ROUND * 0.92, ROUND, at))}`;
      if (rule) { const run = ease(ROUND * 0.8, 1.12, at); rule.style.transform = `scaleX(${run.toFixed(4)})`; rule.style.opacity = `${ease(ROUND * 0.8, ROUND, at) * (1 - ease(1.15, 1.6, at) * 0.75)}`; }
      const back = ease(0.42, COVERED, at);
      scene.style.transform = `translate3d(0, ${(back * -26).toFixed(1)}px, 0) scale(${mix(1, 0.9, back).toFixed(4)})`;
      scene.style.opacity = `${1 - ease(0.7, COVERED, at)}`;
      scene.style.visibility = at > COVERED ? "hidden" : "";
      words.forEach((el) => { el.style.opacity = `${1 - ease(0.3, 0.85, at)}`; });
      lilies.forEach((lily, i) => {
        const side = i % 2 ? 1 : -1, away = ease(0, 1.05, at) * 0.92 + clamp(at) * 0.08;
        lily.style.transform = `translate3d(${(side * away * wide * 0.3).toFixed(1)}px, ${(away * 90).toFixed(1)}px, 0) rotate(${(side * away * 14).toFixed(2)}deg) scale(${mix(1, 1.35, away).toFixed(4)})`;
      });
      if (at < 0.01 && spend(stage)) glint = jewel.querySelector(".sn-spark")!.animate([{ opacity: 0, transform: "translate(-50%, -50%) scale(0.2) rotate(0deg)" }, { opacity: 1, transform: "translate(-50%, -50%) scale(1) rotate(24deg)", offset: 0.42 }, { opacity: 0, transform: "translate(-50%, -50%) scale(0.5) rotate(46deg)" }], { duration: GLINT, easing: "ease-in-out" });
    },
  });
  return () => { stop(); glint?.cancel(); for (const el of [light, scene, rule, ...words, ...lilies]) el?.removeAttribute("style"); };
}
