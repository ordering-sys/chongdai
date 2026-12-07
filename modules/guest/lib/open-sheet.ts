/** Window event a layout fires to open the guest shell's RSVP or gift sheet. */
export const OPEN_SHEET_EVENT = "chongdai:open-sheet";

export type GuestSheet = "rsvp" | "gift";

/** Open the RSVP or gift sheet (handled by GuestShell). Client-side only. */
export function openGuestSheet(which: GuestSheet) {
  window.dispatchEvent(new CustomEvent<GuestSheet>(OPEN_SHEET_EVENT, { detail: which }));
}
