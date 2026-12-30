import type { ReactNode } from "react";

/**
 * Celestial Love's icons: one 24 px grid, a 1.5 px line with round joins and, where
 * there is room for it, one small star. Drawn for 20 to 26 px. Always decorative; the
 * control they sit in carries the words.
 */
export type IconProps = { size?: number; className?: string };

function Engraved({ size = 24, className, children }: IconProps & { children: ReactNode }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      {children}
    </svg>
  );
}
/** A filled four-pointed star round `x`, `y`. */
const Star = ({ x, y, r = 2.6 }: { x: number; y: number; r?: number }) => <path stroke="none" fill="currentColor" d={`M${x} ${y - r}l${r * 0.28} ${r * 0.72} ${r * 0.72} ${r * 0.28}-${r * 0.72} ${r * 0.28}-${r * 0.28} ${r * 0.72}-${r * 0.28}-${r * 0.72}-${r * 0.72}-${r * 0.28} ${r * 0.72}-${r * 0.28}z`} />;

/** The portrait in its two orbits (home). */
export const OrbitIcon = (p: IconProps) => <Engraved {...p}><ellipse cx="12" cy="12" rx="10" ry="4.9" transform="rotate(36 12 12)" /><ellipse cx="12" cy="12" rx="10" ry="4.9" transform="rotate(-36 12 12)" /><Star x={12} y={12} r={2.9} /></Engraved>;
export const ClockIcon = (p: IconProps) => <Engraved {...p}><circle cx="12" cy="12" r="8.7" /><path d="M12 7v5.2l3.3 2M12 3.3v1.4M20.7 12h-1.4M12 20.7v-1.4M3.3 12h1.4" /></Engraved>;
/** Three stars joined: the photographs' chart. */
export const ChartIcon = (p: IconProps) => <Engraved {...p}><path d="m6.4 15.6 3.4-5.6M12.8 9.7l4.3 5.7M18.2 14.8l.9-6.7" /><Star x={5.2} y={17.8} r={3.4} /><Star x={11.2} y={7.8} r={3.4} /><Star x={18.2} y={17.6} r={3.4} /><Star x={19.4} y={5.4} r={3} /></Engraved>;
/** A pin with a compass point in it. */
export const PinIcon = (p: IconProps) => <Engraved {...p}><path d="M12 21.4c-4.4-4.7-6.6-8.4-6.6-11.3a6.6 6.6 0 0 1 13.2 0c0 2.9-2.2 6.6-6.6 11.3z" /><Star x={12} y={10} r={3.8} /></Engraved>;
export const GiftIcon = (p: IconProps) => <Engraved {...p}><path d="M4.8 11.5v8.2c0 .5.4.9.9.9h12.6c.5 0 .9-.4.9-.9v-8.2M3.6 7.9h16.8v3.6H3.6zM12 7.9v12.7" /><path d="M12 7.7C9 7.7 7 6.5 7.3 4.7c.4-2 3.6-1.7 4.7 3 1.1-4.7 4.3-5 4.7-3 .3 1.8-1.7 3-4.7 3z" /></Engraved>;
/** An envelope with a star for a seal. */
export const ReplyIcon = (p: IconProps) => <Engraved {...p}><path d="M4.4 5.8h15.2c.6 0 1 .4 1 1v10.4c0 .6-.4 1-1 1H4.4c-.6 0-1-.4-1-1V6.8c0-.6.4-1 1-1zM3.8 6.6l6 5M20.2 6.6l-6 5" /><Star x={12} y={12.4} r={3.4} /></Engraved>;
export const CalendarIcon = (p: IconProps) => <Engraved {...p}><path d="M5.2 5.2h13.6c.6 0 1 .4 1 1v13c0 .6-.4 1-1 1H5.2c-.6 0-1-.4-1-1v-13c0-.6.4-1 1-1zM4.3 9.6h15.4M8.3 3.2v3.6M15.7 3.2v3.6" /><Star x={12} y={14.8} r={3.4} /></Engraved>;
export const DirectionsIcon = (p: IconProps) => <Engraved {...p}><path d="m20.4 3.6-6.9 16.8-2.6-7.3-7.3-2.6z" /><path d="m10.9 13.1 4.2-4.2" /></Engraved>;
export const CloseIcon = (p: IconProps) => <Engraved {...p}><path d="m6 6 12 12M18 6 6 18" /></Engraved>;
export const ZoomIcon = ({ out, ...p }: IconProps & { out?: boolean }) => <Engraved {...p}><circle cx="10.5" cy="10.5" r="6.3" /><path d="m15.2 15.2 5 5M7.8 10.5h5.4" />{!out && <path d="M10.5 7.8v5.4" />}</Engraved>;
export const ChevronIcon = ({ dir, ...p }: IconProps & { dir: "left" | "right" }) => <Engraved {...p}><path d={dir === "left" ? "m14.5 5-7 7 7 7" : "m9.5 5 7 7-7 7"} /></Engraved>;
export const PlayIcon = (p: IconProps) => <Engraved {...p}><path fill="currentColor" d="M8.4 5.6v12.8L18.6 12z" /></Engraved>;
export const PauseIcon = (p: IconProps) => <Engraved {...p}><path strokeWidth="2.6" d="M8.7 6.2v11.6M15.3 6.2v11.6" /></Engraved>;
export const ReplayIcon = (p: IconProps) => <Engraved {...p}><path d="M5.2 8.2A8 8 0 1 1 4 12.6M4.6 3.9v4.6h4.6" /></Engraved>;
/** Every photo at once. */
export const IndexIcon = (p: IconProps) => <Engraved {...p}><path d="M4.4 4.4h6v6h-6zM13.6 4.4h6v6h-6zM4.4 13.6h6v6h-6z" /><Star x={16.6} y={16.6} r={4} /></Engraved>;
/** A photo that can't be shown. */
export const MissingIcon = (p: IconProps) => <Engraved {...p}><path d="M4.8 5.2h14.4c.5 0 .9.4.9.9v11.8c0 .5-.4.9-.9.9H4.8c-.5 0-.9-.4-.9-.9V6.1c0-.5.4-.9.9-.9zM4 16.2l4.4-4.6 3.6 3.8 2.6-2.6 5.4 5.2M4 4l16 16" /></Engraved>;

/** The music button: a blue enamel medallion with an engraved brass edge. It shows what a tap will do: pause while the song is heard, play while it is not. */
export function MedallionIcon({ playing }: { playing: boolean }) {
  return (
    <svg width="44" height="44" viewBox="0 0 44 44" aria-hidden>
      <defs>
        <linearGradient id="cl-med-rim" x1="0.15" y1="0" x2="0.85" y2="1"><stop offset="0" stopColor="#FFF0CF" /><stop offset="0.45" stopColor="#C3A068" /><stop offset="1" stopColor="#7A5C2E" /></linearGradient>
        <radialGradient id="cl-med-blue" cx="0.36" cy="0.28" r="0.85"><stop offset="0" stopColor="#4A68B8" /><stop offset="0.5" stopColor="#24387C" /><stop offset="1" stopColor="#141E48" /></radialGradient>
      </defs>
      <circle cx="22" cy="22" r="21" fill="url(#cl-med-rim)" />
      <circle cx="22" cy="22" r="18.9" fill="none" stroke="#5B431C" strokeWidth="2.4" strokeDasharray="0.7 2.6" opacity="0.75" />
      <circle cx="22" cy="22" r="16.8" fill="url(#cl-med-blue)" stroke="#5B431C" strokeWidth="0.8" />
      {playing
        ? <path d="M16.6 15.2h3.6v13.6h-3.6zM23.8 15.2h3.6v13.6h-3.6z" fill="#FAF6ED" />
        : <path d="M18 14.6v14.8c0 .6.6.9 1.1.6l11.2-7.4c.4-.3.4-.9 0-1.2L19.1 14c-.5-.3-1.1 0-1.1.6z" fill="#FAF6ED" />}
    </svg>
  );
}
