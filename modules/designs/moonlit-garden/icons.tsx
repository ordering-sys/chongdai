import type { ReactNode } from "react";

/**
 * Moonlit Garden's icons: one 24 px grid, a 1.6 px round line, drawn for 20 to
 * 28 px. Always decorative; the control they sit in carries the words.
 */
export type IconProps = { size?: number; className?: string };

function Line({ size = 24, className, children }: IconProps & { children: ReactNode }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      {children}
    </svg>
  );
}

export const CalendarIcon = (p: IconProps) => <Line {...p}><rect x="3.5" y="5" width="17" height="15.5" rx="2.5" /><path d="M3.5 9.8h17M8 3v3.6M16 3v3.6" /><path d="M12 12.3v5.4M9.3 15h5.4" /></Line>;
export const ClockIcon = (p: IconProps) => <Line {...p}><circle cx="12" cy="12" r="8.5" /><path d="M12 7.2V12l3.2 2" /></Line>;
export const DirectionsIcon = (p: IconProps) => <Line {...p}><path d="M5.5 20v-6.5a4 4 0 0 1 4-4H19" /><path d="m14.8 5.2 4.3 4.3-4.3 4.3" /></Line>;
export const ReplyIcon = (p: IconProps) => <Line {...p}><path d="M4 6.5h16v11.5H4z" /><path d="m4.5 7 7.5 6.2L19.5 7" /></Line>;
export const GiftIcon = (p: IconProps) => <Line {...p}><path d="M4.5 11h15v9h-15zM3.5 7.5h17V11h-17zM12 7.5V20" /><path d="M12 7.5C10.5 3 6.5 3.2 7 5.6c.3 1.5 2.8 1.9 5 1.9zm0 0c1.5-4.5 5.5-4.3 5-1.9-.3 1.5-2.8 1.9-5 1.9z" /></Line>;
export const GalleryIcon = (p: IconProps) => <Line {...p}><rect x="3.5" y="4.5" width="17" height="15" rx="2" /><path d="m4 16.5 4.6-4.6 3.6 3.6 2.6-2.6 5.2 5.2" /><circle cx="15.8" cy="8.9" r="1.5" /></Line>;
/** The tab bar's places: the crescent (home), a path's lantern (the programme), a pin (the venue). */
export const MoonIcon = (p: IconProps) => <Line {...p}><path d="M19.8 14.6A8.4 8.4 0 1 1 10 4.1a6.7 6.7 0 0 0 9.8 10.5z" /></Line>;
export const LanternIcon = (p: IconProps) => <Line {...p}><path d="M9.4 5.4a2.6 2.6 0 0 1 5.2 0M5.6 9l2.6-3.6h7.6L18.4 9zM6.8 9 6 17.8h12L17.2 9M4.8 17.8h14.4v3H4.8z" /><path d="M12 11.3c1.6 1.6 1.6 3.4 0 4.2-1.6-.8-1.6-2.6 0-4.2z" /></Line>;
export const PinIcon = (p: IconProps) => <Line {...p}><path d="M12 21c-3.8-4.6-6.7-7.8-6.7-11.4a6.7 6.7 0 0 1 13.4 0C18.7 13.2 15.8 16.4 12 21z" /><circle cx="12" cy="9.7" r="2.4" /></Line>;
export const CloseIcon = (p: IconProps) => <Line {...p}><path d="m6 6 12 12M18 6 6 18" /></Line>;
export const ExpandIcon = (p: IconProps) => <Line {...p}><path d="M14 4.5h5.5V10M10 19.5H4.5V14M19 5l-5.5 5.5M5 19l5.5-5.5" /></Line>;
export const ChevronIcon = ({ dir, ...p }: IconProps & { dir: "left" | "right" }) => <Line {...p}><path d={dir === "left" ? "m14.5 5-7 7 7 7" : "m9.5 5 7 7-7 7"} /></Line>;

/** What a tap on the music button will do: play, or pause. Filled, so it reads at a glance. */
export const PlayIcon = ({ size = 20 }: IconProps) => <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M8 5.2c0-.9 1-1.5 1.8-1l10 6.8c.7.5.7 1.5 0 2l-10 6.8c-.8.5-1.8-.1-1.8-1z" /></svg>;
export const PauseIcon = ({ size = 20 }: IconProps) => <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden><rect x="6" y="4.5" width="4.2" height="15" rx="1.2" /><rect x="13.8" y="4.5" width="4.2" height="15" rx="1.2" /></svg>;

/* The programme's moments. */
const Hair = (p: IconProps) => <Line {...p}><circle cx="6.5" cy="17.5" r="2.6" /><circle cx="17.5" cy="17.5" r="2.6" /><path d="M8.2 15.5 16.5 4M15.8 15.5 7.5 4" /></Line>;
const Tying = (p: IconProps) => <Line {...p}><path d="M3 12c3-4 6-4 9 0s6 4 9 0" /><path d="M3 12c3 4 6 4 9 0s6-4 9 0" /><path d="m10.5 14.5-2 5.5M13.5 14.5l2 5.5" /></Line>;
const Blessing = (p: IconProps) => <Line {...p}><path d="M12 5c2.6 2.8 2.6 7.2 0 10.5C9.4 12.2 9.4 7.8 12 5z" /><path d="M12 15.5c2.2-4 5-5.6 8-5.5-.4 3.6-3 6.3-8 5.5zM12 15.5c-2.2-4-5-5.6-8-5.5.4 3.6 3 6.3 8 5.5z" /><path d="M6 19.5h12" /></Line>;
const Rings = (p: IconProps) => <Line {...p}><circle cx="9" cy="14.5" r="5" /><circle cx="15" cy="14.5" r="5" /><path d="M7.4 6.5 9 4.5l1.6 2L9 9.2z" /></Line>;
const Procession = (p: IconProps) => <Line {...p}><path d="M4 14h16l-2 3.5H6z" /><path d="M9 20.5h6M7.5 14c0-2.5 2-3.5 4.5-3.5s4.5 1 4.5 3.5" /><path d="M12 10.5V7M12 7c1.8-.3 2.6-1.5 2.5-3-1.6.1-2.5 1.2-2.5 3zm0 0c-1.8-.3-2.6-1.5-2.5-3 1.6.1 2.5 1.2 2.5 3z" /></Line>;
const Dinner = (p: IconProps) => <Line {...p}><path d="M7 4h4.5l-.4 5.2a1.9 1.9 0 0 1-3.7 0zM9.3 11.2V19M7 19.5h4.6" /><path d="M15.5 6.5 20 5.6l.7 5.1a1.9 1.9 0 0 1-3.6.8zM19 12.5l1 7M17.8 19.8l4.2-.6" /></Line>;
const Music = (p: IconProps) => <Line {...p}><path d="M9 17.5V6l10-2v11.5" /><circle cx="6.7" cy="17.5" r="2.3" /><circle cx="16.7" cy="15.5" r="2.3" /></Line>;
const Camera = (p: IconProps) => <Line {...p}><path d="M4 8h3.5L9 5.5h6L16.5 8H20v11H4z" /><circle cx="12" cy="13.3" r="3.4" /></Line>;
const Welcome = (p: IconProps) => <Line {...p}><path d="M5 20.5V11a7 7 0 0 1 14 0v9.5M3 20.5h18" /><path d="M12 7v13.5M9.5 14v1M14.5 14v1" /></Line>;
/** Any other moment: a leaf of the same wisteria. */
const Moment = (p: IconProps) => <Line {...p}><path d="M5 19C5 10 10 5 19 5c0 9-5 14-14 14z" /><path d="M5 19 14 10" /></Line>;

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
