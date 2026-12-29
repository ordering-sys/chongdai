import type { ReactNode, SVGProps } from "react";
import { cn } from "@/lib/cn";

/** Royal Maroon's own icons: fine lines on a 24 px grid, 1.5 px so that they stay clear at 20 px. One small part in each is filled like inlay (`.rf-inlaid`). */
type Props = { size?: number; className?: string } & Omit<SVGProps<SVGSVGElement>, "width" | "height">;

const Icon = ({ size = 22, className, children, ...rest }: Props & { children: ReactNode }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden className={cn("shrink-0", className)} {...rest}>{children}</svg>
);

/** Home, and back to the top: the gilded arch. */
export const ArchIcon = (p: Props) => <Icon {...p}><path d="M4.4 20.4V11a7.6 7.6 0 0 1 15.2 0v9.4M2.8 20.4h18.4" /><path className="rf-inlaid" d="M8 20.4V11.4a4 4 0 0 1 8 0v9" /></Icon>;
/** The programme: diamonds along one line. */
export const ProgrammeIcon = (p: Props) => <Icon {...p}><path d="M6 8.2v7.6M11.4 5.6H20M11.4 18.4H20M11.4 12h6" /><path className="rf-inlaid" d="m6 2.8 2.6 2.8L6 8.4 3.4 5.6zM6 15.6l2.6 2.8L6 21.2l-2.6-2.8z" /></Icon>;
/** The gallery: a portrait turning between its two pins. */
export const TurnIcon = (p: Props) => <Icon {...p}><path d="M12 1.8v2.8M12 19.4v2.8M4 6.2l8-1.6v14.8l-8-1.6z" /><path className="rf-inlaid" d="m12 4.6 6.4 2.6v9.6L12 19.4z" /><path d="M20.8 9.6c1 1.6 1 3.2 0 4.8" /></Icon>;
export const PinIcon = (p: Props) => <Icon {...p}><path d="M12 21.2c4.6-5 6.9-8.7 6.9-11.5a6.9 6.9 0 0 0-13.8 0c0 2.8 2.3 6.5 6.9 11.5z" /><path className="rf-inlaid" d="m12 6.6 2.8 3.1-2.8 3.1-2.8-3.1z" /></Icon>;
export const GiftIcon = (p: Props) => <Icon {...p}><path d="M4.6 11.4h14.8v8.8H4.6zM3.4 7.6h17.2v3.8H3.4zM12 11.4v8.8" /><path className="rf-inlaid" d="M12 2.2c1.9 1.9 1.9 3.6 0 5.4-1.9-1.8-1.9-3.5 0-5.4z" /></Icon>;
export const ReplyIcon = (p: Props) => <Icon {...p}><path d="M3.4 5.6h17.2v13H3.4zM3.8 6l5.8 5.2M20.2 6l-5.8 5.2" /><path className="rf-inlaid" d="m12 9.8 2.4 2.6-2.4 2.6-2.4-2.6z" /></Icon>;
export const CalendarIcon = (p: Props) => <Icon {...p}><path d="M4.2 5.2h15.6v15H4.2zM4.2 9.6h15.6M8.3 3v4M15.7 3v4" /><path className="rf-inlaid" d="m12 12 2.6 2.9-2.6 2.9-2.6-2.9z" /></Icon>;
export const DirectionsIcon = (p: Props) => <Icon {...p}><path d="M12 3.2 20.8 12 12 20.8 3.2 12zM9 14.4v-1.6q0-1.6 1.6-1.6h4.2M12.9 8.8l2.3 2.4-2.3 2.4" /></Icon>;
export const CloseIcon = (p: Props) => <Icon {...p}><path d="m6 6 12 12M18 6 6 18" /></Icon>;
export const ChevronIcon = ({ dir, ...p }: Props & { dir: "left" | "right" }) => <Icon {...p}><path d={dir === "left" ? "M14.8 5 8 12l6.8 7" : "M9.2 5l6.8 7-6.8 7"} /></Icon>;
export const ZoomIcon = ({ out, ...p }: Props & { out?: boolean }) => <Icon {...p}><circle cx="10.6" cy="10.6" r="6.6" /><path d={out ? "m15.4 15.4 5 5M7.9 10.6h5.4" : "m15.4 15.4 5 5M7.9 10.6h5.4M10.6 7.9v5.4"} /></Icon>;
export const MissingIcon = (p: Props) => <Icon {...p}><path d="M4 4.6h16v14.8H4zM4 16.6l4.6-4.6 3 3M20 4.6 4 19.4" /></Icon>;
/** A note inside a brass ring; crossed out while the song is off. */
export function SongIcon({ playing, ...p }: Props & { playing: boolean }) {
  return <Icon {...p}><circle className={playing ? "rf-inlaid" : undefined} cx="12" cy="12" r="9.4" /><path d="M10.8 15.8V8.2l4-1v6.8" /><circle cx="9.5" cy="15.8" r="1.3" /><circle cx="13.5" cy="14" r="1.3" />{!playing && <path d="M4.4 19.6 19.6 4.4" strokeWidth={1.8} />}</Icon>;
}
