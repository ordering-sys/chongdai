import type { ReactNode, SVGProps } from "react";
import { cn } from "@/lib/cn";

/** Classic Ivory's own icons: fine pen lines on a 24 px grid. */
type Props = { size?: number; className?: string } & Omit<SVGProps<SVGSVGElement>, "width" | "height">;

const Icon = ({ size = 22, className, children, ...rest }: Props & { children: ReactNode }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden className={cn("shrink-0", className)} {...rest}>{children}</svg>
);

/** The letter's wooden roller with a little paper below it: back to the top. */
export const RollerIcon = (p: Props) => <Icon {...p}><path d="M6 5.2h12v4H6zM6 5.8H4.4v2.8H6M18 5.8h1.6v2.8H18M4.4 7.2H3M19.6 7.2H21M7.6 9.2v10.2c1.4-1.2 2.9-1.2 4.4 0s3 1.2 4.4 0V9.2M10 12.6h4M10 15.2h4" /></Icon>;
/** The letter rolled up and tied: open it. */
export const RolledLetterIcon = (p: Props) => <Icon {...p}><path d="M5.6 8.4h12.8a2.6 2.6 0 0 1 0 7.2H5.6M5.6 8.4a2.4 3.6 0 1 0 0 7.2 2.4 3.6 0 0 0 0-7.2zM5.6 10.8a1 1.3 0 1 0 .1 2.4M12.4 8.4v7.2M12.4 15.6l-1.8 3.2M12.4 15.6l2 3" /></Icon>;
/** A thread down the margin with its stitches: the times of the day. */
export const StitchesIcon = (p: Props) => <Icon {...p}><path d="M6 3.4v3.4M6 10.3v3.4M6 17.2v3.4M10.6 5.2h9M10.6 12h9M10.6 18.8h6" /><path d="M4.2 5.2h3.6M4.2 12h3.6M4.2 18.8h3.6" /></Icon>;
/** A folded strip of prints. */
export const ConcertinaIcon = (p: Props) => <Icon {...p}><path d="M3.4 6.2 8.8 4v13.8L3.4 20zM8.8 4l6 2.2V20l-6-2.2M14.8 6.2 20.6 4v13.8L14.8 20M10.6 14l1.4-2 1.4 2.8" /></Icon>;
/** A map pin with a leaf cut out of it. */
export const LeafPinIcon = (p: Props) => <Icon {...p}><path fill="currentColor" fillRule="evenodd" stroke="none" d="M12 22c5-5.3 7.6-9.2 7.6-12.3a7.6 7.6 0 0 0-15.2 0C4.4 12.8 7 16.7 12 22zm-3.3-9.2c-.7-4 1.9-6.9 6.8-7 .5 4.9-2.1 7.7-5.7 7.4l3-4.1-4.1 3.7z" /></Icon>;
export const ReplyIcon = (p: Props) => <Icon {...p}><path d="M3.4 5.8h17.2v12.8H3.4zM3.8 6.2 12 13l8.2-6.8M3.8 18.2l5.6-6.6M20.2 18.2l-5.6-6.6" /></Icon>;
/** A small parcel tied with thread. */
export const GiftIcon = (p: Props) => <Icon {...p}><path d="M4 8.6h16v11.6H4zM12 8.6v11.6M4 14.2h16M12 8.6C9.4 3.4 5.8 5 8 7.4c.8.8 2.4 1.2 4 1.2 1.6 0 3.2-.4 4-1.2 2.2-2.4-1.4-4-4 1.2z" /></Icon>;
/** A sheet of a paper calendar with a turned corner. */
export const CalendarIcon = (p: Props) => <Icon {...p}><path d="M4 5.6h16v10.2l-4.4 4.6H4zM20 15.8h-4.4v4.6M4 9.8h16M8.4 3.6v3.6M15.6 3.6v3.6" /><path fill="currentColor" stroke="none" d="M9.6 15.4c-.2-2 1-3.3 3.4-3.3.2 2.3-1 3.6-3.4 3.3z" /></Icon>;
export const NoteIcon = ({ off, ...p }: Props & { off?: boolean }) => <Icon {...p}><path d="M9 17.4V5.6l9.6-2v11.6M9 9l9.6-2" /><ellipse cx="6.6" cy="17.6" rx="2.5" ry="1.9" fill="currentColor" /><ellipse cx="16.2" cy="15.4" rx="2.5" ry="1.9" fill="currentColor" />{off && <path d="M3.4 3.4l17.2 17.2" strokeWidth={1.9} />}</Icon>;
export const CloseIcon = (p: Props) => <Icon {...p}><path d="m6 6 12 12M18 6 6 18" /></Icon>;
export const ChevronIcon = ({ dir, ...p }: Props & { dir: "left" | "right" }) => <Icon {...p}><path d={dir === "left" ? "M14.8 5 8 12l6.8 7" : "M9.2 5l6.8 7-6.8 7"} /></Icon>;
export const ZoomIcon = ({ out, ...p }: Props & { out?: boolean }) => <Icon {...p}><circle cx="10.6" cy="10.6" r="6.6" /><path d={out ? "m15.4 15.4 5 5M7.9 10.6h5.4" : "m15.4 15.4 5 5M7.9 10.6h5.4M10.6 7.9v5.4"} /></Icon>;
export const MissingIcon = (p: Props) => <Icon {...p}><path d="M4 4.6h16v14.8H4zM4 16.6l4.6-4.6 3 3M20 4.6 4 19.4" /></Icon>;

const Ink = ({ children }: { children: ReactNode }) => <svg viewBox="0 0 120 84" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="ci-ink">{children}</svg>;
/** Two ink drawings for Good to Know: an envelope with a letter in it, and a parcel tied with thread. */
export const EnvelopeInk = () => (
  <Ink>
    <path d="M30 36V12.6c20-1 40-1 60 .2V36" fill="#fffdf7" /><path d="M41 21.4c8-.5 13-.4 20-.1M41 27.6c13-.6 24-.5 38 .1M41 33.6c10-.4 18-.4 27 0" strokeWidth={1.1} />
    <path d="M18.4 32.4 30 24M101.6 32.4 90 24" /><path d="M18 32.6c.3 14 .2 28 .4 43.2 27.600.6 55.400.6 83.200-.2.300-14.400.300-28.600 0-43L60 57.400z" fill="#fbf4e4" /><path d="M18.600 75.600 48 51.600M101.400 75.400 72 51.400" strokeWidth={1.2} />
    <path d="M22 72.600v-3M26 73v-4.600M97 72.800v-4M93 73v-5" strokeWidth={0.8} opacity={0.6} />
  </Ink>
);
export const ParcelInk = () => (
  <Ink>
    <path d="M24 40.400 60 31l36 9.200v27.600L60 78.600 24 68z" fill="#fbf4e4" /><path d="M24 40.400 60 50.800l36-10.600M60 50.800v27.800" />
    <path d="M42 45.600v27.700M42 45.600 78 35.600M78 45.500v27.700M78 45.500 42 35.700" strokeWidth={2.300} />
    <path d="M60 40.500C50 21 33 24 41 33.500c4 4.500 12 6.500 19 7 7-.5 15-2.500 19-7C87 24 70 21 60 40.500zM60 40.500c-3 5-8 8-13.500 9.500M60 40.500c3 5 7 7.500 12.500 9" strokeWidth={2} />
    <path d="M28 62.500v4M31 60.500v7M92 60v7M89 61.500v6" strokeWidth={0.8} opacity={0.6} />
  </Ink>
);
