/** The box this element scrolls in: an invitation preview's own box, or null for the page itself. */
export function scrollRoot(el: Element): Element | null {
  for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
    if (/auto|scroll/.test(getComputedStyle(p).overflowY)) return p;
  }
  return null;
}
