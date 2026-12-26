/**
 * "The Pearl Returns" belongs to a whole trip: the closing arms it once its circle has been
 * reached, and the first scene spends it when the guest is back at the top. Kept for each page
 * by itself, because an editor may show two of them.
 */
const armed = new WeakSet<Element>();
const pageOf = (el: Element) => el.closest(".nn-page") ?? el;

export const arm = (el: Element) => { armed.add(pageOf(el)); };
/** Whether the pearl was waiting. It isn't any more. */
export const spend = (el: Element) => armed.delete(pageOf(el));
