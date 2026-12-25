import type { ReactNode } from "react";

/**
 * Emerald Dynasty's icons: one 24 px grid, a 1.5 px line with square-cut joins like an
 * engraver's, and the seal's circle with its small index mark where a thing belongs to the
 * dial. Made for 20 to 24 px. Always decorative; the control they sit in carries the words.
 */
export type IconProps = { size?: number; className?: string };

function Line({ size = 24, className, children }: IconProps & { children: ReactNode }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="miter" aria-hidden className={className}>
      {children}
    </svg>
  );
}
/** The seal's own mark: a small lozenge. */
const Mark = ({ x, y, r = 1.9 }: { x: number; y: number; r?: number }) => <path d={`M${x} ${y - r}l${r} ${r}-${r} ${r}-${r}-${r}z`} fill="currentColor" stroke="none" />;

/** The seal: the first screen. */
export const SealIcon = (p: IconProps) => <Line {...p}><circle cx="12" cy="12" r="8.7" /><circle cx="12" cy="12" r="5.4" /><Mark x={12} y={12} r={2.2} /><path d="M12 3.3v3.3" /></Line>;
/** Markers on their inlay: the programme. */
export const ProgrammeIcon = (p: IconProps) => <Line {...p}><path d="M6 3.2v2.4M6 10v4M6 18.4v2.4M11.4 7.8h8.8M11.4 16.2h8.8" /><circle cx="6" cy="7.8" r="2.2" /><circle cx="6" cy="16.2" r="2.2" /></Line>;
/** The dial with its pointer: the photographs. */
export const DialIcon = (p: IconProps) => <Line {...p}><circle cx="12" cy="13" r="7.8" /><circle cx="12" cy="13" r="3.2" /><path d="M12 2.4 9.9 5.6h4.2z" fill="currentColor" stroke="none" /><path d="M19.8 13h-1.6M4.2 13h1.6M12 20.8v-1.6M17.5 18.5l-1.1-1.1M6.5 18.5l1.1-1.1" /></Line>;
/** Turning the dial, either way. */
export const PinIcon = (p: IconProps) => <Line {...p}><path d="M12 21.2c-4.4-4.5-6.6-8.1-6.6-11.2a6.6 6.6 0 0 1 13.2 0c0 3.1-2.2 6.7-6.6 11.2z" /><Mark x={12} y={10} r={2.6} /></Line>;
export const GiftIcon = (p: IconProps) => <Line {...p}><path d="M3.8 8.6h16.4v3.6H3.8zM5.2 12.2v7.6h13.6v-7.6M12 8.6v11.2" /><path d="M12 8.4 8.2 3.8 6.4 6.6zM12 8.4l3.8-4.6 1.8 2.8z" /></Line>;
/** A reply card, sealed. */
export const ReplyIcon = (p: IconProps) => <Line {...p}><path d="M3.6 5.8h16.8v13H3.6zM3.8 6l8.2 6.6L20.2 6" /><Mark x={12} y={15.6} r={1.8} /></Line>;
export const CalendarIcon = (p: IconProps) => <Line {...p}><path d="M4.4 6h15.2v14H4.4zM4.4 10.4h15.2M8.4 3.4v4.2M15.6 3.4v4.2" /><Mark x={12} y={15.2} r={2.1} /></Line>;
export const ClockIcon = (p: IconProps) => <Line {...p}><circle cx="12" cy="12" r="8.6" /><path d="M12 6.8V12l3.6 2.2" /></Line>;
export const DirectionsIcon = (p: IconProps) => <Line {...p}><path d="M6 18v-7.6h12.6M14.8 6.4l4 4-4 4" /><Mark x={6} y={20} r={2} /></Line>;
/** Every photograph at once. */
export const IndexIcon = (p: IconProps) => <Line {...p}><path d="M4 4.4h6.4v6.4H4zM13.6 4.4H20v6.4h-6.4zM4 13.8h6.4v6.4H4zM13.6 13.8H20v6.4h-6.4z" /></Line>;
export const EnlargeIcon = (p: IconProps) => <Line {...p}><path d="M4.2 9.4V4.4h5M19.8 9.4V4.4h-5M4.2 14.6v5h5M19.8 14.6v5h-5" /><Mark x={12} y={12} r={2.2} /></Line>;
export const ZoomIcon = ({ out, ...p }: IconProps & { out?: boolean }) => <Line {...p}><circle cx="10.6" cy="10.6" r="6.4" /><path d="m15.4 15.4 5 5M7.8 10.6h5.6" />{!out && <path d="M10.6 7.8v5.6" />}</Line>;
export const ChevronIcon = ({ dir, ...p }: IconProps & { dir: "left" | "right" | "down" }) => <Line {...p}><path d={dir === "left" ? "m14.8 5.2-6.8 6.8 6.8 6.8" : dir === "right" ? "m9.2 5.2 6.8 6.8-6.8 6.8" : "m5.2 9.2 6.8 6.8 6.8-6.8"} /></Line>;
export const CloseIcon = (p: IconProps) => <Line {...p}><path d="m6 6 12 12M18 6 6 18" /></Line>;
/** Two rings, joined. */
export const RingsIcon = (p: IconProps) => <Line {...p}><circle cx="8.8" cy="13.4" r="5.8" /><path d="M12.4 8.8a5.8 5.8 0 1 1-.6 8.8" /><Mark x={8.8} y={5.4} r={2.1} /></Line>;
/** A photograph that can't be shown. */
export const MissingIcon = (p: IconProps) => <Line {...p}><circle cx="12" cy="12" r="8.6" /><path d="m9 9 6 6M15 9l-6 6" /></Line>;

/** The music button's face. It shows what a tap will do. */
export const PlayIcon = ({ playing, size = 20 }: { playing: boolean; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d={playing ? "M7 5h3.4v14H7zM13.6 5H17v14h-3.4z" : "M8 4.4v15.2L19.6 12z"} />
  </svg>
);
