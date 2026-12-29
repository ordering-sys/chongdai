import type { ReactNode } from "react";

/**
 * Ocean Vows' own line icons: one fine stroke, round ends, soft curves, a pearl
 * (a small filled dot) as the recurring mark. All decorative (aria-hidden): the
 * button or link that holds one carries the accessible name.
 */
function Icon({ size = 20, children, strokeWidth = 1.5 }: { size?: number; children: ReactNode; strokeWidth?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {children}
    </svg>
  );
}

type P = { size?: number };

/** RSVP: a folded letter with a pearl seal on its flap. */
export const OvLetterIcon = ({ size }: P) => (
  <Icon size={size}>
    <path d="M3.5 7.5A1.5 1.5 0 0 1 5 6h14a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 19 18H5a1.5 1.5 0 0 1-1.5-1.5z" />
    <path d="M4 7l8 6 8-6" />
    <circle cx="12" cy="13" r="1.6" fill="currentColor" stroke="none" />
  </Icon>
);

/** Gift: a box tied with a silk bow whose tails drift like a ribbon in the breeze. */
export const OvGiftIcon = ({ size }: P) => (
  <Icon size={size}>
    <path d="M4.5 10.5h15v9a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1z" />
    <path d="M3.5 7.5h17v3h-17zM12 7.5v13" />
    <path d="M12 7.5c-1.5-3.5-5-3.8-5.2-1.8C6.6 7.4 9.5 7.6 12 7.5zM12 7.5c1.5-3.5 5-3.8 5.2-1.8.2 1.7-2.7 1.9-5.2 1.8z" />
  </Icon>
);

/** The couple's shell: home. */
export const OvShellIcon = ({ size }: P) => (
  <Icon size={size}>
    <path d="M10 18.5L3.8 11.4c.1-1.8 1-3 2.5-3.5.6-1.6 1.8-2.4 3.3-2.3 1.4-1.3 3.4-1.3 4.8 0 1.5-.1 2.7.7 3.3 2.3 1.5.5 2.4 1.7 2.5 3.5L14 18.5z" />
    <path d="M12 18.5V5M12 18.5L8.3 6.2M12 18.5l3.7-12.3" strokeWidth="1.1" />
    <path d="M10 18.5l-1.8 2h7.6l-1.8-2" />
  </Icon>
);

/** Two prints, a wave on the nearer one: the photographs. */
export const OvPhotosIcon = ({ size }: P) => (
  <Icon size={size}>
    <rect x="3.5" y="6.5" width="13" height="14" rx="1.5" />
    <path d="M7.5 6.5V5A1.5 1.5 0 0 1 9 3.5h10A1.5 1.5 0 0 1 20.5 5v10.5A1.5 1.5 0 0 1 19 17h-2.5" />
    <path d="M3.5 16c1.6-1.8 3.2-1.8 4.8 0s3.2 1.8 4.8 0 2.4-1.5 3.4-.8" strokeWidth="1.2" />
    <circle cx="12.2" cy="10.5" r="1.3" fill="currentColor" stroke="none" />
  </Icon>
);

/** Calendar with a scallop marking the day. */
export const OvCalendarIcon = ({ size }: P) => (
  <Icon size={size}>
    <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
    <path d="M3.5 9.5h17M8 3v4M16 3v4" />
    <path d="M12 18l-3.6-3.4a3.7 3.7 0 0 1 7.2 0zM12 18v-5.6M12 18l-1.9-5M12 18l1.9-5" strokeWidth="1.1" />
  </Icon>
);

/** Clock: a round face with the hands set at the hour. */
export const OvClockIcon = ({ size }: P) => (
  <Icon size={size}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </Icon>
);

/** Location: a pin with a pearl at its heart and a small wave under it. */
export const OvPinIcon = ({ size }: P) => (
  <Icon size={size}>
    <path d="M12 20s-6-5.6-6-10.2A6 6 0 0 1 18 9.8C18 14.4 12 20 12 20z" />
    <circle cx="12" cy="9.8" r="2" fill="currentColor" stroke="none" />
    <path d="M4 21.5c1.4-.8 2.6-.8 4 0s2.6.8 4 0 2.6-.8 4 0 2.6.8 4 0" strokeWidth="1.1" />
  </Icon>
);

/** Directions: a compass needle pointing the way. */
export const OvDirectionsIcon = ({ size }: P) => (
  <Icon size={size}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M15.5 8.5l-2.2 4.8-4.8 2.2 2.2-4.8z" />
  </Icon>
);

/** Two interlocked rings, a pearl set on one. */
export const OvRingsIcon = ({ size }: P) => (
  <Icon size={size}>
    <circle cx="9" cy="14" r="5.5" />
    <circle cx="15" cy="14" r="5.5" />
    <circle cx="9" cy="8" r="1.5" fill="currentColor" stroke="none" />
  </Icon>
);

/** A wine glass pair raised in a toast: the reception. */
export const OvToastIcon = ({ size }: P) => (
  <Icon size={size}>
    <path d="M6 3.5h5l-.6 5a1.9 1.9 0 0 1-3.8 0zM8.5 10.5v8M6.5 19h4" />
    <path d="M13 3.5h5l-.6 5a1.9 1.9 0 0 1-3.8 0zM15.5 10.5v8M13.5 19h4" />
  </Icon>
);

/** A hibiscus in five petals: the ceremony, blessings. */
export const OvFlowerIcon = ({ size }: P) => (
  <Icon size={size}>
    {[0, 72, 144, 216, 288].map((r) => (
      <path key={r} d="M12 12c-2.2-1.6-2.6-5.2 0-7.2 2.6 2 2.2 5.6 0 7.2z" transform={`rotate(${r} 12 12)`} />
    ))}
    <circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none" />
  </Icon>
);

/** A camera: photographs. */
export const OvCameraIcon = ({ size }: P) => (
  <Icon size={size}>
    <path d="M4 8.5A1.5 1.5 0 0 1 5.5 7h2.2l1.4-2h5.8l1.4 2h2.2A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z" />
    <circle cx="12" cy="12.8" r="3.4" />
  </Icon>
);

/** A wave: a schedule item without a better match. */
export const OvWaveIcon = ({ size }: P) => (
  <Icon size={size}>
    <path d="M3 13c2-2.5 4-2.5 6 0s4 2.5 6 0 4-2.5 6 0" />
    <path d="M3 17.5c2-2.5 4-2.5 6 0s4 2.5 6 0 4-2.5 6 0" strokeWidth="1.1" />
    <circle cx="12" cy="7" r="2.2" />
  </Icon>
);

export const OvCloseIcon = ({ size = 18 }: P) => (
  <Icon size={size} strokeWidth={1.4}>
    <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />
  </Icon>
);

export const OvChevronIcon = ({ size = 20, dir = "right" }: P & { dir?: "left" | "right" }) => (
  <Icon size={size}>
    <path d={dir === "right" ? "M9.5 5.5L16 12l-6.5 6.5" : "M14.5 5.5L8 12l6.5 6.5"} />
  </Icon>
);

export const OvExpandIcon = ({ size = 16 }: P) => (
  <Icon size={size}>
    <path d="M14 4h6v6M10 20H4v-6M20 4l-6.5 6.5M4 20l6.5-6.5" />
  </Icon>
);

export const OvPlayIcon = ({ size = 16 }: P) => (
  <Icon size={size}>
    <path d="M8 5.5v13l10-6.5z" fill="currentColor" />
  </Icon>
);

export const OvPauseIcon = ({ size = 16 }: P) => (
  <Icon size={size}>
    <path d="M8.5 5.5v13M15.5 5.5v13" strokeWidth="2.2" />
  </Icon>
);

/**
 * The music button's mark, for the pearl medallion: a note while it plays, its
 * three soft waves rising and falling; the note with a fine stroke through it when off.
 */
export function OvMusicIcon({ playing }: { playing: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="ov-music">
      <path d="M9 17.5V6.2l8-1.7v11" />
      <ellipse cx="7" cy="17.5" rx="2.2" ry="1.8" fill="currentColor" />
      <ellipse cx="15" cy="15.5" rx="2.2" ry="1.8" fill="currentColor" />
      {playing ? (
        <g className="ov-music-waves" strokeWidth="1.1">
          <path d="M19.5 8.5c.8.9.8 2.1 0 3" />
          <path d="M21.2 7.2c1.5 1.7 1.5 3.9 0 5.6" />
        </g>
      ) : (
        <path d="M4 4l16 16" strokeWidth="1.3" />
      )}
    </svg>
  );
}

/** Picks a schedule icon from the item's English title; a wave when nothing fits. */
export function scheduleIcon(titleEn: string) {
  const t = titleEn.toLowerCase();
  if (/recept|dinner|party|banquet|lunch|toast/.test(t)) return OvToastIcon;
  if (/ring|vow|hand|tying|engag|exchange/.test(t)) return OvRingsIcon;
  if (/photo|portrait/.test(t)) return OvCameraIcon;
  if (/monk|bless|hair|ceremon|procession|pray/.test(t)) return OvFlowerIcon;
  return OvWaveIcon;
}
