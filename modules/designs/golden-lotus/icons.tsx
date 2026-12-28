import type { ReactNode, SVGProps } from "react";
import { cn } from "@/lib/cn";

/** Golden Lotus's own icons: fine engraved lines on a 24 px grid, 1.4 px so that they stay clear at 20 px. One petal in each is filled (`--petal`). */
type Props = { size?: number; className?: string } & Omit<SVGProps<SVGSVGElement>, "width" | "height">;

const Icon = ({ size = 22, className, children, ...rest }: Props & { children: ReactNode }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden className={cn("gl-icon shrink-0", className)} {...rest}>{children}</svg>
);

export const LotusIcon = (p: Props) => <Icon {...p}><path className="gl-petal-fill" d="M12 4.2c3 3.6 3 8.6 0 12.6-3-4-3-9 0-12.6z" /><path d="M9.7 8.2C7.6 7 6.6 6.8 6.6 6.8c-.8 4.4 1.2 8 5.4 10M14.3 8.2c2.1-1.2 3.1-1.4 3.1-1.4.8 4.4-1.2 8-5.4 10M5.9 10.8c-1.7-.1-2.9.4-2.9.4 1 3.9 4.2 6 9 5.6M18.1 10.8c1.7-.1 2.9.4 2.9.4-1 3.9-4.2 6-9 5.6M8 20.2h8" /></Icon>;
/** The programme: buds on one stem. */
export const StemIcon = (p: Props) => <Icon {...p}><path d="M6.4 21V10.6M6.4 16.4c-2 0-3-1-3.2-2.6M11.4 8.4H20M11.4 13.4h6.6M11.4 18.4h7.6" /><path className="gl-petal-fill" d="M6.4 3c2 2.2 2 5.2 0 7.6-2-2.4-2-5.4 0-7.6z" /></Icon>;
/** The gallery's folding fan. */
export const FanIcon = (p: Props) => <Icon {...p}><path className="gl-petal-fill" d="M8.4 5.6a13 13 0 0 1 7.2 0L12 18.6z" /><path d="M2.6 10.4a13 13 0 0 1 18.8 0L12 18.6zM12 18.6v2.2" /><circle cx="12" cy="18.8" r="1.2" /></Icon>;
export const PinIcon = (p: Props) => <Icon {...p}><path d="M12 21.2c4.6-5 6.9-8.7 6.9-11.5a6.9 6.9 0 0 0-13.8 0c0 2.8 2.3 6.5 6.9 11.5z" /><path className="gl-petal-fill" d="M12 5.8c1.8 2.2 1.8 4.9 0 7.2-1.8-2.3-1.8-5 0-7.2z" /></Icon>;
export const GiftIcon = (p: Props) => <Icon {...p}><path d="M4.6 11.4h14.8v7.2q0 1.4-1.4 1.4H6q-1.4 0-1.4-1.4zM3.4 7.8h17.2v3.6H3.4zM12 7.8V20" /><path className="gl-petal-fill" d="M12 7.8C9.4 7.6 7.6 6.4 7.4 4.2c2.5-.300 4.2 1 4.6 3.6.4-2.6 2.1-3.9 4.6-3.6-.2 2.2-2 3.4-4.6 3.6z" /></Icon>;
export const ReplyIcon = (p: Props) => <Icon {...p}><path d="M3.4 7.4q0-1.8 1.8-1.8h13.6q1.8 0 1.8 1.8v9.8q0 1.8-1.8 1.8H5.2q-1.8 0-1.8-1.8zM3.9 6.4 12 13l8.1-6.6" /></Icon>;
export const CalendarIcon = (p: Props) => <Icon {...p}><path d="M4.2 7.2q0-2 2-2h11.6q2 0 2 2v11q0 2-2 2H6.2q-2 0-2-2zM4.2 9.9h15.6M8.3 3.2v3.6M15.7 3.2v3.6" /><path className="gl-petal-fill" d="M12 11.6c1.7 2 1.7 4.2 0 6.2-1.7-2-1.7-4.2 0-6.2z" /></Icon>;
export const DirectionsIcon = (p: Props) => <Icon {...p}><path d="M12 3.2 20.8 12 12 20.8 3.2 12zM9 14.4v-1.6q0-1.6 1.6-1.6h4.2M12.9 8.8l2.3 2.4-2.3 2.4" /></Icon>;
export const CloseIcon = (p: Props) => <Icon {...p}><path d="m6 6 12 12M18 6 6 18" /></Icon>;
export const ChevronIcon = ({ dir, ...p }: Props & { dir: "left" | "right" }) => <Icon {...p}><path d={dir === "left" ? "M14.8 5 8 12l6.8 7" : "M9.2 5l6.8 7-6.8 7"} /></Icon>;
export const ZoomIcon = ({ out, ...p }: Props & { out?: boolean }) => <Icon {...p}><circle cx="10.6" cy="10.6" r="6.6" /><path d={out ? "m15.4 15.4 5 5M7.9 10.6h5.4" : "m15.4 15.4 5 5M7.9 10.6h5.4M10.6 7.9v5.4"} /></Icon>;
export const MissingIcon = (p: Props) => <Icon {...p}><path d="M4 6.6q0-2 2-2h12q2 0 2 2v10.8q0 2-2 2H6q-2 0-2-2zM4 16.6l4.6-4.6 3 3M20 4.6 4 19.4" /></Icon>;
/** A note inside a petal; crossed out while the song is off. */
export function SongIcon({ playing, ...p }: Props & { playing: boolean }) {
  return <Icon {...p}><path className={playing ? "gl-petal-fill" : undefined} d="M12 2.6c6 5.6 6 13.2 0 18.8-6-5.6-6-13.2 0-18.8z" /><path d="M11.2 15.6V9.4l3-.8v5.4" /><circle cx="10.2" cy="15.6" r="1" /><circle cx="13.2" cy="14" r="1" />{!playing && <path d="M4.4 20.6 19.6 5.4" strokeWidth={1.7} />}</Icon>;
}
