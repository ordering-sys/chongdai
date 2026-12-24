import { clamp, ease, mix, pinned } from "./film";
import { camera } from "./camera";

/** In screens of scroll: how much of the garden is uncovered before the day begins to go, and how long that takes. Together they are `--len` of the closing in theme.css. */
const RISE = 0.75, DUSK = 1.2;

/** The last scene's film: from under that one window back into the garden, while the day goes and the lamp comes on in it. Backwards it is morning again. Returns how to stop it. */
export function evening(track: HTMLElement, stage: HTMLElement) {
  const garden = stage.querySelector<HTMLElement>(".lc-estate")!, house = camera(garden);
  const nights = [...garden.querySelectorAll<HTMLElement>(".lc-night")], lamp = garden.querySelector<HTMLElement>(".lc-lamp")!, clouds = garden.querySelector<HTMLElement>(".lc-clouds")!;
  const words = track.querySelector<HTMLElement>(".lc-thanks")!;
  let live = false, rows = 0, tall = 1, sunk = 0;
  /** Where the rows begin on the screen when the camera is at rest. */
  const rest = () => garden.querySelector<HTMLElement>(".lc-field")!.offsetTop + 34;
  const alive = (on: boolean) => { if (on !== live) garden.toggleAttribute("data-live", (live = on)); };
  const stop = pinned(track, stage, {
    measure: () => {
      house.measure();
      rows = words.offsetHeight;
      tall = stage.clientHeight || 1;
      // On a small phone the thanks reach higher than the rows do: the camera goes down to them, but never loses the lit window.
      sunk = clamp(rest() + rows - tall, 0, Math.max(0, house.rest.y - 64));
    },
    draw: (scrolled) => {
      const at = scrolled - RISE;
      alive(scrolled > 0);
      const { x, y } = house.rest, back = ease(-RISE - 0.3, DUSK * 0.92, at);
      const down = sunk * ease(-0.1, 1.05, (at - DUSK) / (rows / tall));
      house.aim(2.1 ** (1 - back) * (1 + (0.9 * down) / tall), mix(stage.clientWidth * 0.45, x, back), mix(y * 1.1, y, back) - down);
      const night = ease(-0.05, DUSK * 0.72, at);
      for (const el of nights) el.style.opacity = `${night}`;
      clouds.style.opacity = `${1 - 0.84 * night}`;
      lamp.style.opacity = `${clamp((at - DUSK * 0.62) / (DUSK * 0.2))}`;
    },
    leave: () => alive(false),
  });
  return () => {
    stop();
    alive(false);
    for (const el of garden.querySelectorAll<HTMLElement>(":scope > span, .lc-night, .lc-lamp")) el.style.transform = el.style.opacity = "";
  };
}
