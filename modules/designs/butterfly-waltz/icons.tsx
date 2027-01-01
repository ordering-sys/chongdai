import type { ReactNode, SVGProps } from "react";
import { cn } from "@/lib/cn";

/** Butterfly Waltz's own icons: fine lines on a 24 px grid. */
type Props = { size?: number; className?: string } & Omit<SVGProps<SVGSVGElement>, "width" | "height">;

const Icon = ({ size = 22, className, children, ...rest }: Props & { children: ReactNode }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden className={cn("shrink-0", className)} {...rest}>{children}</svg>
);

/** A folded card with a sprig on its front. */
export const CoverIcon = (p: Props) => <Icon {...p}><path d="M5.200 3.800h10.600v16.400H5.200zM15.800 5.600l3.200 1v12l-3.200 1.600" /><path d="M10.500 16.400V9.800M10.500 13.400c-2.200 0-3-1.200-3-2.800 2 0 3 .9 3 2.800zM10.500 11.600c1.900 0 2.800-1.100 2.800-2.600-1.800 0-2.800.9-2.800 2.600z" /></Icon>;
/** Two prints, a leaf on the upper one. */
export const PrintsIcon = (p: Props) => <Icon {...p}><path d="M7.400 7.800h12.800v12.400H7.400zM16.400 7.800V3.800H3.800v12.400h3.600" /><path d="M10.400 17.400c.2-4 2.400-6.400 7-6.800-.2 4.400-2.800 6.600-7 6.800zM10.400 17.400l3.800-3.800" /></Icon>;
export const PinIcon = (p: Props) => <Icon {...p}><path d="M12 21.600c5-5.200 7.400-9 7.400-12a7.400 7.400 0 0 0-14.800 0c0 3 2.400 6.800 7.400 12z" /><circle cx="12" cy="9.600" r="2.700" /></Icon>;
/** The same pin in teal with a small leaf for its eye, for the venue. */
export const LeafPin = ({ size = 30 }: { size?: number }) => <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden className="shrink-0"><path d="M12 22c5.100-5.300 7.600-9.200 7.600-12.300a7.600 7.600 0 0 0-15.200 0C4.400 12.800 6.900 16.700 12 22z" fill="#23665F" /><path d="M8.300 13c.1-4 2.500-6.200 7.300-6.400-.1 4.500-2.700 6.600-7.300 6.400z" fill="#F6B596" /><path d="M8.300 13l3.900-3.400" stroke="#FFF8E3" strokeWidth=".8" strokeLinecap="round" /></svg>;
export const EnvelopeIcon = (p: Props) => <Icon {...p}><path d="M3.200 5.800h17.600v12.800H3.200zM3.600 6.200 12 13l8.400-6.800M3.600 18.200l5.900-7M20.400 18.200l-5.900-7" /></Icon>;
/** A parcel, tied once. */
export const ParcelIcon = (p: Props) => <Icon {...p}><path d="M12 3.200 20.600 9v9.400L12 21 3.400 18.400V9zM3.400 9 12 12.200 20.600 9M12 12.200V21" /><path d="M12 12.200c-1.200-3.400-3.600-4.400-5.600-3.600 1 2.400 3 3.600 5.600 3.600zM12 12.200c1.200-3.400 3.600-4.400 5.600-3.600-1 2.400-3 3.600-5.600 3.600z" /></Icon>;
export const PlayIcon = (p: Props) => <Icon {...p}><path fill="currentColor" d="M8 5.400v13.200L18.600 12z" /></Icon>;
export const PauseIcon = (p: Props) => <Icon {...p}><path strokeWidth={2.600} d="M8.600 5.800v12.400M15.400 5.800v12.400" /></Icon>;
export const ReplayIcon = (p: Props) => <Icon {...p}><path d="M5 12a7.200 7.200 0 1 0 2.300-5.200M7.600 3.200v4h4" /></Icon>;
export const CloseIcon = (p: Props) => <Icon {...p}><path d="m6 6 12 12M18 6 6 18" /></Icon>;
export const ChevronIcon = ({ dir, ...p }: Props & { dir: "left" | "right" }) => <Icon {...p}><path d={dir === "left" ? "M14.800 5 8 12l6.800 7" : "M9.200 5l6.800 7-6.800 7"} /></Icon>;
export const ZoomIcon = ({ out, ...p }: Props & { out?: boolean }) => <Icon {...p}><circle cx="10.600" cy="10.600" r="6.600" /><path d={out ? "m15.400 15.400 5 5M7.900 10.600h5.400" : "m15.400 15.400 5 5M7.900 10.600h5.400M10.600 7.900v5.400"} /></Icon>;
export const MissingIcon = (p: Props) => <Icon {...p}><path d="M4 4.600h16v14.800H4zM4 16.600l4.600-4.600 3 3M20 4.600 4 19.400" /></Icon>;
/** The music button: a note, or a line through it. */
export const MusicIcon = ({ playing }: { playing: boolean }) => <Icon size={21}><path d="M9.200 17.400V5.600l9.600-1.800v11.600" /><circle cx="6.900" cy="17.500" r="2.300" /><circle cx="16.500" cy="15.500" r="2.300" />{!playing && <path d="M3.600 3.600 20.400 20.400" strokeWidth={1.800} />}</Icon>;
