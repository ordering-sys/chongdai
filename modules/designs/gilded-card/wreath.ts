/**
 * The rumdul wreath and its gold arch, shared by the doors (./carving) and the
 * opening shot behind them (./hero), so the doors carry the same frame the
 * photo stands in: when they swing open, the photo is found in the same place.
 */

/** Rumdul round the arch: one photograph of the real flower, cut out and arranged (3 : 4, 1080 x 1440, empty in the middle). See README. */
export const WREATH = "/templates/gilded-card/rumdul-frame.webp";

/** Where the arch stands inside the wreath, in % of it. The art was arranged on this very arch, so change them together. */
export const PHOTO = { left: "17%", right: "17%", top: "12%", bottom: "7%" };

/** The arch's height for a width of 100. */
export const ARCH_H = 163.6;
/** The arch's outline in a 100 x ARCH_H box: up the left side, over the top in a half circle, down the right, along the foot. */
export const ARCH_PATH = `M0 ${ARCH_H}V50A50 50 0 0 1 100 50V${ARCH_H}Z`;
export const INNER_PATH = `M4 ${ARCH_H - 4}V50A46 46 0 0 1 96 50V${ARCH_H - 4}Z`;

/**
 * The wreath's width on the page: most of the column, but short enough on a
 * low screen to leave room for the title under it (the opening) or the plaque
 * over its foot (the doors).
 */
export const WREATH_WIDTH = "min(88%, calc((100svh - 320px) * 0.75))";

/** The opening's gilt for the arch line: bright where the light falls, a deep fold, light again. */
export const ARCH_GILT: [number, string][] = [[0, "#F7E8B8"], [0.35, "#C9A24B"], [0.6, "#7E6124"], [1, "#D9B868"]];
