import type { ReactNode, SVGProps } from "react";
import { cn } from "@/lib/cn";

/** Peacock Dance's own icons: fine lines on a 24 px grid. */
type Props = { size?: number; className?: string } & Omit<SVGProps<SVGSVGElement>, "width" | "height">;

const Icon = ({ size = 22, className, children, ...rest }: Props & { children: ReactNode }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden className={cn("shrink-0", className)} {...rest}>{children}</svg>
);

/** A crest of five small feathers. */
export const CrestIcon = (p: Props) => <Icon {...p}><path d="M12 20.600V8.200M12 20.600 8 9.600M12 20.600 16 9.600M12 20.600 4.700 12.800M12 20.600l7.300-7.800" /><circle cx="12" cy="5.700" r="2.200" /><circle cx="7.300" cy="7.500" r="1.900" /><circle cx="16.700" cy="7.500" r="1.900" /><circle cx="3.700" cy="11.400" r="1.500" /><circle cx="20.300" cy="11.400" r="1.500" /></Icon>;
/** The eye of a feather. */
export const EyeIcon = (p: Props) => <Icon {...p}><path d="M12 2.800c4.300 2.300 6.400 5.600 6.400 8.900 0 3.700-2.800 6.300-6.400 6.300s-6.400-2.600-6.400-6.300c0-3.300 2.100-6.600 6.400-8.900zM12 18v3.400" /><path d="M12 8.200c2 0 3.300 1.400 3.300 3.200S13.800 14.700 12 13.600c-1.800 1.100-3.300-.400-3.300-2.200S10 8.200 12 8.200z" /></Icon>;
export const PinIcon = (p: Props) => <Icon {...p}><path d="M12 21.600c5-5.200 7.400-9 7.400-12a7.400 7.400 0 0 0-14.800 0c0 3 2.400 6.800 7.400 12z" /><circle cx="12" cy="9.600" r="2.700" /></Icon>;
/** The same pin in copper with a cobalt middle, for the venue. */
export const CopperPin = ({ size = 30 }: { size?: number }) => <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden className="shrink-0"><path d="M12 22c5.100-5.300 7.600-9.200 7.600-12.300a7.600 7.600 0 0 0-15.200 0C4.400 12.800 6.900 16.700 12 22z" fill="#A9532C" /><path d="M6 9.200a6 6 0 0 1 5.200-5.300" fill="none" stroke="#F2B58F" strokeWidth="1.100" strokeLinecap="round" /><circle cx="12" cy="9.700" r="3.500" fill="var(--pd-cobalt, #15499B)" stroke="#FBF8EE" strokeWidth="1.200" /></svg>;
export const EnvelopeIcon = (p: Props) => <Icon {...p}><path d="M3.200 5.800h17.600v12.800H3.200zM3.600 6.200 12 13l8.400-6.800M3.600 18.200l5.900-7M20.400 18.200l-5.900-7" /></Icon>;
/** A small parcel with a feather's eye for its bow. */
export const ParcelIcon = (p: Props) => <Icon {...p}><path d="M4 10.400h16v10H4zM12 10.400v10M3 7.400h18v3H3z" /><path d="M12 7.400C8.800 7 7.400 5.500 8.200 3.900c.8-1.500 3.200-.600 3.800 3.500.6-4.100 3-5 3.800-3.500.8 1.600-.600 3.100-3.800 3.500z" /></Icon>;
export const PlayIcon = (p: Props) => <Icon {...p}><path fill="currentColor" d="M8 5.400v13.200L18.600 12z" /></Icon>;
export const PauseIcon = (p: Props) => <Icon {...p}><path strokeWidth={2.600} d="M8.600 5.800v12.400M15.400 5.800v12.400" /></Icon>;
export const ReplayIcon = (p: Props) => <Icon {...p}><path d="M5 12a7.200 7.200 0 1 0 2.300-5.200M7.600 3.200v4h4" /></Icon>;
export const CloseIcon = (p: Props) => <Icon {...p}><path d="m6 6 12 12M18 6 6 18" /></Icon>;
export const ChevronIcon = ({ dir, ...p }: Props & { dir: "left" | "right" }) => <Icon {...p}><path d={dir === "left" ? "M14.800 5 8 12l6.800 7" : "M9.200 5l6.800 7-6.800 7"} /></Icon>;
export const ZoomIcon = ({ out, ...p }: Props & { out?: boolean }) => <Icon {...p}><circle cx="10.600" cy="10.600" r="6.600" /><path d={out ? "m15.400 15.400 5 5M7.900 10.600h5.400" : "m15.400 15.400 5 5M7.900 10.600h5.400M10.600 7.900v5.400"} /></Icon>;
export const MissingIcon = (p: Props) => <Icon {...p}><path d="M4 4.600h16v14.800H4zM4 16.600l4.600-4.600 3 3M20 4.600 4 19.400" /></Icon>;
/** The music button: a note, or a line through it. */
export const MusicIcon = ({ playing }: { playing: boolean }) => <Icon size={21}><path d="M9.200 17.400V5.600l9.600-1.800v11.600" /><circle cx="6.900" cy="17.500" r="2.300" /><circle cx="16.500" cy="15.500" r="2.300" />{!playing && <path d="M3.600 3.600 20.400 20.400" strokeWidth={1.800} />}</Icon>;
