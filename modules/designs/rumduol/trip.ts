/**
 * The light that crosses the woven head belongs to a whole trip: the closing arms it, and the head spends it
 * when the guest is back at the top. Kept for each page by itself, because an editor may show two.
 */
const armed = new WeakSet<Element>();
const pageOf = (el: Element) => el.closest(".rd-page") ?? el;

export const arm = (el: Element) => { armed.add(pageOf(el)); };
/** Whether the light was waiting. It is spent now. */
export const spend = (el: Element) => armed.delete(pageOf(el));
