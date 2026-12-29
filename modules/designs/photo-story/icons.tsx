import type { ReactNode, SVGProps } from "react";
import { cn } from "@/lib/cn";

/** Jade Garden's own icons: fine lines on a 24 px grid. */
type Props = { size?: number; className?: string } & Omit<SVGProps<SVGSVGElement>, "width" | "height">;

const Icon = ({ size = 22, className, children, ...rest }: Props & { children: ReactNode }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden className={cn("shrink-0", className)} {...rest}>{children}</svg>
);

export const ReplyIcon = (p: Props) => <Icon {...p}><path d="M3.4 5.6h17.2v13H3.4zM3.8 6l8.2 7 8.2-7" /></Icon>;
export const GiftIcon = (p: Props) => <Icon {...p}><path d="M4.6 11.4h14.8v8.8H4.6zM3.4 7.6h17.2v3.8H3.4zM12 7.6v12.6M12 7.6C9.6 3 6 4.4 7.6 7.6M12 7.6c2.4-4.6 6-3.2 4.4 0" /></Icon>;
/** A map pin with a leaf cut out of it. */
export const LeafPinIcon = (p: Props) => <Icon {...p}><path fill="currentColor" fillRule="evenodd" stroke="none" d="M12 22c5-5.3 7.6-9.2 7.6-12.3a7.6 7.6 0 0 0-15.2 0C4.4 12.8 7 16.7 12 22zm-3.3-9.2c-.7-4 1.9-6.9 6.8-7 .5 4.9-2.1 7.7-5.7 7.4l3-4.1-4.1 3.7z" /></Icon>;
/** An open hellebore. */
export const FlowerIcon = (p: Props) => <Icon {...p}>{[0, 72, 144, 216, 288].map((r) => <path key={r} transform={`rotate(${r} 12 12.4)`} d="M12 10.2c-2.7-2.3-2.7-5.6 0-7.4 2.7 1.8 2.7 5.1 0 7.4z" />)}<circle cx="12" cy="12.4" r="1.5" /></Icon>;
/** The day's line with its times. */
export const DayIcon = (p: Props) => <Icon {...p}><path d="M6 3.6v16.8M10.5 6h9M10.5 12h9M10.5 18h6" /><g fill="currentColor"><circle cx="6" cy="6" r="1.5" /><circle cx="6" cy="12" r="1.5" /><circle cx="6" cy="18" r="1.5" /></g></Icon>;
/** Two prints, one laid over the other. */
export const PrintsIcon = (p: Props) => <Icon {...p}><path d="M8.4 7.8h12v12.6h-12zM5.4 16.2H3.6V3.6h12v1.8M8.4 17.4l3.9-4.2 2.7 2.7 2.1-1.8 3.3 3" /></Icon>;
export const CloseIcon = (p: Props) => <Icon {...p}><path d="m6 6 12 12M18 6 6 18" /></Icon>;
export const ChevronIcon = ({ dir, ...p }: Props & { dir: "left" | "right" }) => <Icon {...p}><path d={dir === "left" ? "M14.8 5 8 12l6.8 7" : "M9.2 5l6.8 7-6.8 7"} /></Icon>;
export const ZoomIcon = ({ out, ...p }: Props & { out?: boolean }) => <Icon {...p}><circle cx="10.6" cy="10.6" r="6.6" /><path d={out ? "m15.4 15.4 5 5M7.9 10.6h5.4" : "m15.4 15.4 5 5M7.9 10.6h5.4M10.6 7.9v5.4"} /></Icon>;
export const MissingIcon = (p: Props) => <Icon {...p}><path d="M4 4.6h16v14.8H4zM4 16.6l4.6-4.6 3 3M20 4.6 4 19.4" /></Icon>;
