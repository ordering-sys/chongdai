import { clamp, ease, held, mix } from "./film";

/** How far away each part of the palace is, in steps of the camera: what is nearer grows faster. */
const FAR = { hall: 14, step1: 8, step2: 6.8, step3: 5.6 } as const;
/** How far the camera goes in on the staircase. */
const WAY = 3.5;

/**
 * The palace behind the first half of the invitation. While the letter, the date and the
 * programme go by, the night lies over it. On the staircase the moon comes out again and the
 * camera goes in between the arches: the near gold edges pass quickly, the far arches slowly.
 * The blue reflection stretches along the lowest step until the gallery's own gold edge takes
 * its place. All of it is worked out from where the page is, so it runs back the same way.
 */
export function palaceFilm(run: HTMLElement, stage: HTMLElement) {
  const part = (name: string) => stage.querySelector<HTMLElement>(name)!;
  const plates = Object.entries(FAR).map(([name, d]) => ({ el: part(`[data-part="${name}"]`), d }));
  const sky = part('[data-part="sky"]'), night = part(".sn-night"), moon = part(".sn-moonlight"), inlay = part(".sn-inlay"), glow = inlay.firstElementChild as HTMLElement;
  const stairs = run.querySelector<HTMLElement>(".sn-stairs"), lilies = [...run.querySelectorAll<HTMLElement>(".sn-stairs .sn-pass")];
  let read = 0, from = 0, long = 1, wide = 1, high = 1;

  const stop = held(run, stage, {
    lag: 110,
    measure: () => {
      wide = stage.offsetWidth; high = stage.offsetHeight;
      // Where the letter has come up half way, and where the staircase begins and ends, in screens.
      read = (run.querySelector<HTMLElement>(".sn-letter")?.offsetTop ?? high) / high - 0.55;
      from = stairs ? stairs.offsetTop / high - 0.62 : 1e6;
      long = stairs ? stairs.offsetHeight / high - 0.38 : 1;
    },
    draw: (at) => {
      const s = clamp((at - from) / long), t = ease(0.16, 1, s) * WAY;
      const dark = ease(read - 0.45, read + 0.1, at) * (1 - ease(0, 0.27, s));
      night.style.opacity = `${(dark * 0.8).toFixed(3)}`;
      moon.style.opacity = `${(0.5 + 0.5 * ease(0.02, 0.3, s)).toFixed(3)}`;
      moon.style.transform = `translate3d(${(mix(-0.12, 0.12, s) * wide).toFixed(1)}px, 0, 0)`;
      sky.style.transform = `scale(${mix(1, 1.09, s).toFixed(4)})`;
      for (const { el, d } of plates) {
        el.style.transform = `scale(${(d / (d - t)).toFixed(4)})`;
        // A step is let go just before it would be right in front of the camera.
        el.style.opacity = d < 8 ? `${(1 - ease(0.9, 1.6, d / (d - t) - 1)).toFixed(3)}` : "1";
      }
      // The reflection on the step the camera goes over last.
      const come = ease(0.05, 0.25, s), stretch = ease(0.6, 0.88, s);
      inlay.style.opacity = `${(come * (1 - ease(0.93, 1, s))).toFixed(3)}`;
      inlay.style.transform = `scale(${(FAR.step1 / (FAR.step1 - t)).toFixed(4)})`;
      glow.style.transform = `translate3d(${(mix(-0.34, 0, stretch) * 100).toFixed(2)}%, 0, 0) scaleX(${mix(0.16, 1, stretch).toFixed(4)})`;
      lilies.forEach((lily, i) => {
        const go = ease(0.12, 0.8, s), side = i % 2 ? 1 : -1;
        lily.style.transform = `translate3d(${(side * go * wide * 0.42).toFixed(1)}px, ${(go * high * 0.24).toFixed(1)}px, 0) scale(${mix(0.86, 1.75, go).toFixed(4)})`;
      });
    },
  });
  return () => { stop(); for (const el of [sky, night, moon, inlay, glow, ...lilies, ...plates.map((p) => p.el)]) el.removeAttribute("style"); };
}
