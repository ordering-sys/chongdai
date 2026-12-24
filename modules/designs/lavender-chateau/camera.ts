import { mix } from "./film";

/** The upstairs window the day begins and ends in: the middle of its opening, and its width, as shares of the house's picture. */
const WINDOW = { x: 0.2837, y: 0.4708, w: 0.1141 };

/**
 * Moves the camera in the garden (./Estate.tsx), always towards that window or away from it.
 * `aim(k, x, y)`: `k` times closer than the picture as it stands, with the window at x, y on
 * the screen. The house grows by `k`, what is nearer grows faster and what is further off
 * slower, all from the ground the house stands on.
 */
export function camera(garden: HTMLElement) {
  const part = (name: string) => garden.querySelector<HTMLElement>(name)!;
  const home = part(".lc-home"), field = part(".lc-field"), far = part(".lc-far"), clouds = part(".lc-clouds");
  let x0 = 0, y0 = 0, ground = 0, wide = 1;
  return {
    /** Where the window is as the picture stands (`x`, `y`), how wide its opening is (`w`), and how wide the house's front is (`front`). */
    get rest() { return { x: x0, y: y0, w: wide * WINDOW.w, front: wide * 0.88 }; },
    measure() {
      const high = home.offsetHeight;
      wide = home.offsetWidth;
      x0 = home.offsetLeft + wide * WINDOW.x;
      y0 = home.offsetTop + high * WINDOW.y;
      ground = home.offsetTop + high * 0.985;
      home.style.transformOrigin = `${WINDOW.x * 100}% ${WINDOW.y * 100}%`;
      for (const el of [field, far]) el.style.transformOrigin = `${x0 - el.offsetLeft}px ${ground - el.offsetTop}px`;
      clouds.style.transformOrigin = "50% 100%";
    },
    aim(k: number, x: number, y: number) {
      const dx = x - x0, dy = y - y0, base = dy + (ground - y0) * (k - 1);
      home.style.transform = `translate3d(${dx}px,${dy}px,0) scale(${k})`;
      field.style.transform = `translate3d(${dx}px,${base}px,0) scale(${k ** 1.3})`;
      far.style.transform = `translate3d(${mix(0, dx, 0.6)}px,${base}px,0) scale(${k ** 0.6})`;
      clouds.style.transform = `translate3d(0,${dy * 0.35}px,0) scale(${k ** 0.25})`;
    },
  };
}
