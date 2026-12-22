import "./night.css";

/**
 * Gilded Card's own icons for its tab bar: fine gold line drawings in the same
 * hand as the card's lotus crest and corner flourishes (1.3 stroke, round ends),
 * instead of the app's stock icons. Decorative only (aria-hidden).
 */

type P = { size?: number };

function Svg({ size = 22, children }: P & { children: React.ReactNode }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {children}
    </svg>
  );
}

/** Home: the card's three-petal lotus on its baseline. */
export const GcLotusIcon = (p: P) => (
  <Svg {...p}>
    <path d="M12 3.5c-2.2 3-2.2 7.5 0 11.5 2.2-4 2.2-8.5 0-11.5Z" />
    <path d="M12 15c-3-1.5-6-4.5-6.8-8.3 3 .8 5.6 3.8 6.8 8.3Z" />
    <path d="M12 15c3-1.5 6-4.5 6.8-8.3-3 .8-5.6 3.8-6.8 8.3Z" />
    <path d="M3.5 18.5h17" />
    <path d="M7 20.5h10" opacity=".6" />
  </Svg>
);

/** Schedule: a rolled programme scroll with ruled lines. */
export const GcScrollIcon = (p: P) => (
  <Svg {...p}>
    <path d="M6.5 4h11a2 2 0 0 1 0 4H17v10.5a2 2 0 0 1-2 2H5.5" />
    <path d="M6.5 4a2 2 0 0 0-2 2v12.5a2 2 0 0 0 2 2 2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Z" />
    <path d="M11 10.5h3.5M11 13.5h3.5M11 16.5h2" />
  </Svg>
);

/** Photos: a framed print with a double rule, a hill and a moon. */
export const GcFrameIcon = (p: P) => (
  <Svg {...p}>
    <rect x="3.5" y="4.5" width="17" height="15" />
    <rect x="5.8" y="6.8" width="12.4" height="10.4" opacity=".6" />
    <path d="M6 17l4-4.2 2.6 2.6L14.6 13l3.4 4" />
    <circle cx="15" cy="9.6" r="1.2" />
  </Svg>
);

/** Venue: a pin whose head holds a small diamond, the card's divider mark. */
export const GcPinIcon = (p: P) => (
  <Svg {...p}>
    <path d="M12 21s6.5-6 6.5-11.2a6.5 6.5 0 0 0-13 0C5.5 15 12 21 12 21Z" />
    <path d="M12 7.2l2.4 2.4L12 12l-2.4-2.4Z" />
  </Svg>
);

/** Gift: a box tied with a ribbon whose ends curl like the corner flourishes. */
export const GcGiftIcon = (p: P) => (
  <Svg {...p}>
    <path d="M4.5 10h15v10h-15zM3.5 7.5h17V10h-17zM12 7.5V20" />
    <path d="M12 7.5C10.5 4 7 3.5 7 5.6 7 7.4 10.3 7.5 12 7.5Z" />
    <path d="M12 7.5c1.5-3.5 5-4 5-1.9 0 1.8-3.3 1.9-5 1.9Z" />
  </Svg>
);

/** RSVP: an envelope closed with a round wax seal. */
export const GcEnvelopeIcon = (p: P) => (
  <Svg {...p}>
    <path d="M3 6.5h18v12H3z" />
    <path d="M3 6.5l9 6.5 9-6.5" />
    <circle cx="12" cy="13" r="2.4" fill="currentColor" stroke="none" />
  </Svg>
);

/**
 * The music button: a gold note in the card's line style with two sound arcs
 * that breathe while the song plays; when it's off, a fine stroke crosses the arcs.
 */
export function GcMusicIcon({ playing }: { playing: boolean }) {
  return (
    <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="#B08D3C" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M9 17.5V5.5l7-1.6" />
      <ellipse cx="6.6" cy="17.6" rx="2.6" ry="2" fill="#B08D3C" stroke="none" />
      {playing ? (
        <>
          <path className="gc-wave" d="M14.5 9.5c1.2 1 1.2 3 0 4" />
          <path className="gc-wave gc-wave-2" d="M17 7.5c2.4 2 2.4 6 0 8" />
        </>
      ) : (
        <>
          <path d="M14.5 9.5c1.2 1 1.2 3 0 4M17 7.5c2.4 2 2.4 6 0 8" opacity=".35" />
          <path d="M13.5 6.5l6 10" />
        </>
      )}
    </svg>
  );
}
