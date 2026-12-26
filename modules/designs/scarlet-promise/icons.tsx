import type { ReactNode } from "react";

/**
 * Scarlet Promise's icons: one 24 px grid and a 1.6 px round line, drawn from two things in
 * the design, the wall's round opening and the scroll's rod with its two caps. Made for 20 to
 * 24 px. Always decorative; the control they sit in carries the words.
 */
export type IconProps = { size?: number; className?: string };

function Line({ size = 24, className, children }: IconProps & { children: ReactNode }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      {children}
    </svg>
  );
}
const Dot = ({ x, y, r = 1.5 }: { x: number; y: number; r?: number }) => <circle cx={x} cy={y} r={r} fill="currentColor" stroke="none" />;

/** The round gate in its wall: the first screen. */
export const GateIcon = (p: IconProps) => <Line {...p}><circle cx="12" cy="11.4" r="6.6" /><path d="M3.4 20.4h17.2M8.6 17.2c.7-2.3 1.8-3.8 3.4-4.6 1.6.8 2.7 2.3 3.4 4.6" /></Line>;
/** Markers on their thread: the programme. */
export const ProgrammeIcon = (p: IconProps) => <Line {...p}><path d="M6 3v2.7M6 9.9v4.2M6 18.3V21M11.6 7.8h8.6M11.6 16.2h8.6" /><circle cx="6" cy="7.8" r="2.1" /><circle cx="6" cy="16.2" r="2.1" /></Line>;
/** A painting between its two rollers: the photographs. */
export const HandscrollIcon = (p: IconProps) => <Line {...p}><path d="M5 5.6v12.8M19 5.6v12.8M5 7.2h14M5 16.8h14" /><path d="m7.6 14.6 3-3.6 2.1 2.2 1.6-1.6 2.1 3" /><Dot x={5} y={4} r={1.6} /><Dot x={5} y={20} r={1.6} /><Dot x={19} y={4} r={1.6} /><Dot x={19} y={20} r={1.6} /></Line>;
/** Pulling the painting out from its roller. */
export const UnrollIcon = (p: IconProps) => <Line {...p}><path d="M18.4 4.6v14.8M18.4 7.4H9.6M18.4 16.6H9.6" /><path d="M8 12H3M5.4 9.4 2.8 12l2.6 2.6" /><Dot x={18.4} y={3.4} r={1.6} /><Dot x={18.4} y={20.6} r={1.6} /></Line>;
/** The tied cord: what opens the scroll. */
export const TieIcon = (p: IconProps) => <Line {...p}><path d="M12 10.4C9.6 6.2 4.4 5.6 4 8.6s4.4 4 8 1.8c2.4-4.2 7.6-4.8 8-1.8s-4.4 4-8 1.8z" /><path d="M11.4 11.6 8.6 19M12.6 11.6l2.8 7.4" /></Line>;
export const PinIcon = (p: IconProps) => <Line {...p}><path d="M12 21.2c-4.4-4.4-6.7-8-6.7-11.3a6.7 6.7 0 0 1 13.4 0c0 3.3-2.3 6.9-6.7 11.3z" /><circle cx="12" cy="9.9" r="3" /></Line>;
export const GiftIcon = (p: IconProps) => <Line {...p}><path d="M5 4.4h14v15.2H5zM5 9.2h14" /><path d="M12 9.2v4.2" /><circle cx="12" cy="14.9" r="1.6" /></Line>;
/** A reply card with its binding. */
export const ReplyIcon = (p: IconProps) => <Line {...p}><path d="M3.8 5.4h16.4v13.2H3.8zM7.4 5.4v13.2M10.8 9.6h6M10.8 13.2h4" /><Dot x={18} y={16.2} r={1.2} /></Line>;
export const CalendarIcon = (p: IconProps) => <Line {...p}><path d="M4.4 6.2h15.2v13.6H4.4zM4.4 10.4h15.2M8.4 3.8v4M15.6 3.8v4" /><circle cx="12" cy="15" r="1.9" /></Line>;
export const ClockIcon = (p: IconProps) => <Line {...p}><circle cx="12" cy="12" r="8.4" /><path d="M12 7v5l3.4 2" /></Line>;
export const DirectionsIcon = (p: IconProps) => <Line {...p}><circle cx="6" cy="18.4" r="2" /><path d="M6 16.2v-3.4c0-1.8 1-2.8 2.8-2.8h10M15.4 6.4 19 10l-3.6 3.6" /></Line>;
/** Every photograph at once. */
export const IndexIcon = (p: IconProps) => <Line {...p}><path d="M4.4 4.6h6v6h-6zM13.6 4.6h6v6h-6zM4.4 13.6h6v6h-6zM13.6 13.6h6v6h-6z" /></Line>;
export const EnlargeIcon = (p: IconProps) => <Line {...p}><path d="M4.4 9V4.4H9M19.6 9V4.4H15M4.4 15v4.6H9M19.6 15v4.6H15" /><circle cx="12" cy="12" r="2" /></Line>;
export const ZoomIcon = ({ out, ...p }: IconProps & { out?: boolean }) => <Line {...p}><circle cx="10.6" cy="10.6" r="6.4" /><path d="m15.4 15.4 5 5M7.8 10.6h5.6" />{!out && <path d="M10.6 7.8v5.6" />}</Line>;
export const ChevronIcon = ({ dir, ...p }: IconProps & { dir: "left" | "right" }) => <Line {...p}><path d={dir === "left" ? "m14.8 5.2-6.8 6.8 6.8 6.8" : "m9.2 5.2 6.8 6.8-6.8 6.8"} /></Line>;
export const CloseIcon = (p: IconProps) => <Line {...p}><path d="m6 6 12 12M18 6 6 18" /></Line>;
/** Two rings, joined. */
export const RingsIcon = (p: IconProps) => <Line {...p}><circle cx="8.8" cy="12.6" r="5.8" /><path d="M12.4 8a5.8 5.8 0 1 1-.6 8.8" /></Line>;
/** A photograph that can't be shown. */
export const MissingIcon = (p: IconProps) => <Line {...p}><path d="M4.4 5.4h15.2v13.2H4.4zM9.4 9.4l5.2 5.2M14.6 9.4l-5.2 5.2" /></Line>;

/** The music button's face. It shows what a tap will do. */
export const PlayIcon = ({ playing, size = 20 }: { playing: boolean; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    {playing ? <><rect x="6.6" y="5" width="3.8" height="14" rx="1" /><rect x="13.6" y="5" width="3.8" height="14" rx="1" /></> : <path d="M8.2 5.1c0-.8.8-1.2 1.5-.8l10 6.8c.6.4.6 1.3 0 1.7l-10 6.8c-.7.5-1.5 0-1.5-.8z" />}
  </svg>
);
