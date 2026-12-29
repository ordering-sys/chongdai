/**
 * "The gold thread" (the glint over the portrait) belongs to a whole trip: the closing arms it once its two lines have
 * met, and the first scene spends it when the guest is back at the top. Kept for each page
 * by itself, because an editor may show two of them.
 */
const armed = new WeakSet<Element>();
const pageOf = (el: Element) => el.closest(".rf-page") ?? el;

export const arm = (el: Element) => { armed.add(pageOf(el)); };
/** Whether the glint was waiting. It is spent now. */
export const spend = (el: Element) => armed.delete(pageOf(el));
