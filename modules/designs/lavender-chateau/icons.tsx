import type { ReactNode } from "react";

/**
 * Lavender Château's icons: one 24 px grid and a 1.5 px round line. Two shapes from the
 * house come back wherever they suit the thing drawn: the shallow curve of the window's
 * lintel as a top edge, and the oval of the latch's plate. Made for 20 to 24 px. Always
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

/** The French windows: the first screen. */
export const WindowIcon = (p: IconProps) => <Line {...p}><path d="M5 19.5V6.6C9 3.8 15 3.8 19 6.6v12.9M3.2 19.8h17.6M12 4.6v14.9M5 12.6h7M12 12.6h7" /></Line>;
/** A path between markers: the programme. */
export const PathIcon = (p: IconProps) => <Line {...p}><ellipse cx="5.6" cy="5.8" rx="1.7" ry="2.3" /><ellipse cx="5.6" cy="18.2" rx="1.7" ry="2.3" /><path d="M5.6 8.6v6.8M11 5.8h9M11 12h6.4M11 18.2h9" /></Line>;
/** A window between its open shutters: the photographs. */
export const ShuttersIcon = (p: IconProps) => <Line {...p}><path d="M8 19V6.2c2.4-1.6 5.6-1.6 8 0V19zM8 7.2 3.6 5.4v14.8L8 18.4M16 7.2l4.4-1.8v14.8L16 18.4" /></Line>;
/** A pin with the oval plate in it. */
export const PinIcon = (p: IconProps) => <Line {...p}><path d="M12 21.2c-4.4-4.5-6.6-8.1-6.6-11.2a6.6 6.6 0 0 1 13.2 0c0 3.1-2.2 6.7-6.6 11.2z" /><ellipse cx="12" cy="10" rx="2" ry="2.8" /></Line>;
export const GiftIcon = (p: IconProps) => <Line {...p}><path d="M4 9.2h16v3.2H4zM5.4 12.4v7.4h13.2v-7.4M12 9.2v10.6" /><path d="M12 9c-.7-3.6-5.2-5-5.2-2.6C6.8 8 9.2 9 12 9zM12 9c.7-3.6 5.2-5 5.2-2.6C17.2 8 14.8 9 12 9z" /></Line>;
/** A reply card with its sprig. */
export const ReplyIcon = (p: IconProps) => <Line {...p}><path d="M3.8 19.6V6.8c4.9-2 11.5-2 16.4 0v12.8zM7.2 11.2h5.2M7.2 14.8h4" /><path d="M16.4 16.8v-6M16.4 12.6l-1.4-1.2M16.4 12.6l1.4-1.2M16.4 15l-1.4-1.2M16.4 15l1.4-1.2" /></Line>;
/** Two rings, joined. */
export const RingsIcon = (p: IconProps) => <Line {...p}><circle cx="8.8" cy="13.6" r="5.8" /><path d="M12.4 9a5.8 5.8 0 1 1-.6 8.8" /><ellipse cx="8.8" cy="5" rx="1.5" ry="2" /></Line>;
export const CalendarIcon = (p: IconProps) => <Line {...p}><path d="M4.6 19.8V7c4.6-2 10.2-2 14.8 0v12.8zM4.6 10.8h14.8M8.6 3.4v4M15.4 3.4v4" /><ellipse cx="12" cy="15.2" rx="1.6" ry="2.1" /></Line>;
export const ClockIcon = (p: IconProps) => <Line {...p}><circle cx="12" cy="12" r="8.6" /><path d="M12 7v5.2l3.4 2" /></Line>;
/** Up the path and to the right. */
export const DirectionsIcon = (p: IconProps) => <Line {...p}><path d="M6.2 20v-6.4c0-3 2-5 5-5h8M15.6 4.8l3.8 3.8-3.8 3.8" /><ellipse cx="6.2" cy="20" rx="2" ry=".9" /></Line>;
/** One pair of shutters, and the way they swing. */
export const OpenIcon = (p: IconProps) => <Line {...p}><path d="M7.4 19.4V6.4c2.9-1.8 6.3-1.8 9.2 0v13zM12 5.2v14.2M5 9.6 2.6 12 5 14.4M19 9.6l2.4 2.4-2.4 2.4" /></Line>;
/** Every photograph at once: four small windows. */
export const IndexIcon = (p: IconProps) => <Line {...p}><path d="M4 10.4V5c1.9-1 4.3-1 6.2 0v5.4zM13.8 10.4V5c1.9-1 4.3-1 6.2 0v5.4zM4 20v-5.4c1.9-1 4.3-1 6.2 0V20zM13.8 20v-5.4c1.9-1 4.3-1 6.2 0V20z" /></Line>;
export const EnlargeIcon = (p: IconProps) => <Line {...p}><path d="M4.2 9.2V4.6h4.6M19.8 9.2V4.6h-4.6M4.2 14.8v4.6h4.6M19.8 14.8v4.6h-4.6" /><ellipse cx="12" cy="12" rx="2.4" ry="3.2" /></Line>;
export const ZoomIcon = ({ out, ...p }: IconProps & { out?: boolean }) => <Line {...p}><circle cx="10.6" cy="10.6" r="6.4" /><path d="m15.4 15.4 5 5M7.8 10.6h5.6" />{!out && <path d="M10.6 7.8v5.6" />}</Line>;
export const ChevronIcon = ({ dir, ...p }: IconProps & { dir: "left" | "right" }) => <Line {...p}><path d={dir === "left" ? "m14.8 5.2-6.8 6.8 6.8 6.8" : "m9.2 5.2 6.8 6.8-6.8 6.8"} /></Line>;
export const CloseIcon = (p: IconProps) => <Line {...p}><path d="m6 6 12 12M18 6 6 18" /></Line>;
/** A photograph that can't be shown: a bare window. */
export const MissingIcon = (p: IconProps) => <Line {...p}><path d="M5 19.6V6.6c4-2.8 10-2.8 14 0v13zM9.2 9.6l5.6 6M14.8 9.6l-5.6 6" /></Line>;

/** The music button's face, on enamel with a brass edge (Controls.css). It shows what a tap will do. */
export const PlayIcon = ({ playing, size = 22 }: { playing: boolean; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" aria-hidden>
    <path d={playing ? "M7.6 5.6h2.6v12.8H7.6zM13.8 5.6h2.6v12.8h-2.6z" : "M8.4 5.2v13.6L18.8 12z"} />
  </svg>
);
