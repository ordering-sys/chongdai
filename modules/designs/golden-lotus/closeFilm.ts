import { clamp, ease, held, mix } from "./film";
import { arm } from "./trip";

/** When the bead has come to the tip (in screens of scroll, from where the scene stands still). `--len` of `.gl-closing` in scene.css is a little more: the picture is held. */
const DOWN = 0.72;
/** The leaf's longest vein from its heart to its edge, in shares of the picture (measured on leaf.webp). The last point is `.gl-dew`'s place in scene.css. */
const VEIN = [[0.43, 0.553], [0.365, 0.6], [0.303, 0.642], [0.24, 0.683], [0.18, 0.724], [0.125, 0.76]] as const;

/** The place on the vein after `t` of its length (the points are about evenly spaced). */
function along(t: number) {
  const f = clamp(t) * (VEIN.length - 1), i = Math.min(VEIN.length - 2, Math.floor(f)), k = f - i;
  return [mix(VEIN[i][0], VEIN[i + 1][0], k), mix(VEIN[i][1], VEIN[i + 1][1], k)] as const;
}

/** One bead of dew goes down a vein, grows a little as it gathers, and settles at the tip with the flower in it. Backwards it goes up the same vein. Settled, it arms the glint at the top (./trip.ts). */
export function closeFilm(reel: HTMLElement, stage: HTMLElement) {
  const part = (name: string) => stage.querySelector<HTMLElement>(name)!;
  const leaf = part(".gl-broad"), dew = part(".gl-dew"), body = part(".gl-dew-body"), flower = part(".gl-dew-body > img"), words = part(".gl-thanks"), light = part(".gl-last-light");
  let size = 1;
  const stop = held(reel, stage, {
    measure: () => { size = leaf.offsetWidth; },
    draw: (at) => {
      const come = ease(-0.45, DOWN, at), [x, y] = along(come), end = VEIN[VEIN.length - 1];
      dew.style.transform = `translate3d(${((x - end[0]) * size).toFixed(1)}px, ${((y - end[1]) * size).toFixed(1)}px, 0)`;
      // Longer while it runs, round when it rests.
      const run = Math.sin(Math.PI * come);
      body.style.scale = `${(mix(0.62, 1, come) * (1 - run * 0.1)).toFixed(3)} ${(mix(0.62, 1, come) * (1 + run * 0.16)).toFixed(3)}`;
      flower.style.opacity = `${ease(DOWN * 0.55, DOWN + 0.08, at)}`;
      leaf.style.transform = `translate3d(0, ${((1 - ease(-1, 0.4, at)) * -70).toFixed(1)}px, 0) rotate(${mix(-61, -54, ease(-1, DOWN, at)).toFixed(2)}deg)`;
      const read = ease(-0.3, 0.34, at);
      words.style.opacity = `${read}`;
      words.style.transform = `translate3d(0, ${((1 - read) * 34).toFixed(1)}px, 0)`;
      light.style.opacity = `${ease(-0.6, DOWN, at)}`;
      if (come > 0.97) arm(stage);
    },
  });
  return () => { stop(); for (const el of [leaf, dew, body, flower, words, light]) el.removeAttribute("style"); };
}
