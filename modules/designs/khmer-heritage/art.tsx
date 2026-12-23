/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { DoorSide } from "../types";
import { ART, KH } from "./palette";

/**
 * Khmer Heritage's pieces that need no browser (server-safe, no hooks).
 * Kbach is always the real carving (./README.md), never drawn: the gate panels,
 * the gilded crest and the rosette are images. What is drawn here is plain
 * geometry and material: rules, a bead moulding, the gable outline, silk and paper.
 */

/** Handmade parchment: faint cotton fibres (SVG noise), a warm edge and soft daylight from above. */
const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.42 0 0 0 0 0.32 0 0 0 0 0.18 0 0 0 0.1 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;
export const PAPER: CSSProperties = {
  backgroundColor: KH.silk,
  backgroundImage: `${GRAIN}, radial-gradient(120% 60% at 50% 0%, #FFFDF6, transparent 70%), radial-gradient(150% 110% at 50% 45%, transparent 60%, rgba(203,185,151,0.55))`,
};

/**
 * Royal emerald silk: a fine plain weave (two hairline grids), the sheen of a
 * fold running across it, and the cloth darkening toward its foot.
 */
export const SILK: CSSProperties = {
  backgroundColor: KH.jade,
  backgroundImage: [
    "repeating-linear-gradient(90deg, rgba(255,255,255,0.035) 0 1px, transparent 1px 3px)",
    "repeating-linear-gradient(0deg, rgba(0,0,0,0.07) 0 1px, transparent 1px 3px)",
    "linear-gradient(104deg, transparent 18%, rgba(196,232,214,0.13) 36%, transparent 50%, rgba(4,20,16,0.22) 68%, rgba(196,232,214,0.07) 86%, transparent)",
    `linear-gradient(180deg, ${KH.antique}, ${KH.jade} 42%, ${KH.emerald})`,
  ].join(", "),
};

/**
 * A length of emerald silk ribbon, woven with a gold thread along each edge.
 * `vertical` turns the weave and sheen for a ribbon that runs down the page.
 */
export function SilkBand({ className, style, vertical = false }: { className?: string; style?: CSSProperties; vertical?: boolean }) {
  const a = vertical ? "90deg" : "180deg";
  return (
    <span
      aria-hidden
      className={cn("block", className)}
      style={{
        backgroundColor: KH.jade,
        backgroundImage: [
          `linear-gradient(${a}, ${KH.champagne} 0 1.5px, transparent 1.5px calc(100% - 1.5px), ${KH.champagne} calc(100% - 1.5px))`,
          `linear-gradient(${a}, transparent 2.5px, rgba(210,180,119,0.45) 2.5px 3px, transparent 3px calc(100% - 3px), rgba(210,180,119,0.45) calc(100% - 3px) calc(100% - 2.5px), transparent calc(100% - 2.5px))`,
          `repeating-linear-gradient(${vertical ? "0deg" : "90deg"}, rgba(255,255,255,0.05) 0 1px, transparent 1px 3px)`,
          `linear-gradient(${a}, rgba(196,232,214,0.22), transparent 35%, rgba(3,18,14,0.35))`,
        ].join(", "),
        boxShadow: "0 3px 8px rgba(16,46,39,0.35)",
        ...style,
      }}
    />
  );
}

/** A ring of small gold beads (a bead moulding), drawn round the seal and the music button. */
export function BeadRing({ count = 40, className }: { count?: number; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={cn("pointer-events-none", className)}>
      <defs>
        <radialGradient id="kh-bead" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#FBF0CC" />
          <stop offset="0.45" stopColor="#D2B477" />
          <stop offset="1" stopColor="#7A5A22" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="47.6" fill="none" stroke="#6E5222" strokeWidth="0.6" />
      {Array.from({ length: count }, (_, i) => {
        const t = (i / count) * Math.PI * 2;
        const x = Math.round((50 + 46 * Math.cos(t)) * 100) / 100;
        const y = Math.round((50 + 46 * Math.sin(t)) * 100) / 100;
        return <circle key={i} cx={x} cy={y} r="2.3" fill="url(#kh-bead)" />;
      })}
    </svg>
  );
}

/**
 * The couple's seal: the gilded kbach rosette (real carving) inside a bead
 * moulding, its centre a polished gold dome with their initials engraved.
 */
export function Medallion({ size, monogram, className, style, children }: { size: number; monogram: string; className?: string; style?: CSSProperties; children?: ReactNode }) {
  return (
    <span aria-hidden className={cn("relative block shrink-0 rounded-full", className)} style={{ width: size, height: size, ...style }}>
      <span className="absolute inset-0 rounded-full" style={{ background: "radial-gradient(circle at 40% 32%, #8E6C2C, #4E3714 70%)", boxShadow: "0 10px 22px -6px rgba(16,8,3,0.65), 0 2px 4px rgba(16,8,3,0.4)" }} />
      <BeadRing className="absolute inset-0 size-full" count={Math.round(size / 3)} />
      <img src={ART.rosette} alt="" className="absolute inset-[9%] size-[82%] rounded-full" />
      <span
        className="absolute inset-[31%] flex items-center justify-center rounded-full"
        style={{
          background: "radial-gradient(circle at 36% 30%, #FFF6D8, #E2C681 30%, #B08D45 62%, #7A5A22 92%)",
          boxShadow: "0 1px 3px rgba(30,16,4,0.6), inset 0 -2px 5px rgba(70,46,10,0.55), inset 0 2px 3px rgba(255,250,228,0.7)",
        }}
      >
        <span lang="en" className="lang-both font-serif leading-none italic" style={{ fontSize: Math.max(11, size * 0.135), color: "#4A3410", textShadow: "0 1px 0 rgba(255,242,205,0.65)" }}>
          {monogram}
        </span>
      </span>
      {children}
    </span>
  );
}

/** The gilded kbach crest (the carving's whole chan-flower lozenge), 400 × 702. */
export function Crest({ className, style }: { className?: string; style?: CSSProperties }) {
  return <img src={ART.crest} alt="" aria-hidden className={cn("pointer-events-none block h-auto", className)} style={{ aspectRatio: "400 / 702", ...style }} />;
}

/** A small gilded rosette, for corners and milestones. */
export function Rosette({ className, style }: { className?: string; style?: CSSProperties }) {
  return <img src={ART.rosette} alt="" aria-hidden className={cn("pointer-events-none block aspect-square rounded-full", className)} style={{ boxShadow: "0 1px 3px rgba(48,37,28,0.35)", ...style }} />;
}

/** A fine double gold rule with a small diamond at its centre. */
export function GoldRule({ className, color = KH.gold }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 160 10" aria-hidden className={cn("block h-2.5", className)} preserveAspectRatio="none" fill="none" stroke={color}>
      <path d="M2 3.5 H66 M2 6.5 H66 M94 3.5 H158 M94 6.5 H158" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
      <path d="M80 1 L84.5 5 L80 9 L75.5 5 Z" fill={color} stroke="none" />
      <path d="M70 5 L73 3 L76 5 L73 7 Z M84 5 L87 3 L90 5 L87 7 Z" fill={color} stroke="none" opacity="0.7" />
    </svg>
  );
}

/**
 * Dark oiled teak with a gold fillet along each edge: the lintel over the
 * gates and the header of the stationery. Children sit on it.
 */
export function TeakBoard({ className, style, children, as: Tag = "div" }: { className?: string; style?: CSSProperties; children?: ReactNode; as?: "div" | "span" }) {
  return (
    <Tag
      className={cn("relative block", className)}
      style={{
        backgroundColor: KH.rosewood,
        backgroundImage: `linear-gradient(180deg, rgba(20,9,4,0.35), rgba(20,9,4,0.05) 30%, rgba(20,9,4,0.45)), url(${ART.teak})`,
        backgroundSize: "auto, cover",
        backgroundPosition: "center",
        boxShadow: `inset 0 1px 0 rgba(229,208,154,0.35), inset 0 -1px 0 ${KH.champagne}, inset 0 -3px 0 rgba(20,9,4,0.6), inset 0 -4px 0 rgba(210,180,119,0.45), 0 10px 18px -8px rgba(16,8,3,0.7)`,
        ...style,
      }}
    >
      {children}
    </Tag>
  );
}

/* ---------------------------------------------------------------------------
 * The Khmer gable: the signature portrait frame, after the porches of the
 * National Museum in Phnom Penh. A steep gable with nearly straight bargeboards
 * and small plain upturned tips, the real kbach carving filling it, on a beam and two
 * columns; the photo stands in the square doorway below, so no roof line ever
 * crosses a face. Plain outlines only. Geometry in a 100 × 170 box.
 * ------------------------------------------------------------------------- */
/** Where the photo goes, in the frame's box (use with `aspect-10/17`). */
export const GABLE_OPENING: CSSProperties = { left: "10%", top: "40%", width: "80%", height: "56.5%" };
const BARGE = "M50 1 C41 17 22 40 4 55.5 C1.5 57.5 -1 56.8 -2.2 53.8 C-3.8 58 -1.5 62.6 4 62.4 C21 49 41 29 50 14 C59 29 79 49 96 62.4 C101.5 62.6 103.8 58 102.2 53.8 C101 56.8 98.5 57.5 96 55.5 C78 40 59 17 50 1 Z";
const TYMPANUM = "M50 12 C41 28 22 48 5 62 H95 C78 48 59 28 50 12 Z";

/** The gilded gable, beam, columns and sill (place the photo under it, at GABLE_OPENING). */
export function GableFrame({ id, className }: { id: string; className?: string }) {
  const gold = `url(#${id}-g)`;
  return (
    <span aria-hidden className={cn("pointer-events-none absolute inset-0 block", className)}>
      <svg viewBox="0 0 100 170" className="absolute inset-0 size-full overflow-visible" fill="none">
        <defs>
          <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#F2E2B0" />
            <stop offset="0.35" stopColor="#C6A45E" />
            <stop offset="0.6" stopColor="#8E6C2C" />
            <stop offset="0.85" stopColor="#D8BD7C" />
            <stop offset="1" stopColor="#7A5A22" />
          </linearGradient>
          <clipPath id={`${id}-t`}><path d={TYMPANUM} /></clipPath>
        </defs>
        {/* The carved gable: the kbach panel's middle, on its own dark ground. */}
        <path d={TYMPANUM} fill={KH.carving} />
        <image href={ART.panel} x="19" y="-10" width="62" height="108.7" clipPath={`url(#${id}-t)`} />
        <path d={TYMPANUM} stroke="#0A0402" strokeOpacity="0.6" strokeWidth="1" />
        <path d={BARGE} fill={gold} stroke="#6E5222" strokeWidth="0.35" />
        <path d="M50 7.5 C41 23 21.5 44.5 4 59 M50 7.5 C59 23 78.5 44.5 96 59" stroke="#6E5222" strokeOpacity="0.75" strokeWidth="0.5" />
        {/* Beam, columns with capitals and feet, and the sill. */}
        <g fill={gold} stroke="#6E5222" strokeWidth="0.3">
          <rect x="4.5" y="68" width="5.5" height="96" />
          <rect x="90" y="68" width="5.5" height="96" />
          <rect x="1" y="62" width="98" height="6" />
          <rect x="3" y="68" width="8.5" height="2.6" />
          <rect x="88.5" y="68" width="8.5" height="2.6" />
          <rect x="3" y="160.5" width="8.5" height="3.5" />
          <rect x="88.5" y="160.5" width="8.5" height="3.5" />
          <rect x="0" y="164" width="100" height="5" />
        </g>
        <path d="M1 64 H99 M0 166 H100 M7.2 72 V159 M92.8 72 V159" stroke="#6E5222" strokeOpacity="0.6" strokeWidth="0.4" />
        <path d="M10 68 H90" stroke="#0A0402" strokeOpacity="0.45" strokeWidth="0.8" />
      </svg>
    </span>
  );
}

/* ---------------------------------------------------------------------------
 * One leaf of the Royal Khmer Gates, still: book-matched teak (the right leaf's
 * grain mirrors the left's, as a joiner would cut it), a raised frame, and two
 * recessed panels holding the carved kbach in teak with gold leaf, each in a
 * bevelled moulding with a fine gold fillet. Used by the animated gates
 * (./Gates) and the preview cover (./cover).
 * ------------------------------------------------------------------------- */
function CarvedPanel({ className }: { className: string }) {
  return (
    <span
      className={cn("absolute block", className)}
      style={{
        background: "linear-gradient(135deg, rgba(255,214,160,0.16), rgba(0,0,0,0) 40%, rgba(0,0,0,0.45))",
        boxShadow: "inset 0 0 0 1px rgba(8,3,1,0.75), 0 1px 0 rgba(255,214,160,0.12)",
      }}
    >
      <span
        className="absolute inset-1.25 block overflow-hidden"
        style={{ background: KH.carving, boxShadow: "inset 2px 3px 6px rgba(0,0,0,0.7), inset -1px -1px 2px rgba(255,214,160,0.12), 0 0 0 1px rgba(8,3,1,0.6)" }}
      >
        <img src={ART.panel} alt="" className="absolute inset-0 size-full object-contain" />
        <span className="absolute inset-1 border" style={{ borderColor: "rgba(210,180,119,0.42)" }} />
      </span>
    </span>
  );
}

export function GateLeafArt({ side }: { side: DoorSide }) {
  const left = side === "left";
  const sides = left ? "left-[15%] right-[11%]" : "left-[11%] right-[15%]";
  return (
    <span aria-hidden className="absolute inset-0 block overflow-hidden" style={{ background: KH.rosewood }}>
      <img src={ART.teak} alt="" className="absolute inset-0 size-full object-cover" style={left ? undefined : { transform: "scaleX(-1)" }} />
      {/* Morning light from the upper left: each leaf brighter toward the seam, darker at its hinge and its foot. */}
      <span
        className="absolute inset-0"
        style={{
          background: `linear-gradient(${left ? "90deg" : "270deg"}, rgba(12,5,2,0.55), rgba(12,5,2,0.12) 28%, transparent 62%, rgba(12,5,2,0.2)), linear-gradient(180deg, rgba(12,5,2,0.15), transparent 30%, rgba(12,5,2,0.45))`,
        }}
      />
      {/* The raised frame: a highlight on the stile's lit edge, a shadow on the other. */}
      <span className="absolute inset-0" style={{ boxShadow: "inset 0 0 0 1px rgba(6,2,1,0.7), inset 2px 0 0 rgba(255,220,170,0.08), inset -2px 0 0 rgba(0,0,0,0.3)" }} />
      <CarvedPanel className={cn(sides, "top-[33%] h-[27%]")} />
      <CarvedPanel className={cn(sides, "top-[67.5%] h-[25.5%]")} />
    </span>
  );
}

/** A small heading ornament: the gilded crest between two short gold rules. */
export function CrestRule({ className, crestClassName }: { className?: string; crestClassName?: string }) {
  return (
    <span aria-hidden className={cn("flex items-center justify-center gap-2", className)}>
      <GoldRule className="w-14 -scale-x-100" color={KH.champagne} />
      <Crest className={cn("w-4", crestClassName)} />
      <GoldRule className="w-14" color={KH.champagne} />
    </span>
  );
}
