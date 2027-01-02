import type { ReactNode, SVGProps } from "react";
import { cn } from "@/lib/cn";

/** Balloon Sky's own icons: one soft stroke on a 24 px grid, standing on the same base line. */
type Props = { size?: number; className?: string } & Omit<SVGProps<SVGSVGElement>, "width" | "height">;

const Icon = ({ size = 22, className, children, ...rest }: Props & { children: ReactNode }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.7}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
    className={cn("shrink-0", className)}
    {...rest}
  >
    {children}
  </svg>
);

/** The basket, with its low handle. */
export const BasketIcon = (p: Props) => (
  <Icon {...p}>
    <path d="M3.500 10.500h17M5 10.500l1.300 8.300a2 2 0 0 0 2 1.700h7.400a2 2 0 0 0 2-1.700L19 10.500M6.500 10.500C6.500 6.500 9 4.500 12 4.500s5.500 2 5.500 6M7 14.500h10M9.500 10.500v10M14.500 10.500v10" />
  </Icon>
);
/** A print on its two clips. */
export const PrintIcon = (p: Props) => (
  <Icon {...p}>
    <path d="M5.500 7h13a1 1 0 0 1 1 1v11.500a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1zM8.500 3.500v5M15.500 3.500v5M7.500 17l3-3.500 2.300 2.300 1.700-1.800 2 3" />
  </Icon>
);
/** A marker in the ground with a short pennant. */
export const MarkerIcon = (p: Props) => (
  <Icon {...p}>
    <path d="M9 20.500v-17M9 4.500l9 3.300-9 3.700M4.500 20.500h9.500" />
  </Icon>
);
/** A reply slip with a tick. */
export const SlipIcon = (p: Props) => (
  <Icon {...p}>
    <path d="M6 3.500h12a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-15a1 1 0 0 1 1-1zM8.500 12.500l2.500 2.500 4.500-5.500" />
  </Icon>
);
/** A parcel with a flat bow. */
export const ParcelIcon = (p: Props) => (
  <Icon {...p}>
    <path d="M5 10h14v9.500a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1zM3.500 10h17M12 10v10.500M12 10C9 10 6.500 9 6.500 7s3.500-1.700 5.500 3c2-4.700 5.500-5 5.500-3S15 10 12 10z" />
  </Icon>
);
/** The satin loop, for the way back to the top. */
export const LoopIcon = (p: Props) => (
  <Icon {...p}>
    <path d="M12 20.500V9M7.500 12.500 12 8l4.500 4.500M6.500 4h11" />
  </Icon>
);
/** Out to the map app. */
export const WayIcon = (p: Props) => (
  <Icon {...p}>
    <path d="M10 5H6a1.500 1.500 0 0 0-1.500 1.500V18A1.500 1.500 0 0 0 6 19.500h11.500A1.500 1.500 0 0 0 19 18v-4M14 4h6v6M20 4l-9 9" />
  </Icon>
);
/** Two prints side by side. */
export const CompareIcon = (p: Props) => (
  <Icon {...p}>
    <path d="M3.500 7.500h7v11h-7zM13.500 7.500h7v11h-7zM7 7.500v-3h10v3" />
  </Icon>
);
export const PlayIcon = (p: Props) => (
  <Icon {...p}>
    <path fill="currentColor" d="M8.500 6v12l9.500-6z" />
  </Icon>
);
export const PauseIcon = (p: Props) => (
  <Icon {...p}>
    <path strokeWidth={2.6} d="M8.500 6.500v11M15.500 6.500v11" />
  </Icon>
);
export const ReplayIcon = (p: Props) => (
  <Icon {...p}>
    <path d="M5 12a7.200 7.200 0 1 0 2.300-5.200M7.600 3.200v4h4" />
  </Icon>
);
export const RetryIcon = (p: Props) => (
  <Icon {...p}>
    <path d="M19 12a7 7 0 1 1-2.200-5.100M17 3v4h-4" />
  </Icon>
);
export const CloseIcon = (p: Props) => (
  <Icon {...p}>
    <path d="m6 6 12 12M18 6 6 18" />
  </Icon>
);
export const ChevronIcon = ({ dir, ...p }: Props & { dir: "left" | "right" }) => (
  <Icon {...p}>
    <path d={dir === "left" ? "M14.800 5 8 12l6.800 7" : "M9.200 5l6.800 7-6.800 7"} />
  </Icon>
);
export const ZoomIcon = ({ out, ...p }: Props & { out?: boolean }) => (
  <Icon {...p}>
    <circle cx="10.600" cy="10.600" r="6.600" />
    <path
      d={
        out
          ? "m15.800 15.800 4.400 4.400M7.900 10.600h5.400"
          : "m15.800 15.800 4.400 4.400M7.900 10.600h5.400M10.600 7.900v5.400"
      }
    />
  </Icon>
);
export const MissingIcon = (p: Props) => (
  <Icon {...p}>
    <path d="M4 4.600h16v14.800H4zM4 16.600l4.600-4.600 3 3M20 4.600 4 19.400" />
  </Icon>
);
/** The music button: a note, or a line through it. */
export const MusicIcon = ({ playing }: { playing: boolean }) => (
  <Icon size={21}>
    <path d="M9.200 17.400V5.600l9.600-1.800v11.600" />
    <circle cx="6.900" cy="17.500" r="2.300" />
    <circle cx="16.500" cy="15.500" r="2.300" />
    {!playing && <path d="M3.600 3.600 20.400 20.400" strokeWidth={1.8} />}
  </Icon>
);
