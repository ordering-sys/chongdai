/**
 * The rumdul wreath and its gold arch, shared by the doors (./carving) and the
 * opening shot behind them (./hero), so the doors carry the same frame the
 * photo stands in: when they swing open, the photo is found in the same place.
 */

/**
 * Gilded Card's own flower, rumdul (Sphaerocoryne affinis, Cambodia's national flower), as a frame
 * of fresh sprays round an arch (Canva art, 3 : 4, empty in the middle).
 */
export const WREATH = "/templates/gilded-card/rumdul-frame.webp";

/** Where the arch sits inside the wreath, in % of it; the arch's height over its width is ARCH_H / 100. */
// The opening between the sprays sits a little right of centre in the art, so the arch does too.
export const PHOTO = { left: "23%", right: "17%", top: "15%", bottom: "8%" };
/** Where the arch's centre line is across the wreath (between PHOTO.left and PHOTO.right). */
export const ARCH_CENTRE = 0.53;

export const ARCH_H = 171;
/** The arch's outline in a 100 × ARCH_H box: up the left side, over the top in a half circle, down the right, along the foot. */
export const ARCH_PATH = `M0 ${ARCH_H}V50A50 50 0 0 1 100 50V${ARCH_H}Z`;
export const INNER_PATH = `M4 ${ARCH_H - 4}V50A46 46 0 0 1 96 50V${ARCH_H - 4}Z`;

/** Points of light that twinkle in the flowers (x %, y %, extra delay in s); fixed, so the server and browser agree. */
export const TWINKLES: [number, number, number][] = [[18, 14, 0], [80, 20, 1.3], [50, 4, 2.1], [10, 52, 0.7], [90, 60, 1.8], [22, 86, 2.6]];

/**
 * The wreath's width on the page: most of the column, but short enough on a
 * low screen to leave room for the title under it (the opening) or the plaque
 * over its foot (the doors).
 */
export const WREATH_WIDTH = "min(88%, calc((100svh - 320px) * 0.75))";

/** The opening's gilt for the arch line: bright where the light falls, a deep fold, light again. */
export const ARCH_GILT: [number, string][] = [[0, "#F7E8B8"], [0.35, "#C9A24B"], [0.6, "#7E6124"], [1, "#D9B868"]];
