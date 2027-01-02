import type { ReactNode, SVGProps } from "react";
import { cn } from "@/lib/cn";

/** Love Express's own icons: fine lines on a 24 px grid. */
type Props = { size?: number; className?: string } & Omit<SVGProps<SVGSVGElement>, "width" | "height">;

const Icon = ({ size = 22, className, children, ...rest }: Props & { children: ReactNode }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden className={cn("shrink-0", className)} {...rest}>{children}</svg>
);

/** A station roof with its pointed valance. */
export const RoofIcon = (p: Props) => <Icon {...p}><path d="M2.800 9.200 12 4l9.200 5.200v1.600H2.800zM5.800 10.800v9.400M18.200 10.800v9.400M3.400 20.200h17.200" /><path d="m7.600 10.800 1.500 2 1.450-2 1.450 2 1.450-2 1.450 2 1.500-2" /></Icon>;
/** Two carriage windows, side by side. */
export const WindowsIcon = (p: Props) => <Icon {...p}><path d="M3 18V8.400a2.400 2.400 0 0 1 2.400-2.400h2.800a2.400 2.400 0 0 1 2.400 2.400V18zM13.400 18V8.400a2.400 2.400 0 0 1 2.400-2.400h2.800A2.400 2.400 0 0 1 21 8.400V18zM2 20.200h20" /></Icon>;
export const PinIcon = (p: Props) => <Icon {...p}><path d="M12 21.600c5-5.200 7.400-9 7.400-12a7.400 7.400 0 0 0-14.800 0c0 3 2.400 6.800 7.400 12z" /><circle cx="12" cy="9.600" r="2.700" /></Icon>;
/** A reply slip with a tick and a torn-off edge. */
export const SlipIcon = (p: Props) => <Icon {...p}><path d="M5 3.800h14v16.400H5zM15 3.800v16.400" strokeDasharray="0" /><path d="m7.400 11.800 1.900 2 3.300-4" /></Icon>;
/** Two rails that meet in the distance. */
export const RailsIcon = (p: Props) => <Icon {...p}><path d="M10.800 3.600 5 20.400M13.200 3.600 19 20.400M9.800 7h4.400M8.600 10.800h6.800M7.200 15h9.600M5.800 19.200h12.400" /></Icon>;
export const BellIcon = ({ on, ...p }: Props & { on: boolean }) => <Icon {...p}><path d="M5 9.600h3.200L12.400 6v12l-4.200-3.600H5z" />{on ? <path d="M15.400 9.200a4 4 0 0 1 0 5.600M17.800 6.800a7.400 7.400 0 0 1 0 10.400" /> : <path d="m16 9.800 4.400 4.400M20.400 9.800 16 14.200" />}</Icon>;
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
