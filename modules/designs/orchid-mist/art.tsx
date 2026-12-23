/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { ART, OM } from "./palette";
import "./theme.css";

/** Orchid Mist's built pieces: the glasshouse arch, the sheet of cotton paper, the shade of leaves. */

/** The opening inside portrait-arch.webp (the inner tube), and its rounded head. */
const ARCH_OPENING: CSSProperties = { left: "7.4%", right: "7.4%", top: "8.6%", bottom: "1.2%", borderRadius: "50% 50% 0 0 / 30.6% 30.6% 0 0" };

/**
 * The Orchid Conservatory's arch: a champagne glasshouse frame with whatever is
 * inside it (a photo). The frame never covers the picture's middle.
 */
export function GlassArch({ children, className, small }: { children: ReactNode; className?: string; small?: boolean }) {
  return (
    <div className={cn("relative aspect-[900/1377]", className)}>
      <div className="absolute overflow-hidden" style={{ ...ARCH_OPENING, background: OM.eucalyptus }}>{children}</div>
      {/* The glass bay's own shade on the photo's edge. */}
      <span aria-hidden className="pointer-events-none absolute shadow-[inset_0_6px_18px_rgba(28,53,43,0.28)]" style={ARCH_OPENING} />
      <img src={small ? ART.archSmall : ART.arch} alt="" aria-hidden className="pointer-events-none absolute inset-0 size-full drop-shadow-[0_3px_4px_rgba(28,53,43,0.28)]" />
    </div>
  );
}

/** With no photo yet, the arch holds a spray of orchids in mist. */
export function ArchFlowers() {
  return (
    <span className="relative flex size-full items-center justify-center" style={{ background: `linear-gradient(180deg, ${OM.porcelain}, ${OM.eucalyptus})` }}>
      <img src={ART.cluster} alt="" aria-hidden className="w-[84%]" />
    </span>
  );
}

/** A sheet of handmade cotton paper with real deckled edges; it grows with its text. */
export function PaperSheet({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return <div className={cn("om-paper relative", className)} style={{ color: OM.ink, ...style }}>{children}</div>;
}

/** The soft shadow of eucalyptus leaves falling across a page. */
export function LeafShade({ className, flip }: { className?: string; flip?: boolean }) {
  return <img src={ART.leafShadow} alt="" aria-hidden loading="lazy" className={cn("pointer-events-none absolute mix-blend-multiply", flip && "-scale-x-100", className)} />;
}

/** A fine champagne hairline that fades at both ends. */
export function Hairline({ className }: { className?: string }) {
  return <span aria-hidden className={cn("block h-px", className)} style={{ background: `linear-gradient(90deg, transparent, ${OM.champagne} 22%, ${OM.champagne} 78%, transparent)` }} />;
}

/** One gate leaf, held still: placed so its lock rail sits on the line where it is put. */
export function GateLeafArt({ side, style }: { side: "left" | "right"; style?: CSSProperties }) {
  return <img src={ART.gate[side]} alt="" aria-hidden className="absolute inset-x-0 top-0 w-full max-w-none -translate-y-[34.8%]" style={style} />;
}
