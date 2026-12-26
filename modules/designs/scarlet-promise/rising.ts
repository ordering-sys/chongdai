import { clamp, ease, going, viewOf, zoomOf } from "./film";

/** Where a part sets off and where it has arrived, as shares of the screen's height from the top. */
const FROM = 0.985, TO = 0.72;

/** A part's place on the page, whatever its transform is just now. */
function placeOf(el: HTMLElement) {
  let top = 0;
  for (let e: Element | null = el; e instanceof HTMLElement; e = e.offsetParent) top += e.offsetTop;
  return top;
}

/**
 * The parts of a block come to their places as the page brings them up, each by its own height
 * on the screen, and go back the same way. Nothing runs on a clock: stop, and they stop. By the
 * time a part is in the upper two thirds it stands still and is fully there.
 *
 * `sp-rise`: words come up a little. `sp-lay`: a paper or a card is laid down, from a hand's
 * height. `sp-press`: something printed appears where it is (`data-lean`: how far it is turned).
 */
export function rising(el: HTMLElement) {
  type Part = { el: HTMLElement; top: number; kind: string; shown: number };
  let parts: Part[] = [], high = 1, zoom = 1;
  const stop = going(el, { from: 1, to: 0 }, {
    lag: 130,
    measure: () => {
      const top = placeOf(el);
      zoom = zoomOf(el);
      high = el.offsetHeight * zoom;
      const was = new Map(parts.map((p) => [p.el, p.shown]));
      parts = [...el.querySelectorAll<HTMLElement>(".sp-rise, .sp-lay, .sp-press")].map((p) => ({
        el: p,
        top: (placeOf(p) - top) * zoom + (Number(p.style.getPropertyValue("--i")) || 0) * 18,
        kind: ["sp-lay", "sp-press"].find((k) => p.classList.contains(k)) ?? "sp-rise",
        shown: was.get(p) ?? -1,
      }));
    },
    draw: (at) => {
      const view = viewOf(el), top = view - at * (view + high);
      for (const p of parts) {
        const q = ease(view * FROM, view * TO, top + p.top);
        if (q === p.shown) continue;
        p.shown = q;
        const left = 1 - q, s = p.el.style;
        if (q === 1) { s.transform = s.opacity = s.willChange = ""; continue; }
        s.willChange = "transform, opacity";
        s.opacity = `${p.kind === "sp-lay" ? clamp(q * 1.8) : q}`;
        s.transform = p.kind === "sp-lay" ? `translate3d(0, ${left * 56}px, 0) rotate(${left * -1.6}deg)` : p.kind === "sp-press" ? `scale(${1 + left * 0.08})` : `translate3d(0, ${left * 20}px, 0)`;
      }
    },
  });
  return () => { stop(); for (const p of parts) for (const name of ["transform", "opacity", "will-change"]) p.el.style.removeProperty(name); };
}
