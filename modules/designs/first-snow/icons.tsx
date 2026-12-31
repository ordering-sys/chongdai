import type { ReactNode, SVGProps } from "react";
import { cn } from "@/lib/cn";

/** First Snow's own icons: fine lines on a 24 px grid. */
type Props = { size?: number; className?: string } & Omit<SVGProps<SVGSVGElement>, "width" | "height">;

const Icon = ({ size = 22, className, children, ...rest }: Props & { children: ReactNode }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden className={cn("shrink-0", className)} {...rest}>{children}</svg>
);

/** A cabin with one lit window. */
export const CabinIcon = (p: Props) => <Icon {...p}><path d="M2.8 11.6 12 4l9.2 7.6M5 10v10h14V10M16.6 7.6V4.4h2v4.8" /><path d="M9.4 12.6h5.2v4.2H9.4zM12 12.6v4.2" /></Icon>;
/** A window of panes with a corner of frost. */
export const PanesIcon = (p: Props) => <Icon {...p}><path d="M4 3.6h16v16.8H4zM12 3.6v16.8M4 12h16" /><path d="m4.4 8.4 4-4M4.4 6l1.8-1.8" /></Icon>;
/** A map pin with a pine in it. */
export const PinePinIcon = (p: Props) => <Icon {...p}><path d="M12 21.6c5-5.2 7.4-9 7.4-12a7.4 7.4 0 0 0-14.8 0c0 3 2.4 6.8 7.4 12z" /><path d="m12 5.4-2.6 3.4h1.2L8.8 11.6h6.4l-1.8-2.8h1.2zM12 11.6v2" /></Icon>;
export const EnvelopeIcon = (p: Props) => <Icon {...p}><path d="M3.2 5.8h17.6v12.8H3.2zM3.6 6.2 12 13l8.4-6.8M3.6 18.2l5.9-7M20.4 18.2l-5.9-7" /></Icon>;
/** A parcel tied with wool. */
export const ParcelIcon = (p: Props) => <Icon {...p}><path d="M4 9.4h16v11H4zM12 9.4v11M4 14.6h16" /><path d="M12 9.4C8.6 9.4 6.6 7.8 7.4 5.9c.9-2 4-.9 4.6 3.5.6-4.4 3.7-5.5 4.6-3.5.8 1.9-1.2 3.5-4.6 3.500z" /></Icon>;
export const PlayIcon = (p: Props) => <Icon {...p}><path fill="currentColor" d="M8 5.4v13.2l10.6-6.600z" /></Icon>;
export const PauseIcon = (p: Props) => <Icon {...p}><path strokeWidth={2.6} d="M8.6 5.800v12.400M15.4 5.800v12.4" /></Icon>;
export const ReplayIcon = (p: Props) => <Icon {...p}><path d="M5 12a7.2 7.2 0 1 0 2.3-5.200M7.6 3.200v4h4" /></Icon>;
export const CloseIcon = (p: Props) => <Icon {...p}><path d="m6 6 12 12M18 6 6 18" /></Icon>;
export const ChevronIcon = ({ dir, ...p }: Props & { dir: "left" | "right" }) => <Icon {...p}><path d={dir === "left" ? "M14.8 5 8 12l6.8 7" : "M9.2 5l6.8 7-6.8 7"} /></Icon>;
export const ZoomIcon = ({ out, ...p }: Props & { out?: boolean }) => <Icon {...p}><circle cx="10.6" cy="10.6" r="6.6" /><path d={out ? "m15.4 15.4 5 5M7.9 10.6h5.4" : "m15.4 15.4 5 5M7.9 10.6h5.4M10.6 7.9v5.4"} /></Icon>;
export const MissingIcon = (p: Props) => <Icon {...p}><path d="M4 4.6h16v14.8H4zM4 16.6l4.6-4.6 3 3M20 4.6 4 19.4" /></Icon>;
/** The music button: sound waves, or a line through them. */
export const MusicIcon = ({ playing }: { playing: boolean }) => <Icon size={21}><path d="M9.2 17.400V5.600l9.6-1.800v11.6" /><circle cx="6.9" cy="17.5" r="2.3" /><circle cx="16.5" cy="15.5" r="2.3" />{!playing && <path d="M3.6 3.6 20.4 20.4" strokeWidth={1.8} />}</Icon>;
