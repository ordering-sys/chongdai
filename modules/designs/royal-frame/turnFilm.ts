import { clamp, ease, held } from "./film";

/** Screens of scroll: before the first turn, and after the last one, while its photograph is simply looked at. */
const LEAD = 0.12, REST = 0.55;
/** Screens for one turn. A long set turns a little faster, so that the way past it stays short. */
export const turnOf = (n: number) => clamp(5 / Math.max(1, n - 1), 0.5, 1);
/** How long the cabinet is held, in screens. */
export const lengthOf = (n: number) => LEAD + turnOf(n) * (n - 1) + REST;
/** The moment at which photograph `i` faces the guest. */
export const momentOf = (i: number, n: number) => LEAD + turnOf(n) * i + (i === n - 1 ? REST * 0.2 : 0);

/** One bay of the cabinet. `beside`: how many photographs before or after the middle one it shows. */
type Bay = { el: HTMLElement; beside: number; turn: HTMLElement; cast: HTMLElement; dim: HTMLElement; pin: HTMLElement; gleams: HTMLElement[]; faces: HTMLElement[][]; key: string };

/**
 * "The Turning Portraits". Each mount is a real two-sided object on a brass pin. For the turn
 * from A to B, A is on the front, B on the back and on the still print behind it, all cut the same:
 *   0-25 %   A faces the guest; a light comes to the top pin
 *   25-50 %  0 to 90 degrees; B shows behind the rim
 *   50-75 %  90 to 180 degrees; the back brings B round
 *   75-100 % B is held, and the shadow draws in
 * At 100 % the mount jumps back to 0 with B on its front, which is the very same picture. The
 * angle is a function of the scroll alone, so any moment looks the same from both directions.
 */
export function turnFilm(reel: HTMLElement, stage: HTMLElement, n: number, shown: (i: number) => void) {
  const bays: Bay[] = [...stage.querySelectorAll<HTMLElement>(".rf-bay")].map((el) => ({
    el, beside: Number(el.dataset.beside), key: "",
    turn: el.querySelector(".rf-turn")!, cast: el.querySelector(".rf-cast")!, dim: el.querySelector(".rf-plane-shade")!, pin: el.querySelector(".rf-pin-light")!,
    gleams: [...el.querySelectorAll<HTMLElement>(".rf-gleam")],
    faces: [".rf-front-face", ".rf-back-face", ".rf-plane"].map((f) => [...el.querySelectorAll<HTMLElement>(`${f} [data-i]`)]),
  }));
  let last = 0, facing = -1;
  const draw = (at: number) => {
    last = at;
    const way = clamp((at - LEAD) / turnOf(n), 0, n - 1), from = Math.min(n - 2, Math.floor(way)), t = way - from;
    const angle = 180 * ease(0.25, 0.75, t), rad = (angle * Math.PI) / 180, open = Math.sin(rad), flat = Math.abs(Math.cos(rad));
    for (const b of bays) {
      const a = (from + b.beside + n) % n, z = (a + 1) % n, key = `${a} ${z}`;
      if (b.key !== key) {
        b.key = key;
        b.faces.forEach((prints, face) => { for (const p of prints) p.style.visibility = Number(p.dataset.i) === (face ? z : a) ? "inherit" : "hidden"; });
      }
      b.turn.style.transform = `rotateY(${(-angle).toFixed(2)}deg)`;
      // The shadow swings out to the right with the mount, and is only a narrow line when it lies flat.
      b.cast.style.transform = `translate3d(${(open * 7).toFixed(2)}%, 0, 0) scaleX(${(0.16 + 0.84 * flat).toFixed(4)})`;
      b.cast.style.opacity = `${0.55 + 0.35 * open}`;
      b.dim.style.opacity = `${0.2 * open}`;
      for (const g of b.gleams) { g.style.opacity = `${open * 0.9}`; g.style.transform = `translate3d(${(60 - angle * 0.9).toFixed(1)}%, 0, 0)`; }
      b.pin.style.opacity = `${ease(0.02, 0.25, t) * (1 - ease(0.75, 0.98, t))}`;
    }
    // Edge-on, the print behind is the one that can be seen.
    const now = angle < 89.5 ? from : from + 1;
    if (now !== facing) shown((facing = now));
  };
  const stop = held(reel, stage, { draw, lag: 1 });
  return {
    /** After React has put in prints that were not there yet. */
    refresh: () => {
      for (const b of bays) { b.key = ""; b.faces = [".rf-front-face", ".rf-back-face", ".rf-plane"].map((f) => [...b.el.querySelectorAll<HTMLElement>(`${f} [data-i]`)]); }
      if (facing >= 0) draw(last);
    },
    stop,
  };
}
