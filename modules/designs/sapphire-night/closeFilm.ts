import { clamp, ease, held, mix } from "./film";
import { arm } from "./trip";

/** When the two stones have become one (in screens of scroll, from where the scene stands still). `--len` of `.sn-closing` in scene.css is a little more: the heart is held. */
const ONE = 0.86;

/**
 * "The Eternal Sapphire". Two halves of one stone come in from the two margins, turn towards
 * each other and meet inside a gold setting, under the couple's names. Backwards they part by
 * the same way. The joined heart arms the glint at the top (./trip.ts).
 */
export function closeFilm(reel: HTMLElement, stage: HTMLElement) {
  const part = (name: string) => stage.querySelector<HTMLElement>(name)!;
  const left = part('.sn-half[data-side="left"]'), right = part('.sn-half[data-side="right"]'), set = part(".sn-heart-set"), shine = part(".sn-heart-shine"), words = part(".sn-thanks"), sky = part(".sn-last-sky"), lilies = [...stage.querySelectorAll<HTMLElement>(".sn-last-lily")];
  let wide = 1, high = 1;
  const stop = held(reel, stage, {
    measure: () => { wide = stage.offsetWidth; high = stage.offsetHeight; },
    draw: (at) => {
      const come = ease(-0.7, ONE, at), apart = 1 - come;
      [left, right].forEach((half, i) => {
        const side = i ? 1 : -1;
        half.style.transform = `translate3d(${(side * apart * wide * 0.46).toFixed(1)}px, ${(-Math.sin(come * Math.PI) * high * 0.035 + apart * high * 0.05).toFixed(1)}px, 0) rotate(${(side * apart * 38).toFixed(2)}deg) scale(${mix(0.7, 1, come).toFixed(4)})`;
        half.style.opacity = `${ease(-0.72, -0.36, at)}`;
      });
      const held = ease(0.3, ONE, at);
      set.style.opacity = `${held}`;
      set.style.transform = `scale(${mix(1.16, 1, held).toFixed(4)})`;
      shine.style.opacity = `${ease(ONE * 0.8, ONE + 0.16, at)}`;
      const read = ease(-0.55, 0.02, at);
      words.style.opacity = `${read}`;
      words.style.transform = `translate3d(0, ${((1 - read) * 34).toFixed(1)}px, 0)`;
      sky.style.transform = `scale(${mix(1.14, 1, clamp((at + 1) / 2)).toFixed(4)})`;
      lilies.forEach((lily, i) => { const side = i ? 1 : -1, off = 1 - ease(-0.5, 0.7, at); lily.style.transform = `translate3d(${(side * off * 90).toFixed(1)}px, ${(off * 40).toFixed(1)}px, 0) rotate(${(side * off * 12).toFixed(2)}deg)`; });
      if (come > 0.97) arm(stage);
    },
  });
  return () => { stop(); for (const el of [left, right, set, shine, words, sky, ...lilies]) el.removeAttribute("style"); };
}
