/**
 * Blush Pavilion's own icons: fine 1.6 strokes with rounded ends, each drawn
 * from the invitation itself (the pavilion's roof, a blossom, a sealed letter),
 * so the menu belongs to this design rather than to the app.
 */
type IconProps = { size?: number; className?: string };

const Svg = ({ size = 22, className, children }: IconProps & { children: React.ReactNode }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
    className={className}
  >
    {children}
  </svg>
);

/** Home: the pavilion's tiered roof over an arched doorway. */
export function PvHomeIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 2.8v1.6M5 9.2c2.6-.6 4.8-2.2 7-4.8 2.2 2.6 4.4 4.2 7 4.8" />
      <path d="M3.5 13c3-.5 5.8-2 8.5-4.6 2.7 2.6 5.5 4.1 8.5 4.6" />
      <path d="M6 12.6V21M18 12.6V21M4 21h16" />
      <path d="M10 21v-3.2a2 2 0 0 1 4 0V21" />
    </Svg>
  );
}

/** Programme: a clock face with a cherry blossom resting on its rim. */
export function PvProgrammeIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M15.6 5.2A7.6 7.6 0 1 0 18.8 9" />
      <path d="M11 9v4.2l2.8 1.8" />
      <g strokeWidth="1.3">
        <circle cx="18.6" cy="4.8" r="0.9" fill="currentColor" stroke="none" />
        <path d="M18.6 3.9c-.2-1.2.3-2 1-2.1.6.5.4 1.4-1 2.1zM19.5 4.6c1-.7 2-.6 2.3 0-.3.7-1.2.9-2.3 0zM19.1 5.7c.8.9.9 1.8.3 2.2-.7-.2-.9-1.1-.3-2.2zM18 5.6c-.9.8-1.8.8-2.2.2.3-.7 1.1-.9 2.2-.2zM17.8 4.5c-1.1-.5-1.4-1.3-1-1.9.7 0 1.2.8 1 1.9z" />
      </g>
    </Svg>
  );
}

/** Venue: a pin holding a small pavilion roof. */
export function PvVenueIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 21.4c-4.2-4.5-6.6-8-6.6-11.2a6.6 6.6 0 0 1 13.2 0c0 3.2-2.4 6.7-6.6 11.2z" />
      <path d="M8.9 10.6c1.2-.3 2.2-1 3.1-2.1.9 1.1 1.9 1.8 3.1 2.1M10.2 10.4v2.4M13.8 10.4v2.4" />
    </Svg>
  );
}

/** Gift: a box tied with a ribbon, a blossom for the bow. */
export function PvGiftIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="4" y="10" width="16" height="10.5" rx="1.6" />
      <path d="M3 10h18M12 10v10.5" />
      <path d="M12 9.6c-1.6-2.6-4.6-3.6-5-1.8-.3 1.5 2.4 2 5 1.8zM12 9.6c1.6-2.6 4.6-3.6 5-1.8.3 1.5-2.4 2-5 1.8z" />
    </Svg>
  );
}

/** Reply: a letter closed with a round wax seal. */
export function PvLetterIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3" y="5.5" width="18" height="13" rx="1.8" />
      <path d="M3.6 6.4 12 13l8.4-6.6" />
      <circle cx="12" cy="13.6" r="2" fill="currentColor" stroke="none" opacity="0.85" />
    </Svg>
  );
}

/** Calendar: a page with its rings, a blossom marking the day. */
export function PvCalendarIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
      <path d="M3.5 9.6h17M8 3v3.6M16 3v3.6" />
      <path d="M12 12.6c.9-.8 1.9-.6 2 .3.1.8-.8 1.3-2 1.2 1.1.5 1.4 1.4.8 1.9-.7.5-1.5-.1-1.8-1.2-.3 1.1-1.1 1.7-1.8 1.2-.6-.5-.3-1.4.8-1.9-1.2.1-2.1-.4-2-1.2.1-.9 1.1-1.1 2-.3-.2-1.1.2-1.9 1-1.9s1.2.8 1 1.9z" strokeWidth="1.2" />
    </Svg>
  );
}

/**
 * Pavilion's "&" between the couple's names: an upright serif ampersand in gold,
 * a little smaller than the names (the italic swash "&" read as a squiggle).
 */
export function PvAnd({ className }: { className?: string }) {
  return <span className={"font-serif not-italic font-normal text-[0.8em] text-pv-gold-deep " + (className ?? "")}>&amp;</span>;
}
