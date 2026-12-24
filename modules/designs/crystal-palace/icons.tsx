import type { ReactNode } from "react";

/**
 * Crystal Palace's icons: one 24 px grid, a 1.5 px line with mitred joins, and
 * outlines with their corners cut like the frames. Drawn for 20 to 28 px. Always
 * decorative; the control they sit in carries the words.
 */
export type IconProps = { size?: number; className?: string };

function Line({ size = 24, className, children }: IconProps & { children: ReactNode }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter" aria-hidden className={className}>
      {children}
    </svg>
  );
}

export const CalendarIcon = (p: IconProps) => <Line {...p}><path d="M6.5 5h11L20.5 8v9.5l-3 3h-11l-3-3V8zM3.8 10h16.4M8.3 3.2v3M15.7 3.2v3M12 12.6v5M9.5 15.1h5" /></Line>;
export const DirectionsIcon = (p: IconProps) => <Line {...p}><path d="M5.5 20v-7.5l3-3H19" /><path d="m15 5.5 4 4-4 4" /></Line>;
/** A folded place card with its corner cut. */
export const ReplyIcon = (p: IconProps) => <Line {...p}><path d="M3.5 7h17v9.5l-2.5 2.5H6l-2.5-2.5z" /><path d="m4 7.4 8 6 8-6" /></Line>;
export const GiftIcon = (p: IconProps) => <Line {...p}><path d="M4.5 11.5v6.5l2.5 2.5h10l2.5-2.5v-6.5M3.5 7.8h17v3.7h-17zM12 7.8v12.5" /><path d="M12 7.6 8 3.4 6.2 5.6 9 7.6M12 7.6l4-4.2 1.8 2.2L15 7.6" /></Line>;
export const GalleryIcon = (p: IconProps) => <Line {...p}><path d="M6.5 4h11l3 3v10l-3 3h-11l-3-3V7z" /><path d="m4 16.4 5-4.9 3.4 3.4 2.6-2.5 5.2 4.6" /><path d="M15 7.6h1.8v1.8H15z" /></Line>;
/** The tab bar's places: the portrait's own eight-sided frame (home), a hanging prism (the programme), a cut stone on a point (the venue). */
export const FrameIcon = (p: IconProps) => <Line {...p}><path d="M8.4 2.8h7.2l3.4 3.4v11.6l-3.4 3.4H8.4L5 17.8V6.2z" /><path d="M9.8 6h4.4L16 7.8v8.4L14.2 18H9.8L8 16.2V7.8z" /></Line>;
export const PrismIcon = (p: IconProps) => <Line {...p}><path d="M12 2v3.2M9.8 5.2h4.4L16.6 9 12 21.6 7.4 9zM7.6 9h8.8M12 9v11.5" /></Line>;
export const PinIcon = (p: IconProps) => <Line {...p}><path d="M9 3h6l3.8 3.8v5L12 21.4 5.2 11.8v-5z" /><path d="M10.6 6.6h2.8l1.8 1.8v1.8L13.4 12h-2.8l-1.8-1.8V8.4z" /></Line>;
/** Four panes of the photo wall. */
export const WallIcon = (p: IconProps) => <Line {...p}><path d="M5.5 4H9l1.5 1.5V9L9 10.5H5.5L4 9V5.5zM15 4h3.5L20 5.5V9l-1.5 1.5H15L13.5 9V5.5zM5.5 13.5H9l1.5 1.5v3.5L9 20H5.5L4 18.5V15zM15 13.5h3.5L20 15v3.5L18.5 20H15l-1.5-1.5V15z" /></Line>;
export const CloseIcon = (p: IconProps) => <Line {...p}><path d="m6 6 12 12M18 6 6 18" /></Line>;
export const ExpandIcon = (p: IconProps) => <Line {...p}><path d="M14.5 4.5h5v5M9.5 19.5h-5v-5M19 5l-5.5 5.5M5 19l5.5-5.5" /></Line>;
export const ChevronIcon = ({ dir, ...p }: IconProps & { dir: "left" | "right" }) => <Line {...p}><path d={dir === "left" ? "m14.5 5-7 7 7 7" : "m9.5 5 7 7-7 7"} /></Line>;

/** What a tap on the music button will do: play, or pause. Filled, so it reads at a glance. */
export const PlayIcon = ({ size = 20 }: IconProps) => <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M8 4.2 20 12 8 19.8z" /></svg>;
export const PauseIcon = ({ size = 20 }: IconProps) => <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M7 4.5h2.4l.8.8v13.4l-.8.8H7l-.8-.8V5.3zM14.6 4.5H17l.8.8v13.4l-.8.8h-2.4l-.8-.8V5.3z" /></svg>;

/* The programme's moments. */
const Hair = (p: IconProps) => <Line {...p}><circle cx="6.5" cy="17.5" r="2.6" /><circle cx="17.5" cy="17.5" r="2.6" /><path d="M8.2 15.5 16.5 4M15.8 15.5 7.5 4" /></Line>;
const Tying = (p: IconProps) => <Line {...p}><path d="M3.5 12 8 8.5l8 7 4.5-3.5L16 8.5l-8 7z" /><path d="m10.6 15-1.8 5.4M13.4 15l1.8 5.4" /></Line>;
const Blessing = (p: IconProps) => <Line {...p}><path d="M12 4.2 14.6 9 12 15.4 9.4 9z" /><path d="M12 15.4 14.8 11l5.2-1.6-1.7 5zM12 15.4 9.2 11 4 9.4l1.7 5zM6 19.6h12" /></Line>;
/** Two rings, one with its cut stone. */
const Rings = (p: IconProps) => <Line {...p}><circle cx="8.8" cy="15" r="5" /><circle cx="15.2" cy="15" r="5" /><path d="M7 5.2 8 3.8h2.6l1 1.4-2.3 3.2z" /></Line>;
const Procession = (p: IconProps) => <Line {...p}><path d="M3.8 13.6h16.4l-2 3.6H5.8zM9 20.4h6" /><path d="M7.4 13.6 9 10.4h6l1.6 3.2M12 10.4V7M12 7l2.4-3.4M12 7 9.6 3.6" /></Line>;
const Dinner = (p: IconProps) => <Line {...p}><path d="M6.5 4h6l-.9 6h-4.2zM9.5 10v9.5M7 19.5h5" /><path d="M17.5 4v15.5M15.5 4v4.5l2 1.8 2-1.8V4" /></Line>;
const Music = (p: IconProps) => <Line {...p}><path d="M9 17.3V6.2l10-2.4v11.6" /><path d="M5.6 15.8h2.2L9 17l-1.2 2.4H5.6L4.4 17.6zM15.6 13.8h2.2L19 15l-1.2 2.4h-2.2l-1.2-1.8z" /></Line>;
const Camera = (p: IconProps) => <Line {...p}><path d="M3.8 8H7.4l1.6-2.6h6L16.6 8h3.6v9.2L18.4 19H5.6l-1.8-1.8z" /><circle cx="12" cy="13.2" r="3.2" /></Line>;
const Welcome = (p: IconProps) => <Line {...p}><path d="M6 20.5V7l3.5-3.5h5L18 7v13.5M3.8 20.5h16.4M12 3.8v16.4M9.8 12v1.6M14.2 12v1.6" /></Line>;
/** Any other moment: one small cut stone. */
const Moment = (p: IconProps) => <Line {...p}><path d="M8 5h8l4 4.6L12 20 4 9.6zM4.4 9.6h15.2M9.4 9.6 12 19M14.6 9.6 12 19" /></Line>;

const RULES: [RegExp, (p: IconProps) => ReactNode][] = [
  [/hair|កាត់សក់/i, Hair],
  [/\brings?\b|engage|exchange|ចិញ្ចៀន|បំពាក់/i, Rings],
  [/\b(tying|tie)\b|ចងដៃ|សំពះផ្ទឹម/i, Tying],
  [/monk|bless|prayer|chant|សូត្រមន្ត|ព្រះសង្ឃ|ចម្រើនព្រះបរិត្ត/i, Blessing],
  [/procession|gift|fruit|ហែជំនូន|ជំនូន|ផ្លែឈើ/i, Procession],
  [/dinner|lunch|reception|banquet|meal|party|breakfast|ជប់លៀង|អាហារ|ពិសា/i, Dinner],
  [/music|danc|\bsong|តន្ត្រី|រាំ|ចម្រៀង/i, Music],
  [/photo|picture|ថតរូប/i, Camera],
  [/welcome|arrival|guest|door|ទទួលភ្ញៀវ|ស្វាគមន៍/i, Welcome],
];

/** The icon for a programme entry, from its English or Khmer title. */
export function momentIcon(titleEn: string, titleKm: string) {
  const text = `${titleEn} ${titleKm}`;
  return RULES.find(([re]) => re.test(text))?.[1] ?? Moment;
}
