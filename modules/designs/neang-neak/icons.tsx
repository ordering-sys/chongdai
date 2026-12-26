import type { ReactNode } from "react";

/**
 * Neang Neak Legend's icons: one 24 px grid, one 1.6 px line with rounded ends, drawn as if in
 * fine gold wire, and a small pearl (a filled dot) wherever a wire ends or closes. Made for 20
 * to 24 px. Always decorative; the control they sit in carries the words.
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

/** The arch over the water, with its pearl: the first screen. */
export const ArchIcon = (p: IconProps) => <Line {...p}><path d="M5 20.4V11a7 7 0 0 1 4.2-6.400M19 20.400V11a7 7 0 0 0-4.2-6.400M8.6 20.400V11.600a3.4 3.4 0 0 1 6.8 0v8.800M3 20.400h18" /><Dot x={12} y={4.2} r={1.7} /></Line>;
/** An engraved tablet with a peaked head: the programme, and the calendar. */
export const TabletIcon = (p: IconProps) => <Line {...p}><path d="M5 20.600V7.800c2.6 0 4.6-1.2 7-4 2.4 2.8 4.4 4 7 4v12.800zM8.6 12.200h6.800M8.6 16h4.4" /><Dot x={12} y={8.4} r={1.2} /></Line>;
/** A floating lotus leaf: the photographs. */
export const LeafIcon = (p: IconProps) => <Line {...p}><path d="M12 12.2 14.2 5C18.4 5.5 21.2 8.4 21.2 12c0 4-4.1 7-9.2 7s-9.2-3-9.2-7 4.1-7.2 9.2-7.200zM12 12.200l-5.4-2.400M12 12.200l-3.6 3.600M12 12.200l4.8 2.8" /></Line>;
/** A pin that ends in a lotus bud round a pearl. */
export const PinIcon = (p: IconProps) => <Line {...p}><path d="M12 21.200c-1.2-3-2.6-4.2-4.6-5.800C5.6 14 4.8 12.2 5 9.800c1.6.1 2.7.6 3.6 1.500C8.9 8 10 5.2 12 3c2 2.2 3.1 5 3.4 8.3.9-.9 2-1.4 3.6-1.5.2 2.4-.6 4.2-2.4 5.6-2 1.6-3.4 2.8-4.6 5.800z" /><Dot x={12} y={11.8} r={1.8} /></Line>;
/** A jewellery box with a domed lid. */
export const GiftIcon = (p: IconProps) => <Line {...p}><path d="M4 12h16v8H4zM4 12c0-4 3.2-6.4 8-6.400s8 2.4 8 6.400M9.8 12v3h4.400v-3" /><Dot x={12} y={3.7} r={1.4} /></Line>;
/** A folded letter of silk, sealed. */
export const ReplyIcon = (p: IconProps) => <Line {...p}><path d="M3.6 6.800c2.8-1 5.6-1 8.4 0s5.6 1 8.4 0v11c-2.8 1-5.6 1-8.4 0s-5.6-1-8.4 0zM3.8 7.200l6.4 5.200M20.2 7.200l-6.4 5.2" /><Dot x={12} y={13.2} r={1.9} /></Line>;
export const CalendarIcon = TabletIcon;
export const ClockIcon = (p: IconProps) => <Line {...p}><circle cx="12" cy="12" r="8.6" /><path d="M12 7v5l3.4 2" /></Line>;
export const DirectionsIcon = (p: IconProps) => <Line {...p}><path d="M6 20.400v-6.800a3.4 3.4 0 0 1 3.4-3.400h8.400M14.6 6.200l4.2 4-4.2 4" /><Dot x={6} y={20.4} r={1.5} /></Line>;
export const ZoomIcon = ({ out, ...p }: IconProps & { out?: boolean }) => <Line {...p}><circle cx="10.6" cy="10.6" r="6.4" /><path d="m15.6 15.6 4.8 4.800M7.9 10.600h5.4" />{!out && <path d="M10.6 7.900v5.4" />}</Line>;
export const ChevronIcon = ({ dir, ...p }: IconProps & { dir: "left" | "right" }) => <Line {...p}><path d={dir === "left" ? "m14.8 5.4-6.6 6.6 6.6 6.6" : "m9.2 5.4 6.6 6.6-6.6 6.6"} /></Line>;
export const CloseIcon = (p: IconProps) => <Line {...p}><path d="m6 6 12 12M18 6 6 18" /></Line>;
/** Two rings, one through the other. */
export const RingsIcon = (p: IconProps) => <Line {...p}><path d="M13.1 8.700a5.8 5.8 0 1 0 1.2 5.9" /><path d="M10.7 14.600a5.8 5.8 0 1 0 .3-5.4" /></Line>;
/** A photograph that can't be shown. */
export const MissingIcon = (p: IconProps) => <Line {...p}><path d="M4.2 4.200h15.600v15.600H4.200z" /><path d="m9 9 6 6M15 9l-6 6" /></Line>;
/** A pearl giving light: tap to open. */
export const PearlIcon = (p: IconProps) => <Line {...p}><circle cx="12" cy="12.6" r="5" /><path d="M9.7 11.400a2.8 2.8 0 0 1 1.7-1.600M12 2.800v2M4.6 5.8 6 7.200M19.4 5.8 18 7.200M5 20.800c2.3-1 4.7-1 7 0s4.7 1 7 0" /></Line>;
/** A pearl on its way up out of the water: back to the top. */
export const RisingPearlIcon = (p: IconProps) => <Line {...p}><circle cx="12" cy="7.8" r="4" /><path d="M12 21v-5.600M9.4 17.600l2.6-2.6 2.6 2.600M3.6 13.400c1.2.5 2.4.7 3.6.600M20.4 13.400c-1.2.5-2.4.7-3.6.6" /></Line>;
/** The skip mark: two small waves going on. */
export const SkipIcon = (p: IconProps) => <Line {...p}><path d="m6 6.4 5.6 5.600L6 17.600M12.8 6.400l5.6 5.6-5.6 5.6" /></Line>;

/** The music button's face: a shell, with what a tap will do inside it. */
export const ShellIcon = ({ playing, size = 30 }: { playing: boolean; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 30 30" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M11.6 25.200h6.800l1.4-2.400c4-2.2 6.6-5.6 6.6-9.400C26.4 7.2 21.4 3.4 15 3.400S3.6 7.2 3.6 13.400c0 3.8 2.6 7.2 6.6 9.400zM15 3.400v2.800M8.6 5.400l1.2 2.600M21.4 5.400l-1.2 2.600M4.6 10.200l2.6 1.200M25.4 10.200l-2.6 1.2" />
    <path d={playing ? "M12 10.800h1.500v7H12zM16.5 10.800H18v7h-1.500z" : "M12.6 10.400v7.800l6-3.900z"} fill="currentColor" strokeWidth="1" />
  </svg>
);
