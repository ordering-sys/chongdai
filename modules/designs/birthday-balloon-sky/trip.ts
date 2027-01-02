/**
 * The little twitch of the satin loop belongs to a whole trip: the landing arms it, and the first view spends it when the
 * guest is back at the top. Kept for each page by itself, because an editor may show two.
 */
const armed = new WeakSet<Element>();
const pageOf = (el: Element) => el.closest(".bs-page") ?? el;

export const arm = (el: Element) => {
  armed.add(pageOf(el));
};
/** Whether the greeting was waiting. It is spent now. */
export const spend = (el: Element) => armed.delete(pageOf(el));
