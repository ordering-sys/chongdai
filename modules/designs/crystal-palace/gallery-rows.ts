/** A row of the wall: two photographs side by side, one across the whole wall, or one upright between two mirrors. */
export type Row = { at: number; size: number; kind: "pair" | "wide" | "mirrors"; ratios: number[]; sum: number };

/** The narrow index has six panes in a row; an invitation never has more photos than that today. */
export const THUMBS_PER_ROW = 6;

const off = (a: number, b: number) => Math.abs(Math.log(a / b));

/**
 * Breaks the photos into rows, in their own order. `ratios` are width over height
 * (undefined until a photo has loaded). Photos in a pair share one height, so both
 * keep their shape; the breaks chosen are those with the most even row heights.
 * It works six photos at a time, once all six are known, so a wall settles once and
 * the rows above a guest never move again.
 */
export function rowsOf(ratios: (number | undefined)[], guess: number): Row[] {
  const rows: Row[] = [];
  for (let start = 0; start < ratios.length; start += 6) {
    const part = ratios.slice(start, start + 6);
    const known = part.every((r) => r !== undefined);
    // Very tall and very long pictures are trimmed a little on the wall; opened, they are whole.
    const r = part.map((v) => (known ? Math.min(3.6, Math.max(0.6, v!)) : guess));
    const best = [0], from = [0];
    for (let end = 1; end <= r.length; end++) {
      const last = r[end - 1];
      const alone = best[end - 1] + (last > 1.15 ? 0.3 + 0.06 * (end - 1) + off(last, 1.7) / 2 : 1 + 0.02 * end);
      const sum = end > 1 ? r[end - 2] + last : 0;
      const paired = end > 1 ? best[end - 2] + off(sum, 1.7) + (sum > 3.4 ? 1.5 : sum > 2.5 ? 0.3 : 0) : Infinity;
      best[end] = Math.min(alone, paired);
      from[end] = paired < alone ? 2 : 1;
    }
    const found: Row[] = [];
    for (let end = r.length; end > 0; end -= from[end]) {
      const size = from[end], own = r.slice(end - size, end);
      found.unshift({ at: start + end - size, size, kind: size === 2 ? "pair" : own[0] > 1.15 ? "wide" : "mirrors", ratios: own, sum: own.reduce((a, b) => a + b, 0) });
    }
    rows.push(...found);
  }
  return rows;
}
