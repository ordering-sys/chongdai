import type { ReactNode, SVGProps } from "react";
import { cn } from "@/lib/cn";

/** Deco Soirée's own icons: square-cut lines on a 24 px grid. */
type Props = { size?: number; className?: string } & Omit<SVGProps<SVGSVGElement>, "width" | "height">;

const Icon = ({ size = 22, className, children, ...rest }: Props & { children: ReactNode }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="square" strokeLinejoin="miter" aria-hidden className={cn("shrink-0", className)} {...rest}>{children}</svg>
);

/** The stepped entrance. */
export const ArchIcon = (p: Props) => <Icon {...p}><path d="M3.500 20.500V11h2.500V7.500h2.500V4h7v3.500H18V11h2.500v9.500M2.500 20.500h19M9 20.500v-8h6v8" /></Icon>;
/** A slide in its mount. */
export const SlideIcon = (p: Props) => <Icon {...p}><path d="M3.500 4.500h17v15h-17zM7.500 8h9v8h-9z" /><path d="M5.500 6.500h.01M18.500 17.500h.01" strokeWidth={2} /></Icon>;
export const PinIcon = (p: Props) => <Icon {...p}><path d="M12 21 5.500 12.500V4h13v8.500zM9.500 7.500h5v4h-5z" /></Icon>;
/** A reply slip with a tick. */
export const SlipIcon = (p: Props) => <Icon {...p}><path d="M5 3.500h10.500L19 7v13.500H5zM15.500 3.500V7H19M8.500 13l2.500 2.700 4.500-5.400" /></Icon>;
export const ParcelIcon = (p: Props) => <Icon {...p}><path d="M4 11h16v9.500H4zM3 7.500h18V11H3zM12 7.500v13M12 7.500 8 3.500M12 7.500l4-4" /></Icon>;
/** The short stepped arrow beside the way to the venue. */
export const StepArrowIcon = (p: Props) => <Icon {...p}><path d="M3.500 17.500h5v-5h5v-5h6M15.500 3.500l4 4-4 4" /></Icon>;
export const ChevronUpIcon = (p: Props) => <Icon {...p}><path d="m5 13 7-7 7 7M5 19l7-7 7 7" /></Icon>;
export const PlayIcon = (p: Props) => <Icon {...p}><path fill="currentColor" d="M8 5.500v13L18.500 12z" /></Icon>;
export const PauseIcon = (p: Props) => <Icon {...p}><path strokeWidth={2.600} d="M8.500 6.500v11M15.500 6.500v11" /></Icon>;
export const ReplayIcon = (p: Props) => <Icon {...p}><path d="M5 12a7.200 7.200 0 1 0 2.300-5.200M7.600 3.200v4h4" /></Icon>;
export const CloseIcon = (p: Props) => <Icon {...p}><path d="m6 6 12 12M18 6 6 18" /></Icon>;
export const ChevronIcon = ({ dir, ...p }: Props & { dir: "left" | "right" }) => <Icon {...p}><path d={dir === "left" ? "M14.800 5 8 12l6.800 7" : "M9.200 5l6.800 7-6.800 7"} /></Icon>;
export const ZoomIcon = ({ out, ...p }: Props & { out?: boolean }) => <Icon {...p}><circle cx="10.600" cy="10.600" r="6.600" /><path d={out ? "m15.800 15.800 4.400 4.400M7.900 10.600h5.400" : "m15.800 15.800 4.400 4.400M7.900 10.600h5.400M10.600 7.900v5.400"} /></Icon>;
export const MissingIcon = (p: Props) => <Icon {...p}><path d="M4 4.600h16v14.800H4zM4 16.600l4.600-4.600 3 3M20 4.600 4 19.400" /></Icon>;
/** The music button: a note, or a line through it. */
export const MusicIcon = ({ playing }: { playing: boolean }) => <Icon size={21}><path d="M9.200 17.400V5.600l9.600-1.800v11.600" /><circle cx="6.900" cy="17.500" r="2.300" /><circle cx="16.500" cy="15.500" r="2.300" />{!playing && <path d="M3.600 3.600 20.400 20.400" strokeWidth={1.800} />}</Icon>;
