import type { ReactNode, SVGProps } from "react";
import { cn } from "@/lib/cn";

/**
 * Sapphire Night's own icons: fine gold lines on a 24 px grid, each with one blue stone in it
 * (`--stone`). They are drawn at 1.4 px so that they stay clear at 20 px.
 */
type Props = { size?: number; className?: string } & Omit<SVGProps<SVGSVGElement>, "width" | "height">;

const Icon = ({ size = 22, className, children, ...rest }: Props & { children: ReactNode }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden className={cn("sn-icon shrink-0", className)} {...rest}>{children}</svg>
);

/** The crown of the first scene. */
export const CrownIcon = (p: Props) => <Icon {...p}><path d="M3.2 17.4 4.6 8.6l4 4L12 5.2l3.4 7.4 4-4 1.4 8.8M3.8 20.2h16.4" /><path className="sn-stone-fill" d="m12 12.6 2 2.6-2 2.6-2-2.6z" /></Icon>;
/** A small engraved calendar tablet. */
export const CalendarIcon = (p: Props) => <Icon {...p}><path d="M4.2 7.2q0-2 2-2h11.6q2 0 2 2v11q0 2-2 2H6.2q-2 0-2-2zM4.2 9.9h15.6M8.3 3.2v3.6M15.7 3.2v3.6" /><path className="sn-stone-fill" d="m12 12.2 2.3 2.8-2.3 2.8L9.7 15z" /></Icon>;
/** The programme: stones along one line. */
export const HourIcon = (p: Props) => <Icon {...p}><path d="M6.2 3.4v3M6.2 10.8v2.4M6.2 17.6v3M11 8.6h9M11 15.4h6.6" /><circle className="sn-stone-fill" cx="6.2" cy="8.6" r="2.2" /><circle cx="6.2" cy="15.4" r="2.2" /></Icon>;
/** The gallery's cut stone. */
export const FacetIcon = (p: Props) => <Icon {...p}><path d="M8 3.6h8l4.6 5.6L12 20.6 3.4 9.2zM3.4 9.2h17.2M8 3.6l1 5.6 3 11.4 3-11.4 1-5.6" /><path className="sn-stone-fill" d="M9 9.2h6l-3 11.4z" /></Icon>;
export const PinIcon = (p: Props) => <Icon {...p}><path d="M12 21.2c4.6-5 6.9-8.7 6.9-11.5a6.9 6.9 0 0 0-13.8 0c0 2.8 2.3 6.5 6.9 11.5z" /><path className="sn-stone-fill" d="m12 6.6 2.4 3-2.4 3-2.4-3z" /></Icon>;
/** The jewellery case, hinged at the back. */
export const GiftIcon = (p: Props) => <Icon {...p}><path d="M4 11.6h16v6.8q0 1.6-1.6 1.6H5.6Q4 20 4 18.4zM4 11.6l1.8-6q.4-1.4 1.9-1.4h8.6q1.5 0 1.9 1.4l1.8 6M4 11.6h16" /><path className="sn-stone-fill" d="m12 13.2 1.9 2.4L12 18l-1.9-2.4z" /></Icon>;
export const ReplyIcon = (p: Props) => <Icon {...p}><path d="M3.4 7.4q0-1.8 1.8-1.8h13.6q1.8 0 1.8 1.8v9.8q0 1.8-1.8 1.8H5.2q-1.8 0-1.8-1.8zM3.9 6.4 12 13l8.1-6.6" /><circle className="sn-stone-fill" cx="12" cy="13.2" r="2.1" /></Icon>;
export const DirectionsIcon = (p: Props) => <Icon {...p}><path d="M12 3.2 20.8 12 12 20.8 3.2 12zM9 14.4v-1.6q0-1.6 1.6-1.6h4.2M12.9 8.8l2.3 2.4-2.3 2.4" /></Icon>;
export const SaveIcon = (p: Props) => <Icon {...p}><path d="M12 3.6v11.2M7.4 10.4l4.6 4.6 4.6-4.6M4.2 19.8h15.6" /></Icon>;
export const CloseIcon = (p: Props) => <Icon {...p}><path d="m6 6 12 12M18 6 6 18" /></Icon>;
export const ChevronIcon = ({ dir, ...p }: Props & { dir: "left" | "right" }) => <Icon {...p}><path d={dir === "left" ? "M14.8 5 8 12l6.8 7" : "M9.2 5l6.8 7-6.8 7"} /></Icon>;
export const ZoomIcon = ({ out, ...p }: Props & { out?: boolean }) => <Icon {...p}><circle cx="10.6" cy="10.6" r="6.6" /><path d={out ? "m15.4 15.4 5 5M7.9 10.6h5.4" : "m15.4 15.4 5 5M7.9 10.6h5.4M10.6 7.9v5.4"} /></Icon>;
export const MissingIcon = (p: Props) => <Icon {...p}><path d="M4 6.6q0-2 2-2h12q2 0 2 2v10.8q0 2-2 2H6q-2 0-2-2zM4 16.6l4.6-4.6 3 3M20 4.6 4 19.4" /></Icon>;
/** The song on its pendant: the stone is lit while it plays, and crossed out while it does not. */
export function PendantIcon({ playing, ...p }: Props & { playing: boolean }) {
  return <Icon {...p}><path d="M7 2.8q0 4.2 5 4.2t5-4.2M12 7v1.8" /><path className={playing ? "sn-stone-fill" : undefined} d="M12 8.8q5 1.2 5 6.2 0 5.8-5 5.8T7 15q0-5 5-6.2z" /><path stroke={playing ? "#FFF6DC" : undefined} d="M10.9 17V12.7l3-.8v4" /><path className="sn-note" stroke={playing ? "#FFF6DC" : undefined} d="M10.9 17a.9.9 0 1 1-1.8 0 .9.9 0 0 1 1.8 0zM13.9 15.9a.9.9 0 1 1-1.8 0 .9.9 0 0 1 1.8 0z" />{!playing && <path d="M4.4 20.8 19.6 5.6" strokeWidth={1.7} />}</Icon>;
}
