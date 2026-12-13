/** Lotus ornament. Invitation artwork only, never host-app chrome. */
export function Lotus({ size = 28, color, strokeWidth = 1.4 }: { size?: number; color?: string; strokeWidth?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color ?? "currentColor"} strokeWidth={strokeWidth} aria-hidden>
      <path d="M12 3c2 3 2 6 0 9-2-3-2-6 0-9z" />
      <path d="M12 12c3-2 6-2 8 0-3 2-6 2-8 0z" />
      <path d="M12 12c-3-2-6-2-8 0 3 2 6 2 8 0z" />
    </svg>
  );
}
