/** The dial's arithmetic. A place is a photograph's index, with fractions while the ring turns; one detent is an eighth of a turn. */
export const DETENTS = 8;
export const DEGREES = 360 / DETENTS;

/** The short way from one angle to another, across the wrap at 360: -180 to 180. */
export const between = (from: number, to: number) => ((((to - from + 180) % 360) + 360) % 360) - 180;

/** The angle of a point seen from the middle, clockwise from twelve o'clock. */
export const angleAt = (dx: number, dy: number) => (Math.atan2(dx, -dy) * 180) / Math.PI;

/** Where the ring rests when it is let go. */
export const settle = (place: number, last: number) => Math.min(last, Math.max(0, Math.round(place)));

/**
 * The photograph a detent carries, or null for an empty one. An album longer than the ring
 * runs over it like a belt: each detent shows the photo nearest to the pointer, so numbers
 * change only at the far side, never where the guest is looking.
 */
export function photoAt(detent: number, aim: number, last: number) {
  const ahead = (((detent - aim) % DETENTS) + DETENTS) % DETENTS, on = aim + ahead, back = on - DETENTS;
  const [first, second] = ahead <= DETENTS / 2 ? [on, back] : [back, on];
  const there = (i: number) => i >= 0 && i <= last;
  return there(first) ? first : there(second) ? second : null;
}
