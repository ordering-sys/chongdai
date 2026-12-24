import { clamp, ease, held, mix } from "./film";

/** How long the light takes to go, in screens of scroll: `--len` of `.ps-closing` in theme.css. */
const DUSK = 1.1;

/**
 * The last scene's film: the dressing table in daylight, and then the lamp. The camera comes
 * down a little towards the pearl on the satin while the day goes, by way of a rose and gold
 * sunset; backwards it is morning again. Returns how to stop it.
 */
export function dusk(reel: HTMLElement, stage: HTMLElement) {
  const table = stage.querySelector<HTMLElement>(".ps-evening")!, sunset = stage.querySelector<HTMLElement>(".ps-sunset")!, night = stage.querySelector<HTMLElement>(".ps-night")!, petal = stage.querySelector<HTMLElement>(".ps-last-petal")!;
  const stop = held(reel, stage, {
    draw: (at) => {
      // The last of the sun comes over the satin, rose and gold, and the lamp is what it leaves.
      const sun = ease(0.02, 0.5, at), gone = ease(0.34, DUSK * 0.92, at);
      table.style.transform = `scale(${mix(1.16, 1, ease(-0.9, DUSK, at))})`;
      sunset.style.opacity = `${sun * (1 - ease(0.7, DUSK, at))}`;
      sunset.style.transform = `translate3d(${mix(-9, 6, clamp(at / DUSK))}%, 0, 0)`;
      night.style.opacity = `${gone}`;
      // One petal comes down from above the screen, beside the pearl, and stays there.
      const fall = clamp((at - 0.1) / (DUSK - 0.2)), rest = 1 - (1 - fall) ** 2;
      petal.style.transform = `translate3d(${(1 - rest) * 46 + Math.sin(rest * 8) * 13 * (1 - rest)}px, ${(rest - 1) * 80}cqh, 0) rotate(${(1 - rest) * -240}deg) rotateX(${Math.sin(rest * 9.4) * 50 * (1 - rest)}deg)`;
    },
  });
  return () => { stop(); for (const el of [table, sunset, night, petal]) el.removeAttribute("style"); };
}
