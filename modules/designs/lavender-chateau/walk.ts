import { clamp, ease, mix, pinned, seek } from "./film";
import { camera } from "./camera";

/** Screens of scroll: the page rising off the garden (it already stands behind it), walking up to the first window, standing before it, going from one to the next, resting at one, stepping back to see them all, and resting there. */
const PACE = { rise: 0.94, near: 1, look: 0.16, step: 0.27, rest: 0.22, back: 0.3, all: 0.26 };
/** Windows seen together on a tall screen: a whole Premium album (6), or four at a time of a longer one. */
const TOGETHER = 6, GROUP = 4;
/** How far a leaf swings (degrees). It stops before it would reach the next window. */
const SWING = 114;

/** The opening in a bay's picture, in bay widths: how wide it is, and how far its middle is above the bay's. */
const OPENING = { w: 0.685, up: 0.056 };

/** The camera at one moment: the point of the wall in the middle of the screen, how close it is, and the photo being shown (or -1). */
type Mark = { at: number; x: number; y: number; z: number; photo: number };

/**
 * "The Shuttered Château" as a film. The camera walks through the lavender up to one closed
 * window of the house, whose shutters swing open; goes on from window to window, each
 * opening as it arrives; then steps back to show them all. Scrolling up runs it the other
 * way. On a tall screen the windows are two or three across, and an album of more than six
 * goes on along the same wall; on a wide one they stand in a single row.
 *
 * It only places and moves what Gallery.tsx has drawn. `show` tells which photo the camera
 * is at. Returns how to stop it and how to go straight to one photo.
 */
export function walk(track: HTMLElement, stage: HTMLElement, show: (photo: number) => void) {
  const part = (name: string) => stage.querySelector<HTMLElement>(name)!;
  const garden = part(".lc-estate"), house = camera(garden), title = part(".lc-gallery-title"), wall = part(".lc-wall"), caption = part(".lc-caption");
  const bays = [...wall.querySelectorAll<HTMLElement>(".lc-bay")].map((el) => ({
    el,
    left: el.querySelector<HTMLElement>('.lc-shutter[data-side="left"]')!,
    right: el.querySelector<HTMLElement>('.lc-shutter[data-side="right"]')!,
    print: el.querySelector<HTMLElement>(".lc-print > :first-child")!,
    cast: el.querySelector<HTMLElement>(".lc-cast")!,
    open: -1,
  }));
  const n = bays.length;
  let w = 0, h = 0, eye = 0, marks: Mark[] = [], arrive: number[] = [], shown = -1, live = false, fill = 1, side = 0, melt = [0.6, 0.9];

  const measure = () => {
    w = stage.clientWidth;
    h = stage.clientHeight;
    house.measure();
    // Room for the windows: under the page's floating buttons, above the caption and the tab bar.
    const low = h < 520, top = low ? 8 : Math.min(58, h * 0.07), room = caption.offsetTop + (low ? caption.offsetHeight : -12) - top;
    eye = top + room / 2;
    const row = w > h * 1.05, b = Math.min(w * (n === 1 ? 0.88 : 0.82), room / 1.4, 520), tall = b * 1.39;
    const dx = b * (row ? 1.1 : 1.03), dy = b * 1.45, size = row || n <= TOGETHER ? n : GROUP;
    // On a tall screen they stand two across, like the front of the house, or three where that shows them larger (a tablet).
    const span = (across: number) => ({ x: dx * Math.min(across, n), y: (Math.ceil(size / across) - 1) * dy + tall });
    const fit = (across: number) => Math.min((w * 0.96) / span(across).x, (room * 0.98) / span(across).y, 0.94);
    const across = row ? n : size > GROUP && fit(3) > fit(2) * 1.1 ? 3 : 2, wide = fit(across);
    // Where each window stands: the middle of its bay, from the middle of the first group.
    const spots = bays.map((_, i) => {
      const g = Math.floor(i / size), k = i % size, count = Math.min(size, n - g * size), floor = Math.floor(k / across);
      const beside = Math.min(across, count - floor * across);
      return { x: g * dx * 2.35 + ((k % across) - (beside - 1) / 2) * dx, y: (floor - (Math.ceil(count / across) - 1) / 2) * dy };
    });

    // On a wide screen the camera does not go all the way out to the first and the last window, so there are more windows than plain wall.
    const edge = Math.max(0, (n * dx - w) / 2 + b * 0.35), before = (i: number) => (row ? mix(spots[i].x, clamp(spots[i].x, -edge, edge), 0.5) : spots[i].x);

    // The time line.
    marks = [];
    arrive = [];
    let at = PACE.rise + PACE.near;
    const middle = (i: number) => (row ? 0 : Math.floor(i / size) * dx * 2.35);
    const mark = (x: number, y: number, z: number, photo: number, rest: number) => {
      marks.push({ at, x, y, z, photo }, { at: at + rest, x, y, z: z * 1.035, photo });
      at += rest;
    };
    for (let i = 0; i < n; i++) {
      if (i) at += PACE.step;
      else mark(before(0), spots[0].y, 1, 0, PACE.look);
      arrive.push(at);
      mark(before(i), spots[i].y, 1, i, n === 1 ? PACE.rest * 2 : PACE.rest);
      if (n > 1 && (i % size === size - 1 || i === n - 1)) {
        at += PACE.back;
        mark(middle(i), 0, wide, -1, PACE.all);
      }
    }
    track.style.setProperty("--len", at.toFixed(3));

    wall.style.setProperty("--b", `${b}px`);
    bays.forEach(({ el }, i) => {
      el.style.left = `${spots[i].x - b / 2}px`;
      el.style.top = `${spots[i].y - tall / 2}px`;
    });
    // The first window is the house's own: as close as this, their openings are the same size, and the one can take the other's place.
    const { w: opening, front } = house.rest;
    fill = (b * OPENING.w) / opening;
    // Not before the front of the house is as wide as the screen, so that no wall is seen in the sky.
    const from = clamp(Math.log((w * 1.25) / front) / Math.log(fill), 0.56, 0.88);
    melt = [from, mix(from, 1, 0.62)];
    // As much wall as any moment of the film can show, with the cornice above the windows and the lavender at its foot.
    side = spots[0].x - marks[0].x;
    const far = row ? 0 : spots[n - 1].x, beside = w / wide / 1.3 + b * 0.2, foot = span(across).y / 2;
    wall.style.setProperty("--from", `${-beside}px`);
    wall.style.setProperty("--across", `${far + beside * 2}px`);
    wall.style.setProperty("--up", `${-foot - b * 0.61}px`);
    wall.style.setProperty("--down", `${foot + b * 0.16}px`);
    wall.style.setProperty("--beyond", `${h / wide}px`);
  };

  const view = (at: number) => {
    const i = marks.findIndex((m) => m.at >= at);
    if (i === 0) return marks[0];
    if (i < 0) return marks[marks.length - 1];
    const a = marks[i - 1], c = marks[i], t = a.photo === c.photo && a.x === c.x ? (at - a.at) / (c.at - a.at || 1) : ease(a.at, c.at, at);
    // Between two windows it leans back a little, as one does.
    const lean = a.photo >= 0 && c.photo >= 0 && a.photo !== c.photo ? 1 - 0.14 * Math.sin(Math.PI * t) : 1;
    return { x: mix(a.x, c.x, t), y: mix(a.y, c.y, t), z: a.z * (c.z / a.z) ** t * lean };
  };

  const draw = (at: number) => {
    // Up to the house: the nearer, the larger, until its window is the first window on the wall.
    const p = clamp((at - PACE.rise) / PACE.near), q = 0.03 * clamp(at / PACE.rise) + 0.97 * ease(-0.04, 1, p), close = fill ** q, over = ease(melt[0], melt[1], q);
    const first = marks[0], lift = OPENING.up * parseFloat(wall.style.getPropertyValue("--b")), { x: x0, y: y0 } = house.rest;
    const x = mix(x0, w / 2 + side, q), y = mix(y0, eye - lift, q);
    if (over < 1) house.aim(close, x, y);
    garden.style.visibility = over === 1 ? "hidden" : "";
    wall.style.visibility = over === 0 ? "hidden" : "visible";
    wall.style.pointerEvents = over === 0 ? "none" : "";
    wall.style.opacity = `${over}`;
    title.style.transform = `translate3d(0,${-ease(0, 0.7, p) * h * 0.22}px,0)`;
    title.style.opacity = `${1 - ease(0.12, 0.5, p)}`;
    caption.style.opacity = `${ease(0.8, 1, p)}`;
    caption.inert = p < 0.8;
    const on = at > 0 && over < 1;
    if (on !== live) garden.toggleAttribute("data-live", (live = on));

    if (p < 1) {
      const z = close / fill;
      wall.style.transform = `translate3d(${x - (first.x + side) * z}px,${y - (first.y - lift) * z}px,0) scale(${z})`;
    } else {
      const c = view(at);
      wall.style.transform = `translate3d(${w / 2 - c.x * c.z}px,${eye - c.y * c.z}px,0) scale(${c.z})`;
    }

    let now = 0;
    bays.forEach((bay, i) => {
      if (at > arrive[i] - PACE.step * 0.6) now = i;
      const open = clamp((at - (arrive[i] - PACE.step * 0.72)) / (PACE.step * 0.72 + PACE.rest * 0.3));
      if (open === bay.open) return;
      bay.open = open;
      const turn = ease(-0.08, 1, open), angle = SWING * turn;
      bay.left.style.transform = `perspective(calc(var(--b) * 3.4)) rotateY(${-angle}deg)`;
      bay.right.style.transform = `perspective(calc(var(--b) * 3.4)) rotateY(${angle}deg)`;
      bay.left.style.filter = bay.right.style.filter = `brightness(${1 - 0.14 * turn})`;
      bay.cast.style.opacity = `${1 - ease(0.1, 0.9, open)}`;
      bay.print.style.transform = `scale(${1.2 - 0.2 * ease(0, 1, open)})`;
    });
    if (now !== shown) show((shown = now));
  };

  // How long the film is belongs to the page's own length, so it is known from the start and after a turn of the phone, wherever the guest is.
  const sized = new ResizeObserver(() => { if (stage.clientWidth !== w || stage.clientHeight !== h) measure(); });
  sized.observe(stage);
  const end = pinned(track, stage, { measure, draw, leave: () => { live = false; garden.removeAttribute("data-live"); } });
  const stop = () => { sized.disconnect(); end(); };
  return {
    /** Puts the page where the camera rests at this photo. */
    to: (i: number) => seek(track, stage, (arrive[i] ?? 0) + PACE.rest * 0.55),
    /** Where the first window stands before the guest, about to open (in stage heights). */
    front: PACE.rise + PACE.near + PACE.look * 0.6,
    stop,
  };
}
