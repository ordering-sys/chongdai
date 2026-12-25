import { drift } from "./drift";
import { clamp, ease, held } from "./film";

/** How long the evening takes to come once the scene is clear, in screens of scroll: `--len` of `.ed-closing` in theme.css. */
const DUSK = 1.3;
/** How far the camera starts in front of its last place, and how far the courtyard is, in distances to the ledge. */
const WAY = 0.15, COURT = 3.4;

/**
 * The last scene's film: the first one's courtyard again. The reply's sheet goes up and shows
 * it (it was there all the time, one screen long: `at` counts from when it is clear). The
 * camera draws back to where it stood at the start, the day goes and the lamps come on in the
 * gallery. One petal comes down beside the seal; the names and the thanks appear in the sky
 * once it is dark enough to read them; then the last reflection leaves the seal's gold edge.
 * Backwards the brighter stone returns. Returns how to stop it.
 */
export function duskFilm(reel: HTMLElement, stage: HTMLElement) {
  const part = (name: string) => stage.querySelector<HTMLElement>(name)!;
  const day = part(".ed-day"), night = part(".ed-night"), amber = part(".ed-amber"), dim = part(".ed-dim"), light = part(".ed-seal-light"), petal = part(".ed-last-petal"), falling = part(".ed-last-fall"), words = part(".ed-thanks-words"), seal = part(".ed-resting");
  // The ledge, and what lies on it in front of the evening's shade.
  const near = [...stage.querySelectorAll<HTMLElement>(".ed-near")];
  const petals = drift(stage);
  const stop = held(reel, stage, {
    measure: () => {
      const middle = seal.offsetTop + seal.offsetHeight / 2;
      for (const n of near) n.style.transformOrigin = `50% ${middle}px`;
      day.style.transformOrigin = night.style.transformOrigin = `50% ${middle - day.offsetTop}px`;
      petals.measure();
    },
    draw: (since) => {
      const at = since - 1, back = WAY * (1 - Math.sin(clamp((at + 1) / (DUSK + 1)) * Math.PI * 0.5));
      for (const n of near) n.style.transform = `scale(${(1 / (1 - back)).toFixed(4)})`;
      day.style.transform = night.style.transform = `scale(${(COURT / (COURT - back)).toFixed(4)})`;
      const gone = ease(-0.35, DUSK * 0.66, at);
      night.style.opacity = dim.style.opacity = `${gone}`;
      amber.style.opacity = `${ease(-0.8, -0.1, at) * (1 - ease(0.2, 0.8, at))}`;
      light.style.opacity = `${ease(0.5, 0.8, at) * (1 - ease(1, DUSK, at) * 0.85)}`;
      light.style.transform = `rotate(${(-60 + clamp(at / DUSK) * 84).toFixed(2)}deg)`;
      // The petal in the air has no shadow; the one that lies there does, and takes its place as it lands.
      const fall = ease(-0.4, 0.62, at), lies = ease(0.52, 0.6, at);
      falling.style.opacity = `${ease(-0.4, -0.2, at) * (1 - lies)}`;
      falling.style.transform = `translate3d(${(1 - fall) * 74 + Math.sin(fall * 6.3) * 14}px, ${(fall - 1) * 300}px, 0) rotate(${(1 - fall) * -130}deg)`;
      petal.style.opacity = `${lies}`;
      petals.draw(at + 0.3);
      const read = ease(0.3, 0.85, at);
      words.style.opacity = `${read}`;
      words.style.transform = `translate3d(0, ${(1 - read) * 30}px, 0)`;
    },
  });
  return () => { stop(); for (const el of [day, night, ...near, amber, dim, light, petal, falling, words, ...petals.petals]) el.removeAttribute("style"); };
}
