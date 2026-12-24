import type { ReactNode } from "react";

/**
 * Silk & Stone's icons: one 24 px grid, a 1.5 px line with cut corners, and wherever it
 * suits the thing drawn, the courtyard's own outline: an arched top on a straight
 * baseline. Made for 20 to 24 px. Always decorative; the control they sit in carries the
 * words.
 */
export type IconProps = { size?: number; className?: string };

function Cut({ size = 24, className, children }: IconProps & { children: ReactNode }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden className={className}>
      {children}
    </svg>
  );
}

/** The arch: the first screen. */
export const ArchIcon = (p: IconProps) => <Cut {...p}><path d="M5 20.2v-9a7 7 0 0 1 14 0v9M8.8 20.2v-9a3.2 3.2 0 0 1 6.4 0v9M2.8 20.2h18.4" /></Cut>;
/** An engraved tablet: the programme. */
export const TabletIcon = (p: IconProps) => <Cut {...p}><path d="M5.5 20.2V9.7a6.5 6.5 0 0 1 13 0v10.5M3.2 20.2h17.6M9 10.2h6M9 13.3h6M9 16.4h6" /></Cut>;
/** Two panels on a rail: the photographs. */
export const ScreenIcon = (p: IconProps) => <Cut {...p}><path d="M2.8 4.2h18.4M4.8 4.2v16h9.7v-16M14.5 7.2h4.7v13h-4.7M11.7 10.6v3.6" /></Cut>;
/** A pin with the pull's oval recess in it. */
export const PinIcon = (p: IconProps) => <Cut {...p}><path d="M12 21.2c-4.3-4.7-6.5-8.3-6.5-11.3a6.5 6.5 0 0 1 13 0c0 3-2.2 6.6-6.5 11.3z" /><ellipse cx="12" cy="9.9" rx="1.9" ry="3" /></Cut>;
export const GiftIcon = (p: IconProps) => <Cut {...p}><path d="M3.8 8.7h16.4v3.5H3.8zM5.3 12.2v8h13.4v-8M12 8.7v11.5" /><path d="M12 8.5C11 4.7 6.6 3.7 6.6 6.2c0 1.6 2.5 2.3 5.4 2.3zM12 8.5c1-3.8 5.4-4.8 5.4-2.3 0 1.6-2.5 2.3-5.4 2.3z" /></Cut>;
/** A folded place card. */
export const ReplyIcon = (p: IconProps) => <Cut {...p}><path d="M3.5 9.2h17v11h-17zM3.5 9.2l2.7-5h11.6l2.7 5M7.5 13.2h9M7.5 16.4h5.4" /></Cut>;
/** Two rings, joined. */
export const RingsIcon = (p: IconProps) => <Cut {...p}><circle cx="8.7" cy="13.7" r="5.9" /><path d="M12.3 9a5.9 5.9 0 1 1-.7 8.9" /><path d="m6.7 5 2-2.2 2 2.2-2 2.4z" /></Cut>;
export const CalendarIcon = (p: IconProps) => <Cut {...p}><path d="M4.8 20.2V9a3.8 3.8 0 0 1 3.8-3.8h6.8A3.8 3.8 0 0 1 19.2 9v11.2zM4.8 10.6h14.4M8.7 2.8v4.2M15.3 2.8v4.2M10.3 13.7h3.4v3.2h-3.4z" /></Cut>;
export const ClockIcon = (p: IconProps) => <Cut {...p}><circle cx="12" cy="12" r="8.6" /><path d="M12 6.8v5.5l3.5 2.1" /></Cut>;
/** Up, and to the right, round half an arch. */
export const DirectionsIcon = (p: IconProps) => <Cut {...p}><path d="M7 20.2v-6.7a5.2 5.2 0 0 1 5.2-5.2h7M15.5 4.3l4 4-4 4M3.6 20.2h6.8" /></Cut>;
/** The recessed pull, and the two ways it slides. */
export const GripIcon = (p: IconProps) => <Cut {...p}><path d="M9 8.5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0zM5.8 9l-3 3 3 3M18.2 9l3 3-3 3" /></Cut>;
/** Every photograph at once: four small arches. */
export const IndexIcon = (p: IconProps) => <Cut {...p}><path d="M4.2 10.4V7a3 3 0 0 1 6 0v3.4zM13.8 10.4V7a3 3 0 0 1 6 0v3.4zM4.2 20.2v-3.4a3 3 0 0 1 6 0v3.4zM13.8 20.2v-3.4a3 3 0 0 1 6 0v3.4z" /></Cut>;
export const ChevronIcon = ({ dir, ...p }: IconProps & { dir: "left" | "right" }) => <Cut {...p}><path d={dir === "left" ? "m14.8 4.8-7.2 7.2 7.2 7.2" : "m9.2 4.8 7.2 7.2-7.2 7.2"} /></Cut>;
export const CloseIcon = (p: IconProps) => <Cut {...p}><path d="m5.8 5.8 12.4 12.4M18.2 5.8 5.8 18.2" /></Cut>;
export const ZoomIcon = ({ out, ...p }: IconProps & { out?: boolean }) => <Cut {...p}><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.2 15.2 5.4 5.4M7.6 10.5h5.8" />{!out && <path d="M10.5 7.6v5.8" />}</Cut>;
/** A photograph that can't be shown: an empty arch. */
export const MissingIcon = (p: IconProps) => <Cut {...p}><path d="M5 20.2v-9a7 7 0 0 1 14 0v9zM8.5 16.7l7-7M8.5 9.7l7 7" /></Cut>;
/** The walls slide apart. */
export const OpenIcon = (p: IconProps) => <Cut {...p}><path d="M9.5 3.8v16.4M14.5 3.8v16.4M6.3 9l-3 3 3 3M17.7 9l3 3-3 3" /></Cut>;

/** The music button's face, on a disc of olive with a bronze edge (Controls.css). It shows what a tap will do. */
export const PlayIcon = ({ playing, size = 22 }: { playing: boolean; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d={playing ? "M7.2 5h3.3v14H7.2zM13.5 5h3.3v14h-3.3z" : "M8 4.6v14.8c0 .5.5.8.9.5l11-7.4c.4-.3.4-.8 0-1l-11-7.4c-.4-.3-.9 0-.9.5z"} />
  </svg>
);
