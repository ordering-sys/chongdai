import type { ReactNode, SVGProps } from "react";
import { cn } from "@/lib/cn";

/** Water Moon's own icons: fine lines on a 24 px grid. */
type Props = { size?: number; className?: string } & Omit<SVGProps<SVGSVGElement>, "width" | "height">;

const Icon = ({ size = 22, className, children, ...rest }: Props & { children: ReactNode }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden className={cn("shrink-0", className)} {...rest}>{children}</svg>
);

/** The moon as a crescent. */
export const CrescentIcon = (p: Props) => <Icon {...p}><path d="M15.200 3.200a9 9 0 1 0 5.600 12.200A7.600 7.600 0 0 1 15.200 3.200z" /><path d="M18.600 4.600v2.800M17.200 6h2.800" /></Icon>;
/** A small boat with a picture under its canopy. */
export const FerryIcon = (p: Props) => <Icon {...p}><path d="M2.400 15.400c3 1.500 16.200 1.500 19.200 0-.600 2.600-2 4.200-3.800 4.200H6.200c-1.800 0-3.200-1.600-3.800-4.200zM6 7.600c3.600-2.400 8.400-2.400 12 0" /><path d="M8 7v9M16 7v9M10.200 9.600h3.600v4.200h-3.600z" /></Icon>;
export const PinIcon = (p: Props) => <Icon {...p}><path d="M12 21.600c5-5.200 7.400-9 7.400-12a7.400 7.400 0 0 0-14.800 0c0 3 2.400 6.800 7.400 12z" /><circle cx="12" cy="9.600" r="2.700" /></Icon>;
/** The same pin with a small silver crescent for its eye, for the venue. */
export const MoonPin = ({ size = 30 }: { size?: number }) => <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden className="shrink-0"><path d="M12 22c5.100-5.300 7.600-9.200 7.600-12.300a7.600 7.600 0 0 0-15.200 0C4.400 12.800 6.900 16.700 12 22z" fill="var(--wm-indigo, #101B40)" /><path d="M13.700 5.900a4.100 4.100 0 1 0 2.500 5.600 3.500 3.500 0 0 1-2.500-5.600z" fill="#DCE6EF" /></svg>;
export const EnvelopeIcon = (p: Props) => <Icon {...p}><path d="M3.200 5.800h17.600v12.800H3.200zM3.600 6.200 12 13l8.400-6.800M3.600 18.200l5.900-7M20.400 18.200l-5.900-7" /></Icon>;
/** A parcel folded in leaf, tied once. */
export const ParcelIcon = (p: Props) => <Icon {...p}><path d="M12 3.200 20.600 9v9.400L12 21 3.400 18.400V9zM3.400 9 12 12.200 20.600 9M12 12.200V21" /><path d="M12 3.200v9M7.600 6.200 12 12.200l4.400-6" /></Icon>;
export const PlayIcon = (p: Props) => <Icon {...p}><path fill="currentColor" d="M8 5.400v13.200L18.600 12z" /></Icon>;
export const PauseIcon = (p: Props) => <Icon {...p}><path strokeWidth={2.600} d="M8.600 5.800v12.400M15.400 5.800v12.400" /></Icon>;
export const ReplayIcon = (p: Props) => <Icon {...p}><path d="M5 12a7.200 7.200 0 1 0 2.300-5.200M7.600 3.200v4h4" /></Icon>;
export const CloseIcon = (p: Props) => <Icon {...p}><path d="m6 6 12 12M18 6 6 18" /></Icon>;
export const ChevronIcon = ({ dir, ...p }: Props & { dir: "left" | "right" }) => <Icon {...p}><path d={dir === "left" ? "M14.800 5 8 12l6.800 7" : "M9.200 5l6.800 7-6.800 7"} /></Icon>;
export const ZoomIcon = ({ out, ...p }: Props & { out?: boolean }) => <Icon {...p}><circle cx="10.600" cy="10.600" r="6.600" /><path d={out ? "m15.400 15.400 5 5M7.900 10.600h5.400" : "m15.400 15.400 5 5M7.900 10.600h5.400M10.600 7.900v5.400"} /></Icon>;
export const MissingIcon = (p: Props) => <Icon {...p}><path d="M4 4.600h16v14.800H4zM4 16.600l4.600-4.600 3 3M20 4.600 4 19.400" /></Icon>;
/** The music button: a note, or a line through it. */
export const MusicIcon = ({ playing }: { playing: boolean }) => <Icon size={21}><path d="M9.200 17.400V5.600l9.600-1.800v11.600" /><circle cx="6.900" cy="17.500" r="2.300" /><circle cx="16.500" cy="15.500" r="2.300" />{!playing && <path d="M3.600 3.600 20.400 20.400" strokeWidth={1.800} />}</Icon>;
