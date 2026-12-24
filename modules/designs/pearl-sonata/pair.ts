/** The left or the right half of the locket. */
export type Side = 0 | 1;
/** What is in each half: a photograph's place in the list, or null for an engraved plate. */
export type Pair = [number | null, number | null];

/** The host's photographs two at a time, in their own order. An odd last one stands opposite the engraving. */
const block = (b: number, n: number): Pair => [b * 2 < n ? b * 2 : null, b * 2 + 1 < n ? b * 2 + 1 : null];

/** The pair somebody has picked, by the photos' ids, as places in today's list. A photo that is gone gives its side to the first one not shown yet. */
export function pairIn(ids: string[], picked: [string | null, string | null] | null): Pair {
  if (!picked) return block(0, ids.length);
  const found: Pair = [null, null];
  picked.forEach((id, side) => { const at = id === null ? -1 : ids.indexOf(id); if (at >= 0) found[side] = at; });
  picked.forEach((id, side) => {
    // One added opposite the engraving of a single photograph takes that place too.
    if (found[side] !== null || (id === null && ids.length % 2 === 1)) return;
    const free = ids.findIndex((_, i) => !found.includes(i));
    if (free >= 0) found[side] = free;
  });
  return found[0] === null && found[1] === null ? block(0, ids.length) : found;
}

/** The two after, or before, the ones being looked at, round and round. A pair the guest has made counts from its left photograph. */
export function turnPair(pair: Pair, step: 1 | -1, n: number): Pair {
  const blocks = Math.ceil(n / 2);
  if (!blocks) return pair;
  return block((Math.floor((pair[0] ?? pair[1] ?? 0) / 2) + step + blocks) % blocks, n);
}
