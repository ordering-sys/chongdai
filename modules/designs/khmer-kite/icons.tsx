import type { ReactNode } from "react";

/**
 * Khmer Kite's icons: one 24 px grid, one 1.6 px line with rounded ends, like a thin strip of
 * bent bamboo. Each is left open by one small gap, where a kite maker would tie it. Made for 20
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

/** A Khleng Ek with its bow across the top: the first screen. */
export const KiteIcon = (p: IconProps) => <Line {...p}><path d="M5 3.200c4.600 1.300 9.400 1.300 14 0" /><path d="M11 10.600H6.200a2.700 2.700 0 0 1 0-5.400c2.600 0 3.800-.2 5.800-.9 2 .7 3.200.9 5.800.9a2.700 2.700 0 0 1 0 5.400H13.400" /><path d="M10.800 10.800c-2 .4-2.900 3-.6 4.700l.6 5.700h2.400l.6-5.700c2.300-1.700 1.400-4.300-.6-4.700" /></Line>;
/** A paper calendar with a lifted corner: the programme, and the day. */
export const PaperIcon = (p: IconProps) => <Line {...p}><path d="M9.800 5H5v15h9.400l4.600-4.600V5h-4.800M19 15.400h-4.600V20M8.400 3v3.600M15.600 3v3.600M8.400 10.800h7.200M8.400 14.200h3" /></Line>;
export const CalendarIcon = PaperIcon;
/** Two prints on a line: the photographs. */
export const PrintsIcon = (p: IconProps) => <Line {...p}><path d="M2.600 5.200C8.400 8 15.600 8 21.400 5.200M7.400 6.800v2.200M16.600 6.800v2.200" /><path d="M9.200 9H4.200v8.400h6.400V11M13.400 11v6.400h6.400V9h-4.600" /></Line>;
/** A pin of split bamboo with a paper eye. */
export const PinIcon = (p: IconProps) => <Line {...p}><path d="M10.600 20 12 21.400c3.800-4.300 6.400-7.700 6.400-11.200a6.400 6.400 0 0 0-12.800 0c0 2.500 1.300 4.900 3.300 7.400" /><path d="M13.800 11.800a2.300 2.300 0 1 0-1.800.700" /></Line>;
/** A woven box tied with cotton. */
export const GiftIcon = (p: IconProps) => <Line {...p}><path d="M10.200 20.400H4.600V12M19.400 12v8.400h-6.200M3.600 8.200h16.800V12H3.600zM12 8.200v12.200M8.400 12v8.400M15.600 12v8.400" /><path d="M12 8.200C8.600 8 7.400 6.600 8 5.200c.8-1.700 3.400-.6 4 3 .6-3.600 3.200-4.700 4-3 .6 1.400-.6 2.800-3 3" /></Line>;
/** A folded slip on its way up a line. */
export const ReplyIcon = (p: IconProps) => <Line {...p}><path d="M16.400 17.800H4.200V7.600h15.600v7" /><path d="m4.600 8.200 7.400 5.600 7.400-5.600M19.800 21.400v-3.600M18.200 19.200l1.600-1.600 1.600 1.600" /></Line>;
export const ClockIcon = (p: IconProps) => <Line {...p}><path d="M14.400 3.800A8.600 8.600 0 1 0 18 5.800" /><path d="M12 7.200V12l3.300 2" /></Line>;
export const DirectionsIcon = (p: IconProps) => <Line {...p}><path d="M5.600 20.600v-6.800a3.800 3.800 0 0 1 3.800-3.800h2.200M14.400 10h4.200M14.800 6l4 4-4 4" /></Line>;
export const ZoomIcon = ({ out, ...p }: IconProps & { out?: boolean }) => <Line {...p}><path d="M13.400 4.800a6.400 6.400 0 1 0 2.600 2.300M15.600 15.600l4.800 4.800M7.900 10.600h5.400" />{!out && <path d="M10.600 7.900v5.400" />}</Line>;
export const ChevronIcon = ({ dir, ...p }: IconProps & { dir: "left" | "right" }) => <Line {...p}><path d={dir === "left" ? "m14.800 5.400-6.600 6.600 6.600 6.600" : "m9.200 5.400 6.600 6.600-6.600 6.600"} /></Line>;
export const CloseIcon = (p: IconProps) => <Line {...p}><path d="m6 6 12 12M18 6l-4.600 4.600M10.600 13.400 6 18" /></Line>;
/** Two rings, one through the other. */
export const RingsIcon = (p: IconProps) => <Line {...p}><path d="M13.100 8.700a5.800 5.800 0 1 0 1.200 5.900" /><path d="M10.700 14.600a5.800 5.800 0 1 0 .3-5.400" /></Line>;
/** A photograph that can't be shown. */
export const MissingIcon = (p: IconProps) => <Line {...p}><path d="M13.600 4.200h6.200v15.600H4.200V4.200h6.200M9 9.400l6 6M15 9.400l-6 6" /></Line>;
/** Wind: tap to open. */
export const WindIcon = (p: IconProps) => <Line {...p}><path d="M3 9.400h10.600a2.700 2.700 0 1 0-2.600-3.500M3 13.400h15a2.700 2.700 0 1 1-2.500 3.700M3 17.400h7.600" /></Line>;
/** A small kite going up its line: back to the top. */
export const RisingIcon = (p: IconProps) => <Line {...p}><path d="M7 3.400c3.200 1 6.800 1 10 0M10.800 9H8.400a2 2 0 0 1 0-4h7.200a2 2 0 0 1 0 4h-2.400M10.900 9.200l.3 3.600h1.600l.3-3.600" /><path d="M12 15.400v5.400M9.200 17.800l2.800-2.800 2.800 2.800" /></Line>;
export const SkipIcon = (p: IconProps) => <Line {...p}><path d="m6 6.400 5.600 5.600L6 17.600M12.800 6.400l5.600 5.600-5.600 5.600" /></Line>;

/** The music button's face: the sounding bow over a plain mark for what a tap will do. */
export const BowIcon = ({ playing, size = 30 }: { playing: boolean; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 30 30" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M4.600 7.400c6.600 3.800 14.200 3.800 20.800 0M4.600 7.400h20.800M15 5.600v6" />
    <path d={playing ? "M11.800 15.600h1.600v7.400h-1.600zM16.600 15.600h1.600v7.400h-1.600z" : "M12.400 15.200v8.200l6.400-4.100z"} fill="currentColor" strokeWidth="1" />
  </svg>
);
