/** A phone or a line that should be spared: the views are fetched only when near, and no rain running down the glass. Everything that can be read or tapped stays. */
export function spare() {
  const n = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean; effectiveType?: string } };
  return !!n.connection?.saveData || /(^|-)2g$/.test(n.connection?.effectiveType ?? "") || (n.deviceMemory ?? 8) <= 2 || (n.hardwareConcurrency || 8) <= 2;
}
