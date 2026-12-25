import { clamp, ease, going, viewOf } from "./film";

/** Where a part sets off and where it has arrived, as shares of the screen's height from the top. */
const FROM = 0.985, TO = 0.7;

/** A part's place on the page, whatever its transform is just now. */
function placeOf(el: HTMLElement) {
  let top = 0;
  for (let e: Element | null = el; e instanceof HTMLElement; e = e.offsetParent) top += e.offsetTop;
  return top;
}

/**
 * The parts of a block come to their places as the page brings them up, each by its own
 * height on the screen, and go back the same way. Nothing runs on a clock: stop, and they
 * stop. By the time a part is in the upper two thirds it stands still and is fully there.
 *
 * `ed-rise` words come up (or in from a side: `data-from`), `ed-set` a card or a stone thing
 * is set down from nearer the eye, `ed-line` a fine line draws out from its middle, and
 * `ed-drawn` something appears along its own direction (`--q`, settle.css).
 */
export function rising(el: HTMLElement) {
  type Part = { el: HTMLElement; top: number; kind: string; side: number; shown: number };
  let parts: Part[] = [], high = 1, zoom = 1;
  const stop = going(el, { from: 1, to: 0 }, {
    lag: 130,
    measure: () => {
      const box = el.getBoundingClientRect(), top = placeOf(el);
      high = box.height;
      zoom = box.height / (el.offsetHeight || 1);
      const now = new Map(parts.map((p) => [p.el, p.shown]));
      parts = [...el.querySelectorAll<HTMLElement>(".ed-rise, .ed-set, .ed-line, .ed-drawn")].map((p) => ({
        el: p,
        top: (placeOf(p) - top) * zoom + (Number(p.style.getPropertyValue("--i")) || 0) * 20,
        kind: ["ed-set", "ed-line", "ed-drawn"].find((k) => p.classList.contains(k)) ?? "ed-rise",
        side: p.dataset.from === "left" ? -1 : p.dataset.from === "right" ? 1 : 0,
        shown: now.get(p) ?? -1,
      }));
    },
    draw: (at) => {
      const view = viewOf(el), top = view - at * (view + high);
      for (const p of parts) {
        const q = ease(view * FROM, view * TO, top + p.top);
        if (q === p.shown) continue;
        p.shown = q;
        const left = 1 - q, s = p.el.style;
        if (q === 1) { s.transform = s.opacity = s.willChange = ""; s.setProperty("--q", "1"); continue; }
        s.willChange = "transform, opacity";
        if (p.kind === "ed-line") s.transform = `scaleX(${0.08 + q * 0.92})`;
        else if (p.kind === "ed-drawn") { s.setProperty("--q", q.toFixed(3)); s.willChange = ""; }
        else if (p.kind === "ed-set") {
          s.opacity = `${clamp(q * 1.8)}`;
          s.transform = `translate3d(${p.side * left * 60}px, ${left * 90}px, 0) rotate(${p.side * left * 5}deg) scale(${1 + left * 0.1})`;
        } else {
          s.opacity = `${q}`;
          s.transform = p.side ? `translate3d(${p.side * left * 54}px, ${left * 14}px, 0)` : `translate3d(0, ${left * 46}px, 0)`;
        }
      }
    },
  });
  return () => { stop(); for (const p of parts) for (const name of ["transform", "opacity", "will-change", "--q"]) p.el.style.removeProperty(name); };
}
