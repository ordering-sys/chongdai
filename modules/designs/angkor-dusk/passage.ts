/** A walk from one photograph to the next, and the stand before the first walk, as shares of one photograph's part. */
export const STAND = 0.38, WALK = 0.44;

/** The whole walk through `n` photographs in parts, and how many screens the scene is long. Many photographs go by faster. */
export function passage(n: number) {
  const total = STAND + n - 1 + 0.12, each = n > 6 ? Math.max(0.6, 5.4 / n) : 0.95;
  return { total, screens: 1 + total * each };
}
