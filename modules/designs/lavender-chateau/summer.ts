import type { LinenHandle } from "./Linen";

/** How long the breeze takes (ms). */
const BREEZE = 900;

/**
 * "The Scent of Summer": when the guest comes back into the room (./flight.ts says when,
 * once per return), the sun crosses the sill, the linen lifts and one floret drifts past
 * the edge of the frame. It touches nothing else: not the music, the photographs or focus.
 */
export function summer(room: HTMLElement, linen: LinenHandle | null) {
  linen?.lift(BREEZE);
  const beam = room.querySelector(".lc-beam > i"), floret = room.querySelector(".lc-floret");
  const at = (x: number, y: number) => `calc(var(--q) * ${x}) calc(var(--q) * ${y})`;
  beam?.animate([{ opacity: 0, translate: "-150%" }, { opacity: 1, offset: 0.2 }, { opacity: 1, offset: 0.7 }, { opacity: 0, translate: "150%" }], { duration: BREEZE, easing: "cubic-bezier(0.4, 0.1, 0.4, 1)", id: "lc-summer" });
  floret?.animate([{ opacity: 0, translate: at(30, 0), rotate: "0deg" }, { opacity: 1, offset: 0.15 }, { opacity: 1, offset: 0.75 }, { opacity: 0, translate: at(150, 430), rotate: "190deg" }], { duration: BREEZE, easing: "linear" });
}
