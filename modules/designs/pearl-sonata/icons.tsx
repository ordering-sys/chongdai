import type { ReactNode } from "react";

/**
 * Pearl Sonata's icons: one 24 px grid, a 1.5 px round line, and two shapes taken from the
 * jewellery: the oval of the locket and one small solid pearl. Made for 20 to 24 px. Always
 * decorative; the control they sit in carries the words.
 */
export type IconProps = { size?: number; className?: string };

function Line({ size = 24, className, children }: IconProps & { children: ReactNode }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      {children}
    </svg>
  );
}
const Pearl = ({ x, y, r = 1.6 }: { x: number; y: number; r?: number }) => <circle cx={x} cy={y} r={r} fill="currentColor" stroke="none" />;

/** The jewellery case with its lid tipped back: the first screen. */
export const CaseIcon = (p: IconProps) => <Line {...p}><path d="M4 11.4h16v7.2a1.4 1.4 0 0 1-1.4 1.4H5.4A1.4 1.4 0 0 1 4 18.6zM5 11.4 6.9 4.6h10.2L19 11.4" /><Pearl x={12} y={14.4} /></Line>;
/** Pearls on their cord: the programme. */
export const StrandIcon = (p: IconProps) => <Line {...p}><path d="M5.6 3.4v17.2M11 6.8h9M11 12h6.4M11 17.2h9" /><Pearl x={5.6} y={6.8} r={2.1} /><Pearl x={5.6} y={12} r={2.1} /><Pearl x={5.6} y={17.2} r={2.1} /></Line>;
/** The open locket: the photographs. */
export const LocketIcon = (p: IconProps) => <Line {...p}><ellipse cx="7.1" cy="12.4" rx="4.3" ry="6" /><ellipse cx="16.9" cy="12.4" rx="4.3" ry="6" /><path d="M11.4 11h1.2M11.4 13.8h1.2" /><Pearl x={21.9} y={12.4} r={1.1} /></Line>;
export const PinIcon = (p: IconProps) => <Line {...p}><path d="M12 21.2c-4.4-4.5-6.6-8.1-6.6-11.2a6.6 6.6 0 0 1 13.2 0c0 3.1-2.2 6.7-6.6 11.2z" /><Pearl x={12} y={10} r={2.2} /></Line>;
export const GiftIcon = (p: IconProps) => <Line {...p}><path d="M4 9.2h16v3.3H4zM5.4 12.5v7.3h13.2v-7.3M12 9.2v10.6" /><path d="M12 9c-.7-3.6-5.2-5-5.2-2.6C6.8 8 9.2 9 12 9zM12 9c.7-3.6 5.2-5 5.2-2.6C17.2 8 14.8 9 12 9z" /></Line>;
/** A reply card with its seal. */
export const ReplyIcon = (p: IconProps) => <Line {...p}><path d="M3.8 6h16.4v13H3.8zM4.2 6.5 12 12.7l7.8-6.2" /><Pearl x={12} y={15.8} r={1.5} /></Line>;
export const CalendarIcon = (p: IconProps) => <Line {...p}><path d="M4.6 6.2h14.8v13.6H4.6zM4.6 10.4h14.8M8.6 3.6v4M15.4 3.6v4" /><Pearl x={12} y={15.1} r={1.8} /></Line>;
export const ClockIcon = (p: IconProps) => <Line {...p}><circle cx="12" cy="12" r="8.6" /><path d="M12 7v5.2l3.4 2" /></Line>;
export const DirectionsIcon = (p: IconProps) => <Line {...p}><path d="M6.2 18v-4.4c0-3 2-5 5-5h8M15.6 4.8l3.8 3.8-3.8 3.8" /><Pearl x={6.2} y={19.8} r={1.7} /></Line>;
/** The lid lifting off its case. */
export const OpenIcon = (p: IconProps) => <Line {...p}><path d="M4 13h16v5.6a1.4 1.4 0 0 1-1.4 1.4H5.4A1.4 1.4 0 0 1 4 18.6zM4.6 9.4 18.8 4.6" /><Pearl x={12} y={16.2} r={1.5} /></Line>;
/** One side of the locket chosen: that oval is full. */
export const SideIcon = ({ side, ...p }: IconProps & { side: "left" | "right" }) => (
  <Line {...p}>
    <ellipse cx="7.1" cy="12" rx="4.3" ry="6" fill={side === "left" ? "currentColor" : "none"} />
    <ellipse cx="16.9" cy="12" rx="4.3" ry="6" fill={side === "right" ? "currentColor" : "none"} />
  </Line>
);
export const SwapIcon = (p: IconProps) => <Line {...p}><path d="M4 8.6h14.6M15.4 5.2l3.4 3.4-3.4 3.4M20 15.4H5.4M8.6 12l-3.4 3.4 3.4 3.4" /></Line>;
/** Every photograph at once: a contact sheet. */
export const IndexIcon = (p: IconProps) => <Line {...p}><path d="M4 4.6h6.2v6.2H4zM13.8 4.6H20v6.2h-6.2zM4 13.6h6.2v6.2H4zM13.8 13.6H20v6.2h-6.2z" /></Line>;
export const EnlargeIcon = (p: IconProps) => <Line {...p}><path d="M4.2 9.2V4.6h4.6M19.8 9.2V4.6h-4.6M4.2 14.8v4.6h4.6M19.8 14.8v4.6h-4.6" /><ellipse cx="12" cy="12" rx="2.4" ry="3.2" /></Line>;
export const ZoomIcon = ({ out, ...p }: IconProps & { out?: boolean }) => <Line {...p}><circle cx="10.6" cy="10.6" r="6.4" /><path d="m15.4 15.4 5 5M7.8 10.6h5.6" />{!out && <path d="M10.6 7.8v5.6" />}</Line>;
export const ChevronIcon = ({ dir, ...p }: IconProps & { dir: "left" | "right" | "down" }) => <Line {...p}><path d={dir === "left" ? "m14.8 5.2-6.8 6.8 6.8 6.8" : dir === "right" ? "m9.2 5.2 6.8 6.8-6.8 6.8" : "m5.2 9.2 6.8 6.8 6.8-6.8"} /></Line>;
export const CloseIcon = (p: IconProps) => <Line {...p}><path d="m6 6 12 12M18 6 6 18" /></Line>;
export const CheckIcon = (p: IconProps) => <Line {...p}><path d="m5 12.6 4.6 4.6L19.2 7" /></Line>;
/** Two rings, joined. */
export const RingsIcon = (p: IconProps) => <Line {...p}><circle cx="8.8" cy="13.6" r="5.8" /><path d="M12.4 9a5.8 5.8 0 1 1-.6 8.8" /><Pearl x={8.8} y={6} r={1.9} /></Line>;
/** A photograph that can't be shown: an empty oval. */
export const MissingIcon = (p: IconProps) => <Line {...p}><ellipse cx="12" cy="12" rx="6.4" ry="8.6" /><path d="m9.4 9.2 5.2 5.6M14.6 9.2l-5.2 5.6" /></Line>;

/** The music button's face. It shows what a tap will do. */
export const PlayIcon = ({ playing, size = 22 }: { playing: boolean; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" aria-hidden>
    <path d={playing ? "M7.6 5.6h2.6v12.8H7.6zM13.8 5.6h2.6v12.8h-2.6z" : "M8.4 5.2v13.6L18.8 12z"} />
  </svg>
);
