/** Window event a design's doors fire to end the opening now (a guest who taps again doesn't want to wait). */
export const SKIP_OPENING_EVENT = "chongdai:skip-opening";

/** Open the invitation at once (handled by GuestShell while the doors are opening). Client-side only. */
export function skipOpening() {
  window.dispatchEvent(new Event(SKIP_OPENING_EVENT));
}
