import type { ComponentType, ReactNode } from "react";

/**
 * Parisian Letters' own line icons, drawn as if with a steel nib: a fine stroke,
 * square joints, and one short second line where an engraver would shade. All
 * decorative (aria-hidden): the button or link holding one carries the name.
 */
function Icon({ size = 20, children, strokeWidth = 1.4 }: { size?: number; children: ReactNode; strokeWidth?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="miter" aria-hidden className="shrink-0">
      {children}
    </svg>
  );
}
type P = { size?: number };

/** Reply: a fountain-pen nib over its line. */
export const PlNibIcon = ({ size }: P) => (
  <Icon size={size}>
    <path d="M19.5 4.5l-4.2-.6L7 12.2 4.6 19.4l7.2-2.4 8.3-8.3z" />
    <path d="M4.6 19.4l6-6" />
    <circle cx="11.6" cy="12.4" r="1.2" />
    <path d="M13 20.2h7" />
  </Icon>
);
/** Gift: an enclosure envelope tied with a ribbon. */
export const PlEnclosureIcon = ({ size }: P) => (
  <Icon size={size}>
    <path d="M3.5 7.5h17v11h-17z" />
    <path d="M3.5 13h6.8M13.7 13h6.8M12 7.5v3.8M12 14.7v3.8" />
    <path d="M12 13c-2.6-2.6-4-1.4-3.6 0 .3 1.3 2 1.3 3.6 0zM12 13c2.6-2.6 4-1.4 3.6 0-.3 1.3-2 1.3-3.6 0z" />
  </Icon>
);
/** A leaf of a desk calendar, its corner turned. */
export const PlCalendarIcon = ({ size }: P) => (
  <Icon size={size}>
    <path d="M4.5 5.5h15v10.3l-3.7 3.7H4.5z" />
    <path d="M19.5 15.8h-3.7v3.7M4.5 9h15M8.5 3.5v3.4M15.5 3.5v3.4M8 12.3h5M8 15.2h3" />
  </Icon>
);
export const PlClockIcon = ({ size }: P) => (
  <Icon size={size}>
    <circle cx="12" cy="12" r="8.2" />
    <path d="M12 7.2V12l3.2 2M12 3.8v1M20.2 12h-1M12 20.2v-1M3.8 12h1" />
  </Icon>
);
/** Directions: a folded street plan with a mark on it. */
export const PlPlanIcon = ({ size }: P) => (
  <Icon size={size}>
    <path d="M3.5 6.5l5.6-2 5.8 2 5.6-2v13l-5.6 2-5.8-2-5.6 2z" />
    <path d="M9.1 4.5v13M14.9 14.5v5M14.9 12.2c2-2 2.6-3 2.6-4a2.6 2.6 0 0 0-5.2 0c0 1 .6 2 2.6 4z" />
  </Icon>
);
/** Turn the postcard over. */
export const PlTurnIcon = ({ size }: P) => (
  <Icon size={size}>
    <path d="M7 5.5h10v7M17 18.5H7v-7" />
    <path d="M14.6 10.4l2.4 2.4 2.4-2.4M9.4 13.6L7 11.2l-2.4 2.4" />
  </Icon>
);
export const PlExpandIcon = ({ size }: P) => <Icon size={size}><path d="M14 4.5h5.5V10M10 19.5H4.5V14M19.5 4.5l-6 6M4.5 19.5l6-6" /></Icon>;
export const PlCloseIcon = ({ size }: P) => <Icon size={size} strokeWidth={1.7}><path d="M5.5 5.5l13 13M18.5 5.5l-13 13" /></Icon>;
export const PlChevronIcon = ({ size, dir }: P & { dir: "left" | "right" }) => <Icon size={size ?? 22} strokeWidth={1.7}><path d={dir === "left" ? "M20 12H5M10 6.5L4.5 12l5.5 5.5" : "M4 12h15M14 6.5l5.5 5.5-5.5 5.5"} /></Icon>;

/** The music button's mark: a tuning fork's note in brass, with sound breathing round it while the song plays, struck through when off. */
export function PlMusicMark({ playing }: { playing: boolean }) {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden>
      <path d="M10.6 17.6V7.4l7-1.7v10.1" />
      <path d="M10.6 10.2l7-1.7" strokeWidth="1" />
      <ellipse cx="8.7" cy="17.8" rx="2.1" ry="1.6" transform="rotate(-18 8.7 17.8)" fill="currentColor" />
      <ellipse cx="15.7" cy="16" rx="2.1" ry="1.6" transform="rotate(-18 15.7 16)" fill="currentColor" />
      {playing ? <path className="pl-music-arcs" d="M3.6 9.2a10.4 10.4 0 0 0 0 7.6M22.4 9.2a10.4 10.4 0 0 1 0 7.6" strokeWidth="1.2" /> : <path d="M4.5 4.5l17 17" strokeWidth="1.8" />}
    </svg>
  );
}

const Rings = ({ size }: P) => <Icon size={size}><circle cx="9" cy="14.5" r="5" /><circle cx="15" cy="14.5" r="5" /><path d="M7.4 6.2L9 4.6l1.6 1.6L9 8.6zM8 4.6h2" /></Icon>;
const Scissors = ({ size }: P) => <Icon size={size}><circle cx="7" cy="18" r="2.4" /><circle cx="17" cy="18" r="2.4" /><path d="M8.4 16L16.5 4M15.6 16L7.5 4" /></Icon>;
const Thread = ({ size }: P) => <Icon size={size}><path d="M3 9.5c4 3.4 14 3.4 18 0M3 12.5c4 3.4 14 3.4 18 0" /><path d="M12 13.4c-2.2-1.8-3.8-.8-3.4.6.4 1.1 2 1 3.4-.6 1.4 1.6 3 1.7 3.4.6.4-1.4-1.2-2.4-3.4-.6zM11.4 14.4L9.6 20M12.6 14.4l1.8 5.6" /></Icon>;
const Offering = ({ size }: P) => <Icon size={size}><path d="M4 13h16c-.6 3.8-3.6 6-8 6s-7.4-2.2-8-6zM8.5 19.5h7" /><path d="M12 12.6c-2.3-2.2-2.3-5 0-7.6 2.3 2.6 2.3 5.4 0 7.6zM9.6 10.4C8 9.4 6.6 9.5 5.4 10.4M14.4 10.4c1.6-1 3-.9 4.2 0" /></Icon>;
const Tray = ({ size }: P) => <Icon size={size}><path d="M3.5 13.5h17l-2 3h-13zM8 16.5l-1 3h10l-1-3" /><path d="M7 13.5c0-3 2-5 5-5s5 2 5 5M12 8.5V6M10.6 5.2c.4-1 2.4-1 2.8 0-.4 1-2.4 1-2.8 0z" /></Icon>;
const Dinner = ({ size }: P) => <Icon size={size}><circle cx="12" cy="12.5" r="5.4" /><circle cx="12" cy="12.5" r="3" strokeWidth="0.9" /><path d="M4 4.5v15M2.6 4.5v3.7c0 .9.6 1.4 1.4 1.4s1.4-.5 1.4-1.4V4.5M20 19.5v-15c-1.6 1.6-2 5-1.6 8H20" /></Icon>;
const Music = ({ size }: P) => <Icon size={size}><path d="M9 17.2V6.8l9-2.3v10.3M9 9.9l9-2.3" /><circle cx="7" cy="17.3" r="2" /><circle cx="16" cy="14.8" r="2" /></Icon>;
const Camera = ({ size }: P) => <Icon size={size}><path d="M3.8 8h3.7L9 5.8h6L16.5 8h3.7v10.7H3.8z" /><circle cx="12" cy="13" r="3.4" /><path d="M17.4 10.4h.6" /></Icon>;
/** Welcome: a front door with its fanlight. */
const Door = ({ size }: P) => <Icon size={size}><path d="M6 20V10a6 6 0 0 1 12 0v10M4 20h16M6 11h12M12 4v7M12 11v9M14 15.4v.6" /></Icon>;
/** A hydrangea floret, the design's flower: when nothing else fits. */
export const PlFloretIcon = ({ size }: P) => (
  <Icon size={size}>
    <path d="M11 11C7.6 11 5.4 9 5.8 5.8 9 5.4 11 7.6 11 11zM13 11c0-3.4 2-5.6 5.2-5.2C18.6 9 16.4 11 13 11zM13 13c3.4 0 5.6 2 5.2 5.2C15 18.6 13 16.4 13 13zM11 13c0 3.4-2 5.6-5.2 5.2C5.4 15 7.6 13 11 13z" />
    <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
  </Icon>
);

/** Words in the host's own titles (English and Khmer), and the icon for that part of the day. */
const RULES: [RegExp, ComponentType<P>][] = [
  [/\bhair|កាត់សក់/i, Scissors],
  [/wrist|\btying|thread|ចងដៃ|សំពះផ្ទឹម/i, Thread],
  [/\bmonks?\b|bless|\bpray|chant|សូត្រ|ព្រះសង្ឃ|ចម្រើនព្រះបរិត្ត/i, Offering],
  [/\brings?\b|engage|ចិញ្ចៀន|ភ្ជាប់ពាក្យ/i, Rings],
  [/proces|gift|tray|dowry|ហែ|ជំនូន|ស្លា|ជូនខាន់|ចូលរោង/i, Tray],
  [/dinner|lunch|reception|banquet|meal|feast|ពិសា|អាហារ|ជប់លៀង|លៀង/i, Dinner],
  [/danc|music|band|song|រាំ|តន្ត្រី|ចម្រៀង/i, Music],
  [/photo|picture|ថតរូប|រូបថត/i, Camera],
  [/welcome|guest|arriv|ទទួល|ស្វាគមន៍|ភ្ញៀវ/i, Door],
];
export function ceremonyIcon(titleEn: string, titleKm: string): ComponentType<P> {
  const text = `${titleEn} ${titleKm}`;
  return RULES.find(([re]) => re.test(text))?.[1] ?? PlFloretIcon;
}
