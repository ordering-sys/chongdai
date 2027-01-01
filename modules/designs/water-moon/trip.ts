/**
 * The silver ripple belongs to a whole trip: the closing arms it, and the lantern spends it when the
 * guest is back at the top. Kept for each page by itself, because an editor may show two.
 */
const armed = new WeakSet<Element>();
const pageOf = (el: Element) => el.closest(".wm-page") ?? el;

export const arm = (el: Element) => { armed.add(pageOf(el)); };
/** Whether the ripple was waiting. It is spent now. */
export const spend = (el: Element) => armed.delete(pageOf(el));
