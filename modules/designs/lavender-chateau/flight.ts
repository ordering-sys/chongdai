import { clamp, ease, mix, pinned } from "./film";

/** How long the way out through the window is, in screens of scroll (`--len` of the first scene in scene.css). */
export const FLIGHT = 0.95;

/**
 * "Out over the lavender": as the guest scrolls, the camera leaves the room through the
 * open window. The window grows and passes, the portrait and the flowers sink below the
 * sill, and the fields, much further off, grow far less, until they fill the screen and
 * the letter comes to lie over them. Going up again brings the guest back into the room.
 *
 * The fields are the picture inside the opening (`.lc-view`), so the stone hides what it
 * should by itself. `home`: called when the guest is in the room again after having left
 * it. `out`: they are outside, or no longer.
 */
export function flight(track: HTMLElement, stage: HTMLElement, { home, out }: { home: () => void; out: (away: boolean) => void }) {
  const part = (name: string) => stage.querySelector<HTMLElement>(name);
  const win = part(".lc-window"), hole = part(".lc-out"), view = part(".lc-view"), words = part(".lc-words");
  if (!win || !hole || !view || !words) return () => {};
  const sinks = [...stage.querySelectorAll<HTMLElement>(".lc-portrait, .lc-insky")], bundle = part(".lc-bundle"), sills = [...stage.querySelectorAll<HTMLElement>(".lc-sun, .lc-beam")];

  let w = 0, h = 0, cx = 0, cy = 0, sill = 0, full = 1, vx = 0, vy = 0, vw = 1, vh = 1, far = 0.5, endW = 1, endY = 0;
  let away = false, outside = false;
  const measure = () => {
    w = stage.clientWidth;
    h = stage.clientHeight;
    const hw = hole.offsetWidth, hh = hole.offsetHeight, x = win.offsetLeft + hole.offsetLeft, y = win.offsetTop + hole.offsetTop;
    cx = x + hw / 2;
    cy = y + hh / 2;
    sill = y + hh;
    win.style.transformOrigin = `${cx - win.offsetLeft}px ${cy - win.offsetTop}px`;
    // Large enough that the arch and the casements have gone past every edge of the screen.
    full = Math.max(w / (hw * 0.68), h / (hh * 0.7));
    vx = x + view.offsetLeft;
    vy = y + view.offsetTop;
    vw = view.offsetWidth;
    vh = view.offsetHeight;
    // Where the horizon is in the picture, and where it comes to rest on the screen.
    far = parseFloat(getComputedStyle(view).getPropertyValue("--horizon")) || 0.5;
    endY = h * 0.36;
    endW = Math.max(w * 1.03, ((endY / far) * vw) / vh, (((h - endY) / (1 - far)) * vw) / vh) * 1.01;
  };

  const draw = (at: number) => {
    const p = clamp(at / FLIGHT), gone = p > 0.9;
    if (gone !== outside) out((outside = gone));
    if (gone) away = true;
    else if (away && p < 0.03) {
      away = false;
      home();
    }
    if (p === 0) {
      for (const el of [win, view, words, bundle, ...sinks, ...sills]) if (el) el.style.transform = el.style.opacity = "";
      return;
    }
    // Leans in slowly, then a steady walk: the same share larger in every step.
    const e = ease(-0.12, 1, p), s = full ** e, y = mix(cy, h / 2, e);
    win.style.transform = `translate3d(0,${y - cy}px,0) scale(${s})`;
    // The fields go their own way over the screen; what the window does to them is taken out again.
    const drift = 1 + 0.05 * clamp((at - FLIGHT) / 2.5), line = mix(vy + far * vh, endY, e);
    // Never smaller than the opening it is seen through, down to its sill.
    const foot = Math.min(h, y + (sill - cy) * s) + 2, H = Math.max(((vw * (endW / vw) ** e * drift) * vh) / vw, (foot - line) / (1 - far)), W = (H * vw) / vh;
    const X = mix(vx + vw / 2, w / 2, e) - W / 2, Y = line - far * H;
    view.style.transform = `translate3d(${cx + (X - cx) / s - vx}px,${cy + (Y - y) / s - vy}px,0) scale(${W / s / vw})`;

    const sink = ease(-0.1, 0.62, p);
    for (const el of sinks) {
      el.style.transform = `translate3d(0,${sink * 125}%,0)`;
      el.style.opacity = `${1 - ease(0.34, 0.6, p)}`;
    }
    if (bundle) {
      bundle.style.transform = `translate3d(${sink * 30}%,${sink * 70}%,0) rotate(${9 + sink * 10}deg)`;
      bundle.style.opacity = `${1 - ease(0.4, 0.62, p)}`;
    }
    for (const el of sills) el.style.opacity = `${1 - ease(0.1, 0.4, p)}`;
    words.style.transform = `translate3d(0,${-p * h * 0.16}px,0)`;
    words.style.opacity = `${1 - ease(0.02, 0.3, p)}`;
  };

  return pinned(track, stage, { content: words, measure, draw, leave: () => { away = true; } });
}
