/** The edge of the screen something is beyond, or comes back over. */
export type Edge = "below" | "above";

/** What an element scrolls in: an invitation preview's own box, or null for the page itself. */
export function scroller(el: Element): Element | null {
  let box = el.parentElement;
  while (box && box !== document.body) {
    if (/auto|scroll/.test(getComputedStyle(box).overflowY)) return box;
    box = box.parentElement;
  }
  return null;
}

/**
 * Follows `el` across the edges of the screen: `gone` when no part of it is left on screen,
 * `back` when it has come well in again, each once per trip, with the edge. A short turn, a
 * bounce or a change of layout that keeps any of it on screen counts as nothing, and so does
 * what was on screen from the start.
 */
export function watchEdges(el: Element, on: { gone: (edge: Edge) => void; back: (edge: Edge) => void }, margin = "-6% 0px -12% 0px") {
  const root = scroller(el);
  let away: Edge | null = null;
  const leave = (edge: Edge) => {
    if (edge === away) return;
    away = edge;
    on.gone(edge);
  };
  const outer = new IntersectionObserver(([e]) => {
    const { top, bottom } = e.boundingClientRect, view = e.rootBounds;
    if (!e.isIntersecting) leave(view && top < view.top + view.height / 2 ? "above" : "below");
    // Carried past unseen by a jump (End, Home, a tab): it comes in over the other edge.
    else if (away && view && top < view.top && bottom < view.bottom) leave("above");
    else if (away && view && top > view.top && bottom > view.bottom) leave("below");
  }, { root });
  const inner = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting || !away) return;
    const edge = away;
    away = null;
    on.back(edge);
  }, { root, rootMargin: margin });
  outer.observe(el);
  inner.observe(el);
  return () => { outer.disconnect(); inner.disconnect(); };
}
