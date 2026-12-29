import type { ReactNode, SVGProps } from "react";
import { cn } from "@/lib/cn";

/** Rumduol's own icons: fine pen lines on a 24 px grid. */
type Props = { size?: number; className?: string } & Omit<SVGProps<SVGSVGElement>, "width" | "height">;

const Icon = ({ size = 22, className, children, ...rest }: Props & { children: ReactNode }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden className={cn("shrink-0", className)} {...rest}>{children}</svg>
);

/** The letter's roller over a little woven band: back to the top. */
export const RollerIcon = (p: Props) => <Icon {...p}><path d="M5.6 4.600h12.800v3.800H5.600zM5.600 6.500H3M21 6.500h-2.600M6.400 8.400v11.200h11.200V8.400M6.400 12h11.200M6.400 15.800h11.200M10.200 8.400V12M13.800 12v3.800M10.200 15.800v3.800" /></Icon>;
/** A folded letter of woven palm: open it. */
export const PalmLetterIcon = (p: Props) => <Icon {...p}><path d="M3.600 6h16.800v12H3.600zM3.600 6.400 12 12.600l8.400-6.200M3.600 14.600 7 18M3.600 11.200l2.600 2.600M20.400 14.600 17 18M20.400 11.200l-2.600 2.600" /></Icon>;
/** A flat knot of two palm strips: the times of the day. */
export const KnotIcon = (p: Props) => <Icon {...p}><path d="M9 3.600v5.200M15 3.600v2.800M9 12.200v8.200M15 9.800v10.600M3.600 9h8.200M3.600 15h2.800M15.400 9h5M9.800 15h10.600M12 9h.01" /><path d="M9 9h6v6H9z" /></Icon>;
/** A bamboo blind, half up, with its cord. */
export const BlindIcon = (p: Props) => <Icon {...p}><path d="M3 4.400h18M5 7.200h14M5 9.800h14M4.200 12.600h15.600M8.400 4.400v8.200M15.600 4.400v8.200" /><path d="M5 12.600v7.800h14v-7.800M17 15v2.600" strokeWidth={1.2} /></Icon>;
/** A turned wooden pin with a woven cross cut into it. */
export const PinIcon = (p: Props) => <Icon {...p}><path d="M12 21.600c4.800-5.200 7.300-8.900 7.300-12A7.300 7.300 0 0 0 4.700 9.600c0 3.100 2.500 6.800 7.300 12z" fill="currentColor" fillOpacity={0.14} /><path d="M10.300 6v7.200M13.700 6v7.200M8.400 7.900h7.200M8.400 11.300h7.200" /></Icon>;
/** A lidded basket of woven palm. */
export const BasketIcon = (p: Props) => <Icon {...p}><path d="M4 9.400h16l-1.500 10.800h-13zM7.200 9.400C7.200 2 16.800 2 16.800 9.400M4.700 13h14.600M5.200 16.600h13.600M9.200 9.400V13M14.800 9.400V13M12 13v3.600M9.400 16.600v3.600M14.600 16.600v3.600" /></Icon>;
/** A calendar page plaited like a mat. */
export const CalendarIcon = (p: Props) => <Icon {...p}><path d="M4 5.600h16v14.800H4zM4 9.800h16M8.400 3.600v3.600M15.600 3.600v3.600M9.300 9.800v3.500M14.700 13.300v3.500M9.300 16.800v3.600M4 13.300h16M4 16.800h16" /></Icon>;
/** A bamboo flute, a khloy. */
export const FluteIcon = ({ off, ...p }: Props & { off?: boolean }) => <Icon {...p}><path d="M3.300 17.900 17.900 3.300l2.800 2.800L6.100 20.700zM6.900 14.300l2.800 2.800M14.900 6.300l2.800 2.800" /><path d="M11.200 12.800h.01M13.300 10.700h.01M9.200 14.800h.01" strokeWidth={2.300} />{off && <path d="M4 4l16 16" strokeWidth={1.900} />}</Icon>;
export const ReplyIcon = (p: Props) => <Icon {...p}><path d="M3.4 5.8h17.2v12.8H3.4zM3.8 6.2 12 13l8.2-6.8M3.8 18.2l5.6-6.6M20.2 18.2l-5.6-6.6" /></Icon>;
export const CloseIcon = (p: Props) => <Icon {...p}><path d="m6 6 12 12M18 6 6 18" /></Icon>;
export const ChevronIcon = ({ dir, ...p }: Props & { dir: "left" | "right" }) => <Icon {...p}><path d={dir === "left" ? "M14.8 5 8 12l6.8 7" : "M9.2 5l6.8 7-6.8 7"} /></Icon>;
export const ZoomIcon = ({ out, ...p }: Props & { out?: boolean }) => <Icon {...p}><circle cx="10.6" cy="10.6" r="6.6" /><path d={out ? "m15.4 15.4 5 5M7.9 10.6h5.4" : "m15.4 15.4 5 5M7.9 10.6h5.4M10.6 7.9v5.4"} /></Icon>;
export const MissingIcon = (p: Props) => <Icon {...p}><path d="M4 4.6h16v14.8H4zM4 16.6l4.6-4.6 3 3M20 4.6 4 19.4" /></Icon>;

const Ink = ({ children }: { children: ReactNode }) => <svg viewBox="0 0 120 84" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="rd-ink">{children}</svg>;
/** Two ink drawings for Good to Know: an envelope with a letter in it, and a parcel tied with palm cord. */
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
