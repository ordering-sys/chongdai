/**
 * The star chart of the photographs. A sky map holds up to six stars, on a path set by
 * how many there are, in a box of 340 x 200. The closest two stars are 85 units apart,
 * so their buttons (44 px and more) never touch, even on a 320 px phone.
 */
export const CHART = { w: 340, h: 200 } as const;
export const PER_MAP = 6;

export type Point = readonly [number, number];

const PATHS: Record<number, readonly Point[]> = {
  1: [[170, 100]],
  // The two stars of the opening, where they wait on the cover: one high on the left, one low on the right.
  2: [[84, 58], [256, 140]],
  3: [[52, 132], [170, 48], [288, 122]],
  4: [[40, 60], [122, 144], [206, 52], [298, 128]],
  5: [[36, 138], [92, 50], [160, 112], [226, 38], [304, 116]],
  6: [[30, 128], [80, 46], [146, 108], [204, 34], [262, 98], [310, 168]],
};

/** The full six-star shape. It is also what the opening draws round the couple. */
export const SIGNATURE = PATHS[6];

/** The stars of map `map`. Every second map is turned over, so neighbours are not the same sky. */
export function starsOf(map: number, count: number): Point[] {
  const path = PATHS[Math.min(PER_MAP, Math.max(1, count))];
  return map % 2 ? path.map(([x, y]) => [x, CHART.h - y] as const) : [...path];
}

/** How many photos map `map` holds, of `total`. */
export const countOf = (map: number, total: number) => Math.min(PER_MAP, total - map * PER_MAP);
export const mapOf = (index: number) => Math.floor(index / PER_MAP);

/** Far stars: small, dim and never a button. Fixed, so the server and the browser draw the same sky. */
export const FAR_STARS: readonly (readonly [number, number, number])[] = [
  [14, 24, 0.9], [52, 88, 0.7], [118, 18, 1.1], [112, 172, 0.8], [172, 66, 0.7], [178, 158, 1.1], [236, 142, 0.8], [246, 14, 0.9], [300, 44, 1.1], [328, 92, 0.7], [18, 176, 1.1], [66, 186, 0.7], [288, 190, 0.8], [326, 18, 0.8],
];
