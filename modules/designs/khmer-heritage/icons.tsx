import type { ComponentType, ReactNode } from "react";

/**
 * Khmer Heritage's own line icons: one fine stroke with round ends, calm
 * proportions, and a small lozenge (the shape of the kbach crest) as the
 * recurring mark. All decorative (aria-hidden): the button or link holding
 * one carries the accessible name. Ceremony icons are plain outlines of
 * objects (a footed tray, rings, a thread), never figures or sacred images.
 */
function Icon({ size = 20, children, strokeWidth = 1.45 }: { size?: number; children: ReactNode; strokeWidth?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {children}
    </svg>
  );
}

type P = { size?: number };
/** The recurring mark: a small filled lozenge. */
const Lozenge = ({ x, y, s = 1.7 }: { x: number; y: number; s?: number }) => <path d={`M${x} ${y - s * 1.3}L${x + s} ${y}L${x} ${y + s * 1.3}L${x - s} ${y}Z`} fill="currentColor" stroke="none" />;

/** RSVP: a letter whose flap is held by a lozenge seal. */
export const KhLetterIcon = ({ size }: P) => (
  <Icon size={size}>
    <rect x="3.5" y="6" width="17" height="12.5" rx="1.2" />
    <path d="M4 6.6l8 6.2 8-6.2" />
    <Lozenge x={12} y={12.9} />
  </Icon>
);

/** Gift: a covered gift on a small footed tray. */
export const KhGiftIcon = ({ size }: P) => (
  <Icon size={size}>
    <path d="M6 10.5h12v6.5H6z" />
    <path d="M5 8h14v2.5H5zM12 8v9" />
    <path d="M12 8c-1.3-3-4.4-3.3-4.6-1.6C7.2 7.8 9.8 8 12 8zM12 8c1.3-3 4.4-3.3 4.6-1.6.2 1.4-2.4 1.6-4.6 1.6z" />
    <path d="M4 19.5h16M8.5 17v2.5M15.5 17v2.5" />
  </Icon>
);

export const KhCalendarIcon = ({ size }: P) => (
  <Icon size={size}>
    <rect x="3.5" y="5" width="17" height="15.5" rx="1.5" />
    <path d="M3.5 9.5h17M8 3v4M16 3v4" />
    <Lozenge x={12} y={15} s={2} />
  </Icon>
);

export const KhClockIcon = ({ size }: P) => (
  <Icon size={size}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.2V12l3.2 2" />
  </Icon>
);

export const KhPinIcon = ({ size }: P) => (
  <Icon size={size}>
    <path d="M12 20.5s-6-5.6-6-10.3A6 6 0 0 1 18 10.2c0 4.7-6 10.3-6 10.3z" />
    <Lozenge x={12} y={10} s={1.9} />
  </Icon>
);

export const KhDirectionsIcon = ({ size }: P) => (
  <Icon size={size}>
    <path d="M12 2.8l9.2 9.2-9.2 9.2L2.8 12z" />
    <path d="M9 14.5v-2.2a1.5 1.5 0 0 1 1.5-1.5H15M13 8.8l2 2-2 2" />
  </Icon>
);

export const KhCloseIcon = ({ size = 18 }: P) => (
  <Icon size={size} strokeWidth={1.6}>
    <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />
  </Icon>
);

export const KhChevronIcon = ({ size = 22, dir }: P & { dir: "left" | "right" }) => (
  <Icon size={size} strokeWidth={1.6}>
    <path d={dir === "left" ? "M14.5 6l-6 6 6 6" : "M9.5 6l6 6-6 6"} />
  </Icon>
);

export const KhExpandIcon = ({ size = 16 }: P) => (
  <Icon size={size}>
    <path d="M4.5 9V4.5H9M15 4.5h4.5V9M19.5 15v4.5H15M9 19.5H4.5V15" />
  </Icon>
);

export const KhPlayIcon = ({ size = 20 }: P) => (
  <Icon size={size}>
    <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" />
  </Icon>
);

export const KhPauseIcon = ({ size = 20 }: P) => (
  <Icon size={size}>
    <path d="M8 5.5v13M16 5.5v13" strokeWidth="2.2" />
  </Icon>
);

/** Copy (used by the gift sheet's account line). */
export const KhCopyIcon = ({ size = 18 }: P) => (
  <Icon size={size}>
    <rect x="8.5" y="8.5" width="11" height="11" rx="1.5" />
    <path d="M15.5 8.5V6a1.5 1.5 0 0 0-1.5-1.5H6A1.5 1.5 0 0 0 4.5 6v8A1.5 1.5 0 0 0 6 15.5h2.5" />
  </Icon>
);

/**
 * The music medallion's mark: a note on the emerald centre; while the song
 * plays, two soft arcs breathe beside it (theme.css), never spinning.
 */
export function KhMusicMark({ playing }: { playing: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="relative">
      <path d="M9.5 17.5V6.5l7-1.8v10.8" />
      <circle cx="7.6" cy="17.6" r="2.1" fill="currentColor" stroke="none" />
      <circle cx="14.6" cy="15.6" r="2.1" fill="currentColor" stroke="none" />
      {playing ? (
        <g className="kh-music-arcs" strokeWidth="1.3">
          <path d="M19.4 8.6a4.5 4.5 0 0 1 0 5.4" />
          <path d="M21.4 6.8a7.5 7.5 0 0 1 0 9" opacity="0.6" />
        </g>
      ) : (
        <path d="M4 4l16 16" strokeWidth="1.5" />
      )}
    </svg>
  );
}

/* ----- Ceremonies ------------------------------------------------------- */

/** Gifts carried in procession: a footed offering tray with covered bowls. */
export const KhTrayIcon = ({ size }: P) => (
  <Icon size={size}>
    <path d="M4 13.5h16" />
    <path d="M5.5 13.5c.6 2 3.3 3.2 6.5 3.2s5.9-1.2 6.5-3.2" />
    <path d="M10 16.6l-1 3h6l-1-3" />
    <path d="M7 13.5a3 3 0 0 1 6 0M11.5 13.5a3.2 3.2 0 0 1 6.4 0" />
    <Lozenge x={10} y={8.6} s={1.3} />
    <Lozenge x={14.7} y={8.4} s={1.3} />
  </Icon>
);

/** The engagement or wedding rings. */
export const KhRingsIcon = ({ size }: P) => (
  <Icon size={size}>
    <circle cx="9" cy="14" r="5" />
    <circle cx="15" cy="12" r="5" />
    <Lozenge x={15} y={5.6} s={1.4} />
  </Icon>
);

/** Wrist-tying: a loop of blessing thread with its knot. */
export const KhThreadIcon = ({ size }: P) => (
  <Icon size={size}>
    <ellipse cx="12" cy="12" rx="7.5" ry="4.5" />
    <path d="M12 16.5c-1.2 1.2-1.6 2.6-1.2 4M12 16.5c1.2 1.2 1.6 2.6 1.2 4" />
    <circle cx="12" cy="16.5" r="1" fill="currentColor" stroke="none" />
  </Icon>
);

/** A blessing: a lotus bud (a flower offering, not a figure). */
export const KhLotusIcon = ({ size }: P) => (
  <Icon size={size}>
    <path d="M12 4c2.8 2.6 3.8 6 3 9.3-.6 2.2-1.8 3.7-3 4.7-1.2-1-2.4-2.5-3-4.7C8.2 10 9.2 6.6 12 4z" />
    <path d="M9.3 9.5C6.6 9.8 5 11.8 5.4 14.6c2.4.4 4.6.2 6.6-1M14.7 9.5c2.7.3 4.3 2.3 3.9 5.1-2.4.4-4.6.2-6.6-1" />
    <path d="M12 18v2.5" />
  </Icon>
);

/** The hair-cutting ceremony: a comb and scissors. */
export const KhScissorsIcon = ({ size }: P) => (
  <Icon size={size}>
    <circle cx="7" cy="17" r="2.5" />
    <circle cx="13" cy="17" r="2.5" />
    <path d="M8.6 15.2L15.5 4M11.4 15.2L4.5 4" />
    <path d="M17 7h3.5M17 9.5h3.5M17 12h3.5M17 5.5v8" />
  </Icon>
);

/** The reception or dinner: a covered dish. */
export const KhDishIcon = ({ size }: P) => (
  <Icon size={size}>
    <path d="M3.5 17h17" />
    <path d="M5 17a7 7 0 0 1 14 0" />
    <path d="M12 8.5V7" />
    <Lozenge x={12} y={5.4} s={1.3} />
    <path d="M7 19.5h10" />
  </Icon>
);

/** Music and dance. */
export const KhMusicIcon = ({ size }: P) => (
  <Icon size={size}>
    <path d="M9 17.5V6.5l9-2v10.8" />
    <circle cx="7" cy="17.5" r="2.1" />
    <circle cx="16" cy="15.3" r="2.1" />
  </Icon>
);

/** Photographs. */
export const KhCameraIcon = ({ size }: P) => (
  <Icon size={size}>
    <path d="M4 8.5h3l1.6-2.2h6.8L17 8.5h3v10H4z" />
    <circle cx="12" cy="13.3" r="3.3" />
  </Icon>
);

/** Welcome and procession: a ceremonial parasol. */
export const KhParasolIcon = ({ size }: P) => (
  <Icon size={size}>
    <path d="M3.5 11c1.5-4.2 4.7-6.5 8.5-6.5s7 2.3 8.5 6.5c-1-.8-2.3-.8-3.3 0-1-.8-2.4-.8-3.4 0-1-.8-2.4-.8-3.4 0-1-.8-2.4-.8-3.4 0-1-.8-2.3-.8-3.5 0z" />
    <path d="M12 4.5V3M12 11v9.5" />
    <Lozenge x={12} y={2} s={1} />
  </Icon>
);

/** Golden shower blossom: five rounded petals (the design's flower), the fallback. */
export const KhBlossomIcon = ({ size }: P) => (
  <Icon size={size}>
    {[0, 72, 144, 216, 288].map((a) => (
      <ellipse key={a} cx="12" cy="7.2" rx="2.6" ry="3.6" transform={`rotate(${a} 12 12)`} />
    ))}
    <circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none" />
  </Icon>
);

type IconC = ComponentType<P>;
/** Keywords in the host's own titles (English and Khmer) → the icon for that part of the day. */
const RULES: [RegExp, IconC][] = [
  [/\bhair|កាត់សក់/i, KhScissorsIcon],
  [/wrist|\btying|thread|ចងដៃ|សំពះផ្ទឹម/i, KhThreadIcon],
  [/\bmonks?\b|bless|\bpray|chant|សូត្រ|ព្រះសង្ឃ|ចម្រើនព្រះបរិត្ត/i, KhLotusIcon],
  [/\brings?\b|engage|ចិញ្ចៀន|ភ្ជាប់ពាក្យ/i, KhRingsIcon],
  [/proces|gift|tray|dowry|ហែ|ជំនូន|ស្លា|ជូនខាន់|ចូលរោង/i, KhTrayIcon],
  [/dinner|lunch|reception|banquet|meal|feast|ពិសា|អាហារ|ជប់លៀង|លៀង/i, KhDishIcon],
  [/danc|music|band|song|រាំ|តន្ត្រី|ចម្រៀង/i, KhMusicIcon],
  [/photo|picture|ថតរូប|រូបថត/i, KhCameraIcon],
  [/welcome|guest|arriv|ទទួល|ស្វាគមន៍|ភ្ញៀវ/i, KhParasolIcon],
];

/** The icon for one schedule item, from its titles; the golden shower blossom when nothing matches. */
export function ceremonyIcon(titleEn: string, titleKm: string): IconC {
  const text = `${titleEn} ${titleKm}`;
  return RULES.find(([re]) => re.test(text))?.[1] ?? KhBlossomIcon;
}
