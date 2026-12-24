import type { ReactNode } from "react";

/**
 * Autumn Serenade's icons: one 24 px grid and a 1.6 px line with round joins, like
 * notes written with a pen. Drawn for 20 to 26 px. Always decorative; the control
 * they sit in carries the words.
 */
export type IconProps = { size?: number; className?: string };

function Pen({ size = 24, className, children }: IconProps & { children: ReactNode }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      {children}
    </svg>
  );
}

/** A maple leaf's outline with its stem: the design's own mark. */
const MAPLE = "M12 2.6l1.9 3.7 2.4-1-.7 5 2.6-2.3.7 1.7 3.3-.6-1.4 3 1.3 1-4.8 3.6.5 1.7L12 17l-5.8.8.5-1.7L1.9 12.7l1.3-1L1.8 8.7l3.3.6.7-1.7 2.6 2.3-.7-5 2.4 1z";
export const LeafIcon = (p: IconProps) => <Pen {...p}><path d={MAPLE} /><path d="M12 9.5v12" /></Pen>;
/** The portrait in its frame (home). */
export const PortraitIcon = (p: IconProps) => <Pen {...p}><rect x="4.5" y="2.8" width="15" height="18.4" rx="1.2" /><rect x="7.7" y="6" width="8.6" height="12" rx=".6" /></Pen>;
/** A concert programme: a folded sheet with its lines. */
export const ProgrammeIcon = (p: IconProps) => <Pen {...p}><path d="M5 4.2c2.6-.9 4.9-.6 7 .9 2.1-1.5 4.4-1.8 7-.9v14.9c-2.6-.9-4.9-.6-7 .9-2.1-1.5-4.4-1.8-7-.9zM12 5.1V20" /><path d="M7.6 8.3c.8 0 1.4.1 2 .4M7.6 11.8c.8 0 1.4.1 2 .4M16.4 8.3c-.8 0-1.4.1-2 .4M16.4 11.8c-.8 0-1.4.1-2 .4" /></Pen>;
/** The music book of photographs: a bound page with a mounted print. */
export const BookIcon = (p: IconProps) => <Pen {...p}><path d="M7 3.4h11.2c.7 0 1.3.6 1.3 1.3v14.6c0 .7-.6 1.3-1.3 1.3H7a2.5 2.5 0 0 1-2.5-2.5V5.9A2.5 2.5 0 0 1 7 3.4zM8 3.6v16.8" /><path d="m10.3 14.8 2.3-2.7 1.7 1.8 1.1-1.1 1.7 2M10.3 7.3h6.8v7.5h-6.8z" /></Pen>;
export const PinIcon = (p: IconProps) => <Pen {...p}><path d="M12 21.3c-4.3-4.7-6.5-8.3-6.5-11.2a6.5 6.5 0 0 1 13 0c0 2.9-2.2 6.5-6.5 11.2z" /><circle cx="12" cy="10" r="2.3" /></Pen>;
export const GiftIcon = (p: IconProps) => <Pen {...p}><path d="M4.8 11.5v8.2c0 .5.4.9.9.9h12.6c.5 0 .9-.4.9-.9v-8.2M3.6 7.9h16.8v3.6H3.6zM12 7.9v12.7" /><path d="M12 7.7C9 7.7 7 6.5 7.3 4.7c.4-2 3.6-1.7 4.7 3 1.1-4.7 4.3-5 4.7-3 .3 1.8-1.7 3-4.7 3z" /></Pen>;
/** A pen on a line: write in the guest book. */
export const ReplyIcon = (p: IconProps) => <Pen {...p}><path d="M4.5 20.3h15M6.7 16.9l.8-3.8L17 3.6a1.7 1.7 0 0 1 2.4 0l.5.5a1.7 1.7 0 0 1 0 2.4l-9.5 9.5zM15 5.6l2.9 2.9" /></Pen>;
export const CalendarIcon = (p: IconProps) => <Pen {...p}><path d="M5.2 5.2h13.6c.6 0 1 .4 1 1v13c0 .6-.4 1-1 1H5.2c-.6 0-1-.4-1-1v-13c0-.6.4-1 1-1zM4.3 9.7h15.4M8.3 3.2v3.6M15.7 3.2v3.6M12 12.3v5M9.5 14.8h5" /></Pen>;
export const DirectionsIcon = (p: IconProps) => <Pen {...p}><path d="M5.5 20.2v-5.7a4 4 0 0 1 4-4h9.2M14.8 6.3l4.2 4.2-4.2 4.2" /></Pen>;
export const CloseIcon = (p: IconProps) => <Pen {...p}><path d="m6 6 12 12M18 6 6 18" /></Pen>;
export const ZoomIcon = ({ out, ...p }: IconProps & { out?: boolean }) => <Pen {...p}><circle cx="10.5" cy="10.5" r="6.3" /><path d="m15.2 15.2 5 5M7.8 10.5h5.4" />{!out && <path d="M10.5 7.8v5.4" />}</Pen>;
export const ChevronIcon = ({ dir, ...p }: IconProps & { dir: "left" | "right" }) => <Pen {...p}><path d={dir === "left" ? "m14.5 5-7 7 7 7" : "m9.5 5 7 7-7 7"} /></Pen>;
/** All the pages at once. */
export const PagesIcon = (p: IconProps) => <Pen {...p}><path d="M4.5 4.5h6v6h-6zM13.5 4.5h6v6h-6zM4.5 13.5h6v6h-6zM13.5 13.5h6v6h-6z" /></Pen>;

/**
 * The music button: three ivory keys and two black ones. While the song plays, the
 * black keys stand as a pause sign; when it is silent, a play sign lies on the ivory.
 */
export function KeysIcon({ playing }: { playing: boolean }) {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden>
      <path d="M1.5 23V4.5a2 2 0 0 1 2-2h19a2 2 0 0 1 2 2V23a1.5 1.5 0 0 1-1.5 1.5H3A1.5 1.5 0 0 1 1.5 23z" fill="#FCF8EE" />
      <path d={playing ? "M9.2 17.5v7M16.8 17.5v7" : "M9.2 2.5v22M16.8 2.5v22"} stroke="#43291F" strokeOpacity={playing ? 0.55 : 0.28} strokeWidth="1" />
      {playing ? <path d="M7 2.5h4.4v14.2c0 .5-.4.8-.8.8H7.8a.8.8 0 0 1-.8-.8zM14.6 2.5H19v14.2c0 .5-.4.8-.8.8h-2.8a.8.8 0 0 1-.8-.8z" fill="#30221F" /> : <path d="M9.8 7.3v11.4a.7.7 0 0 0 1 .6l8.6-5.7a.7.7 0 0 0 0-1.2l-8.6-5.7a.7.7 0 0 0-1 .6z" fill="#702F31" />}
    </svg>
  );
}

/* The programme's moments. */
const Hair = (p: IconProps) => <Pen {...p}><circle cx="6.6" cy="17.7" r="2.5" /><circle cx="17.4" cy="17.7" r="2.5" /><path d="M8 15.6 16.3 4M16 15.6 7.7 4" /></Pen>;
/** Threads tied round a wrist. */
const Tying = (p: IconProps) => <Pen {...p}><path d="M7.7 3.3c-.3 4.2-1.4 8.5-3.2 12.9M16.3 3.3c.3 4.2 1.4 8.5 3.2 12.9" /><path d="M6.4 11.3c3.6 1.5 7.6 1.5 11.2 0M6 13.5c3.8 1.6 8.2 1.6 12 0M12 14.7l-2.3 5.6M12 14.7l2.3 5.6" /></Pen>;
/** Joined palms. */
const Blessing = (p: IconProps) => <Pen {...p}><path d="M12 3.2c-1.5 2.7-3.4 6.7-3.9 10.3l-2.9 3.3 3.3 4 3.5-3.7 3.5 3.7 3.3-4-2.9-3.3C15.4 9.9 13.5 5.9 12 3.2zM12 3.2v13.9" /></Pen>;
const Rings = (p: IconProps) => <Pen {...p}><circle cx="8.9" cy="14.5" r="5.3" /><circle cx="15.1" cy="14.5" r="5.3" /><path d="m7.2 6.4 1.7 2.4 1.7-2.4-.9-1.8H8.1z" /></Pen>;
/** A covered tray, carried in the procession. */
const Procession = (p: IconProps) => <Pen {...p}><path d="M4 15.2h16M6 15.2l1.3 3.3h9.4l1.3-3.3M9.2 21h5.6M12 18.5V21" /><path d="M6.2 15.2c.4-5 2.6-7.6 5.8-7.6s5.4 2.6 5.8 7.6M12 7.6V5.7" /><circle cx="12" cy="4.5" r="1.2" /></Pen>;
const Dinner = (p: IconProps) => <Pen {...p}><path d="M7.3 3.7h5.8c.6 4-.3 6.9-2.9 6.9S6.7 7.7 7.3 3.7zM10.2 10.6v9.5M7.7 20.1h5" /><path d="M17.7 20.1V3.7M15.7 3.7v4c0 1.3.8 2.2 2 2.2s2-.9 2-2.2v-4" /></Pen>;
const Music = (p: IconProps) => <Pen {...p}><path d="M9.1 17.5V6.2l9.8-2.4v11.4M9.1 9.6l9.8-2.4" /><ellipse cx="6.7" cy="17.7" rx="2.4" ry="1.9" /><ellipse cx="16.5" cy="15.4" rx="2.4" ry="1.9" /></Pen>;
const Camera = (p: IconProps) => <Pen {...p}><path d="M4.9 7.7h2.9l1.4-2.3h5.6l1.4 2.3h2.9c.6 0 1 .4 1 1v9c0 .6-.4 1-1 1H4.9c-.6 0-1-.4-1-1v-9c0-.6.4-1 1-1z" /><circle cx="12" cy="13" r="3.3" /></Pen>;
/** An open door. */
const Welcome = (p: IconProps) => <Pen {...p}><path d="M5.5 20.5v-16c0-.6.4-1 1-1h11c.6 0 1 .4 1 1v16M3.5 20.5h17" /><path d="m9 20.5 5.7 1.3V7.3L9 5.5zM12.6 13.5v1.3" /></Pen>;

const RULES: [RegExp, (p: IconProps) => ReactNode][] = [
  [/hair|កាត់សក់/i, Hair],
  [/\brings?\b|engage|exchange|ចិញ្ចៀន|បំពាក់/i, Rings],
  [/\b(tying|tie)\b|ចងដៃ|សំពះផ្ទឹម/i, Tying],
  [/monk|bless|prayer|chant|សូត្រមន្ត|ព្រះសង្ឃ|ចម្រើនព្រះបរិត្ត/i, Blessing],
  [/procession|gift|fruit|ហែជំនូន|ជំនូន|ផ្លែឈើ/i, Procession],
  [/dinner|lunch|reception|banquet|meal|party|breakfast|ជប់លៀង|អាហារ|ពិសា/i, Dinner],
  [/music|danc|\bsong|concert|តន្ត្រី|រាំ|ចម្រៀង/i, Music],
  [/photo|picture|ថតរូប/i, Camera],
  [/welcome|arrival|guest|door|ទទួលភ្ញៀវ|ស្វាគមន៍/i, Welcome],
];

/** The icon for a programme entry, from its English or Khmer title; none when the moment isn't one it knows. */
export function momentIcon(titleEn: string, titleKm: string) {
  const text = `${titleEn} ${titleKm}`;
  return RULES.find(([re]) => re.test(text))?.[1] ?? null;
}
