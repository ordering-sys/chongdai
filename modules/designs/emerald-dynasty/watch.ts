/** What an element scrolls in: an invitation preview's own box, or null for the page itself. */
export function scroller(el: Element): Element | null {
  let box = el.parentElement;
  while (box && box !== document.body) {
    if (/auto|scroll/.test(getComputedStyle(box).overflowY)) return box;
    box = box.parentElement;
  }
  return null;
}
