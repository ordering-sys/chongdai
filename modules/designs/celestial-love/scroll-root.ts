/** The box this element scrolls in: an invitation preview's own box, or null for the page itself. */
export function scrollRoot(el: Element): HTMLElement | null {
  for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
    if (/auto|scroll/.test(getComputedStyle(p).overflowY)) return p;
  }
  return null;
}

/**
 * How much smaller the box itself is drawn (the template picker shrinks its whole phone).
 * `getBoundingClientRect` includes this, but `scrollTop` and `clientHeight` do not.
 */
export const drawnScale = (box: HTMLElement) => box.getBoundingClientRect().height / box.offsetHeight || 1;
