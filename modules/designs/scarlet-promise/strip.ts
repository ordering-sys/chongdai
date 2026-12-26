/**
 * The painted handscroll's measures: where each mounted photograph lies along the painting.
 * All of it is worked out from the window's size and the photographs' own shapes, so nothing
 * is cropped and nothing is guessed. Pure functions, in CSS pixels.
 */

/** One length of the landscape as it is painted (public/templates/scarlet-promise/ink-1..4.webp, end to end; it joins itself). */
export const PAINTED = { width: 5120, height: 960, parts: 4 };

/** How wide a photograph is allowed to be for its height until it has loaded and says so itself. */
const UNKNOWN = 4 / 5;

export type Mount = { width: number; height: number; middle: number };
export type Strip = { mounts: Mount[]; length: number; lead: number };

/** `ratios`: width over height of every photograph, 0 or undefined while it isn't known. */
export function layOut(view: { width: number; height: number }, ratios: (number | undefined)[]): Strip {
  const wide = view.width >= 700;
  const most = { width: view.width * (wide ? 0.6 : 0.74), height: view.height * (wide ? 0.68 : 0.66) };
  const gap = view.width * (wide ? 0.115 : 0.27);
  // The painting begins before the first photograph, so a pull the wrong way still shows paper.
  const lead = view.width;
  const mounts: Mount[] = [];
  let x = lead;
  ratios.forEach((r, i) => {
    const ratio = Math.min(3.4, Math.max(0.42, r || UNKNOWN));
    const width = Math.min(most.width, most.height * ratio), height = width / ratio;
    if (i) x += mounts[i - 1].width / 2 + gap + width / 2;
    mounts.push({ width, height, middle: x });
  });
  return { mounts, length: x + view.width, lead };
}

/** The strip's place when photograph `i` is in the middle of the window. */
export const placeOf = (strip: Strip, i: number, view: number) => view / 2 - (strip.mounts[i]?.middle ?? strip.lead);

/** The strip's place while it is pulled `by` pixels from `from`: free between the two ends, and heavier and heavier past them. */
export function pulled(strip: Strip, from: number, by: number, view: number) {
  const first = placeOf(strip, 0, view), last = placeOf(strip, strip.mounts.length - 1, view), at = from + by;
  const past = (d: number) => (d * 90) / (d + 180);
  if (at > first) return first + past(at - first);
  if (at < last) return last - past(last - at);
  return at;
}

/** Which photograph a pull that ends here goes to: a short one goes back, a deliberate or a quick one goes on by one. `speed` in px per ms. */
export function settleAt(index: number, count: number, by: number, speed: number, width: number) {
  const far = Math.min(84, width * 0.2), quick = Math.abs(speed) > 0.3 && Math.abs(by) > 26 && Math.sign(speed) === Math.sign(by);
  if (Math.abs(by) < far && !quick) return index;
  return Math.min(count - 1, Math.max(0, index - Math.sign(by)));
}

/** The middle of the painted river at `x`, in the painting's own pixels: the same line the picture was painted along. */
const river = (x: number) => 806 + 34 * Math.sin((x / PAINTED.width) * 2 * Math.PI * 3 + 0.6) + 14 * Math.sin((x / PAINTED.width) * 2 * Math.PI * 7 + 2);
/** The river's line as an SVG path over `length` pixels of a strip `height` high. */
export function riverPath(length: number, height: number) {
  const k = height / PAINTED.height, step = 34;
  let d = "";
  for (let x = 0; x <= length + step; x += step) d += `${x ? "L" : "M"}${x.toFixed(0)} ${(river(x / k) * k).toFixed(1)}`;
  return d;
}
