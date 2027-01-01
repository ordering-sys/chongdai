/**
 * The greeting at the top belongs to a whole trip: the closing arms it, and the needle over the arch spends it when the
 * guest is back at the first scene. Kept for each page by itself, because an editor may show two.
 */
const armed = new WeakSet<Element>();
const pageOf = (el: Element) => el.closest(".ds-page") ?? el;

export const arm = (el: Element) => { armed.add(pageOf(el)); };
/** Whether the greeting was waiting. It is spent now. */
export const spend = (el: Element) => armed.delete(pageOf(el));
