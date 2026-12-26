import type { ReactNode } from "react";

/**
 * Golden Harvest's icons: one 24 px grid, one 1.6 px line with rounded ends, like a cut stalk.
 * Where two lines meet, one passes over and the other stops short on both sides of it, as in
 * weaving. Made for 20 to 24 px. Always decorative; the control they sit in carries the words.
 */
export type IconProps = { size?: number; className?: string };

function Line({ size = 24, className, children }: IconProps & { children: ReactNode }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      {children}
    </svg>
  );
}

/** The frame on its cords: the first screen. */
export const FrameIcon = (p: IconProps) => <Line {...p}><path d="M8.2 6.2 9.6 2.8M15.8 6.2l-1.4-3.4M4.4 8.2h11.2M19.6 10v10.4M17.8 8.2h1.8M4.4 10v9.2M4.4 21.2h13.4M8.6 12.2h6.8v5.2H8.6z" /></Line>;
/** A stem with its nodes: the programme. */
export const StemIcon = (p: IconProps) => <Line {...p}><path d="M6.4 2.8v3.4M6.4 9.4v5.2M6.4 17.8v3.4M4 7.8h4.8M4 16.2h4.8M12.4 7.8h8M12.4 16.2h8" /></Line>;
/** Strips over and under: the photographs. */
export const MatIcon = (p: IconProps) => <Line {...p}><path d="M8.6 3v3.2M8.6 9.8V21M15.4 3v11.2M15.4 17.8V21M3 8h9.2M18 8h3M3 16h2.8M11.6 16H21" /></Line>;
export const PinIcon = (p: IconProps) => <Line {...p}><path d="M12 21.2c-4.4-4.4-6.6-8-6.6-11.2a6.6 6.6 0 0 1 13.2 0c0 3.2-2.2 6.8-6.6 11.2z" /><circle cx="12" cy="10" r="2.3" /></Line>;
export const GiftIcon = (p: IconProps) => <Line {...p}><path d="M4 8.6h5.8M14.2 8.6H20v3.6h-5.8M9.8 12.2H4V8.6M5.4 14.6v5.6h4.4M14.2 20.2h4.4v-5.6M12 8.4v11.8" /><path d="M12 8.2C9.6 7.8 7.4 6.6 7.8 4.8c.4-1.7 3.4-1.2 4.2 3.4.8-4.6 3.8-5.1 4.2-3.4.4 1.8-1.8 3-4.2 3.4z" /></Line>;
/** A folded letter. */
export const ReplyIcon = (p: IconProps) => <Line {...p}><path d="M3.8 8.6v9.8h16.4V8.6M3.8 5.8l8.2 6.8 8.2-6.8M7 5.6h10" /></Line>;
export const CalendarIcon = (p: IconProps) => <Line {...p}><path d="M4.2 6.2h1.6M10.6 6.2h2.8M18.2 6.2h1.6v13.6H4.2V6.2M8.2 3.4v5.2M15.8 3.4v5.2M4.2 11.6h15.6M12 14.2v3M10.5 15.7h3" /></Line>;
export const ClockIcon = (p: IconProps) => <Line {...p}><circle cx="12" cy="12" r="8.6" /><path d="M12 7v5l3.4 2" /></Line>;
export const DirectionsIcon = (p: IconProps) => <Line {...p}><path d="M5.6 20.6v-7.4a3 3 0 0 1 3-3h9.2M14.6 6.2l4.2 4-4.2 4M5.6 3.4v3.8" /></Line>;
export const ZoomIcon = ({ out, ...p }: IconProps & { out?: boolean }) => <Line {...p}><circle cx="10.6" cy="10.6" r="6.4" /><path d="m15.6 15.6 4.8 4.8M7.9 10.6h5.4" />{!out && <path d="M10.6 7.9v5.4" />}</Line>;
export const ChevronIcon = ({ dir, ...p }: IconProps & { dir: "left" | "right" }) => <Line {...p}><path d={dir === "left" ? "m14.8 5.4-6.6 6.6 6.6 6.6" : "m9.2 5.4 6.6 6.6-6.6 6.6"} /></Line>;
export const CloseIcon = (p: IconProps) => <Line {...p}><path d="m6 6 12 12M18 6l-4 4M10 14l-4 4" /></Line>;
/** Two rings, one through the other. */
export const RingsIcon = (p: IconProps) => <Line {...p}><path d="M13.1 8.7a5.8 5.8 0 1 0 1.2 5.9" /><path d="M10.7 14.6a5.8 5.8 0 1 0 .3-5.4" /></Line>;
/** A photograph that can't be shown. */
export const MissingIcon = (p: IconProps) => <Line {...p}><path d="M4.2 4.2h15.6v15.6H4.2z" /><path d="m9 9 6 6M15 9l-2 2M11 13l-2 2" /></Line>;
export const TapIcon = (p: IconProps) => <Line {...p}><path d="M3.4 17.2h17.2M7 13.6a5 5 0 0 1 10 0M12 3.2v2.6M4.9 6.3l1.8 1.8M19.1 6.3l-1.8 1.8M7.6 20.8h8.8" /></Line>;

/** The music button's face. It shows what a tap will do. */
export const PlayIcon = ({ playing, size = 20 }: { playing: boolean; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden>
    <path d={playing ? "M7.4 5.6H10v12.8H7.4zM14 5.6h2.6v12.8H14z" : "M8.6 5.4v13.2L18.8 12z"} />
  </svg>
);
