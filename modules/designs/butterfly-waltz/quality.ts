/** A phone or a line that should be spared: fewer paper butterflies and no falling petals. Everything that can be read or tapped stays. */
export function spare() {
  const n = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean; effectiveType?: string } };
  return !!n.connection?.saveData || /(^|-)2g$/.test(n.connection?.effectiveType ?? "") || (n.deviceMemory ?? 8) <= 2 || (n.hardwareConcurrency || 8) <= 2;
}
