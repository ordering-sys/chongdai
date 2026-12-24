/** Which side of the screen something is on, or comes back from. */
export type Side = "below" | "above";

/** The box an element scrolls in: an invitation preview's own box, or null for the page itself. */
export function scrollRoot(el: Element): Element | null {
  for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
    if (/auto|scroll/.test(getComputedStyle(p).overflowY)) return p;
  }
  return null;
}

/**
 * Tells when `el` has left the screen completely (`away`) and when it is back (`back`),
 * once per trip, with the side. A small turn, a bounce or a change of layout that keeps
 * any part of it on screen says nothing. What is on screen from the start is not a
 * return either. `point`: something inside `el` that must be in view for it to count as
 * back. `margin`: how far in, as an IntersectionObserver margin.
 */
export function watchReturns(el: Element, on: { away: (side: Side) => void; back: (side: Side) => void }, { point = el, margin = "-7% 0px -13% 0px" }: { point?: Element; margin?: string } = {}) {
  const root = scrollRoot(el);
  let gone: Side | null = null;
  const leave = (side: Side) => {
    if (gone === side) return;
    gone = side;
    on.away(side);
  };
  const outside = new IntersectionObserver(([e]) => {
    const { top, bottom } = e.boundingClientRect, view = e.rootBounds;
    if (!e.isIntersecting) return leave(top >= (view ? view.top + view.height / 2 : 0) ? "below" : "above");
    // A fast jump can carry it past unseen, so ask again which edge it comes in by.
    if (!gone || !view) return;
    if (top < view.top && bottom < view.bottom) leave("above");
    else if (top > view.top && bottom > view.bottom) leave("below");
  }, { root });
  const inside = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting || !gone) return;
    const side = gone;
    gone = null;
    on.back(side);
  }, { root, rootMargin: margin });
  outside.observe(el);
  inside.observe(point);
  return () => { outside.disconnect(); inside.disconnect(); };
}
