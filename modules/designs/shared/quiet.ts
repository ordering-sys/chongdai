/** Whether something lies over the page: a sheet, the photograph viewer or a hidden tab. Decorative movement rests then. */
export const covered = () => document.hidden || !!document.querySelector("dialog[open], [role='dialog']");

/** Calls `see(true)` while `el` is on screen and nothing covers the page, `see(false)` otherwise. */
export function whileSeen(el: Element, see: (seen: boolean) => void, threshold = 0) {
  let near = false,
    last: boolean | null = null;
  const tell = () => {
    const now = near && !covered();
    if (now !== last) {
      last = now;
      see(now);
    }
  };
  const io = new IntersectionObserver(
    ([e]) => {
      near = e.isIntersecting && e.intersectionRatio >= threshold;
      tell();
    },
    { threshold: [0, threshold] },
  );
  io.observe(el);
  document.addEventListener("visibilitychange", tell);
  // Sheets come and go at the end of the page's own column or of the body.
  const over = new MutationObserver(tell);
  over.observe(document.body, { childList: true });
  // The shared sheets stay in the page and only open.
  for (const d of document.querySelectorAll("dialog")) over.observe(d, { attributes: true, attributeFilter: ["open"] });
  const column = el.closest(".guest-page");
  if (column) {
    over.observe(column, { childList: true });
    if (column.firstElementChild) over.observe(column.firstElementChild, { childList: true });
  }
  return () => {
    io.disconnect();
    over.disconnect();
    document.removeEventListener("visibilitychange", tell);
  };
}
