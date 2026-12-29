/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { cn } from "@/lib/cn";
import { ART, OV } from "./palette";

/**
 * Ocean Vows' ornaments. Pearls, the arch, the ring, the seal and the shell are pictures of real
 * materials (our own renders, public/templates/ocean-vows/); fine lines and the line-drawn scallop
 * are drawn in code. Initials are always live text. No hooks: these render on the server too.
 */

const round = (n: number) => Math.round(n * 100) / 100;

/**
 * Where a photo sits inside `PearlArch` (its inner champagne line, 16 of 300 in from the sides and top)
 * and the clip-path that rounds its head to the same circle.
 */
export const ARCH_OPENING = { top: "3.8%", left: "5.33%", right: "5.33%", bottom: "0" } as const;
export const ARCH_CLIP = "inset(0 round 50% 50% 0 0 / 33.2% 33.2% 0 0)";

/**
 * The signature pearl arch: a nacre rim between two champagne wires, with a strand of freshwater
 * pearls that swell a little toward the crown. Keep its box at 5 : 7. The photo sits in `ARCH_CLIP` under it.
 */
export function PearlArch({ className }: { className?: string }) {
  return <img src={ART.arch} width={750} height={1050} alt="" aria-hidden className={cn("pointer-events-none", className)} />;
}

/** A strand of pearls on a silk thread, hanging in a shallow curve. */
export function PearlStrand({ className }: { className?: string }) {
  return <img src={ART.strand} width={900} height={135} alt="" aria-hidden className={cn("pointer-events-none", className)} />;
}

/** A single pearl, for milestones and small marks. */
export function Pearl({ size = 14, className }: { size?: number; className?: string }) {
  return <img src={ART.pearl} width={size} height={size} alt="" aria-hidden className={cn("pointer-events-none", className)} />;
}

/** The scallop's outline and ribs, in a 100 × 90 box, hinge at the bottom. */
function scallopGeometry(ribs = 13) {
  const hx = 50;
  const hy = 80;
  const R = 66;
  const a0 = (-160 * Math.PI) / 180;
  const a1 = (-20 * Math.PI) / 180;
  const edge = Array.from({ length: ribs + 1 }, (_, i) => {
    const a = a0 + ((a1 - a0) * i) / ribs;
    return { x: hx + R * Math.cos(a), y: hy + 4 + R * 0.95 * Math.sin(a) };
  });
  // The rim: a small round bump between each two ribs.
  let d = `M ${round(hx - 9)} ${hy} L ${round(edge[0].x)} ${round(edge[0].y)}`;
  for (let i = 0; i < ribs; i++) {
    const p = edge[i];
    const q = edge[i + 1];
    const mx = (p.x + q.x) / 2;
    const my = (p.y + q.y) / 2;
    const nx = mx - hx;
    const ny = my - hy;
    const len = Math.hypot(nx, ny);
    d += ` Q ${round(mx + (nx / len) * 5)} ${round(my + (ny / len) * 5)} ${round(q.x)} ${round(q.y)}`;
  }
  d += ` L ${round(hx + 9)} ${hy} Z`;
  const ribLines = edge.slice(1, -1).map((p) => `M ${hx} ${hy} L ${round(hx + (p.x - hx) * 0.96)} ${round(hy + (p.y - hy) * 0.96)}`).join(" ");
  // The two "ears" at the hinge.
  const ears = `M ${hx - 9} ${hy} L ${hx - 17} ${hy + 6} L ${hx - 6} ${hy + 8} Z M ${hx + 9} ${hy} L ${hx + 17} ${hy + 6} L ${hx + 6} ${hy + 8} Z`;
  return { d, ribLines, ears };
}

/** A fine-line scallop shell, the design's emblem (on the seal, the monogram and the sheets). */
export function Scallop({ className, color = "currentColor", strokeWidth = 2.2 }: { className?: string; color?: string; strokeWidth?: number }) {
  const g = scallopGeometry();
  return (
    <svg viewBox="0 0 100 92" className={className} fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinejoin="round" strokeLinecap="round" aria-hidden>
      <path d={g.d} />
      <path d={g.ribLines} strokeWidth={strokeWidth * 0.6} />
      <path d={g.ears} />
    </svg>
  );
}

/**
 * The mother-of-pearl seal that opens the invitation: a turned nacre disc with a champagne wire and a
 * scallop in relief, the couple's initials set on its plain half. `sheenClassName` is the light that
 * crosses it (set by the opening).
 */
export function PearlSeal({ initials, size = 112, className, sheenClassName }: { initials: string; size?: number; className?: string; sheenClassName?: string }) {
  return (
    <span className={cn("relative block", className)} style={{ width: size, height: size }} aria-hidden>
      <span className="absolute inset-[3%] translate-y-[4px] rounded-full bg-[#123F4B]/35 blur-[6px]" />
      <img src={ART.seal} width={360} height={360} alt="" className="absolute inset-0 size-full" />
      <span className="absolute inset-[2%] overflow-hidden rounded-full">
        <span className={cn("absolute inset-y-0 -left-full w-full -skew-x-12 bg-linear-to-r from-transparent via-white/80 to-transparent", sheenClassName)} />
      </span>
      <span lang="en" className="lang-both absolute inset-x-0 top-[51%] text-center font-serif leading-none italic drop-shadow-[0_1px_0_rgba(255,255,255,0.95)]" style={{ fontSize: size * 0.22, color: OV.champagneDeep }}>
        {initials}
      </span>
    </span>
  );
}

/** A fine tide line: two long low waves in champagne, for dividers between chapters. */
export function TideLine({ className, color = OV.champagne }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 240 16" className={cn("pointer-events-none", className)} fill="none" stroke={color} strokeLinecap="round" aria-hidden>
      <path d="M2 9 C 30 2, 50 2, 78 9 S 126 16, 154 9 S 206 2, 238 9" strokeWidth="1.1" />
      <path d="M40 13 C 62 8, 84 8, 106 12.5" strokeWidth="0.7" strokeOpacity="0.6" />
      <path d="M134 12.5 C 156 8, 178 8, 200 13" strokeWidth="0.7" strokeOpacity="0.6" />
    </svg>
  );
}
