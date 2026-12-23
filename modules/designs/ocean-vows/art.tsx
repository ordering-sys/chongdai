import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { OV } from "./palette";

/**
 * Ocean Vows' drawn ornaments: pearls, the pearl arch, the mother-of-pearl seal,
 * the scallop and the tide line. They are geometry (beads on a curve, a fan of
 * ribs), so they are drawn in code and stay sharp at any size; the flowers, silk
 * and ocean are photographs (public/templates/ocean-vows/). No hooks here: these
 * render on the server too, so each SVG takes an `id` for its gradients.
 */

const round = (n: number) => Math.round(n * 100) / 100;

/** A pearl's shading: a soft highlight up-left, a blush of pink and aqua at the rim, as nacre does. */
function PearlGradient({ id }: { id: string }) {
  return (
    <radialGradient id={id} cx="0.36" cy="0.32" r="0.75">
      <stop offset="0" stopColor="#FFFFFF" />
      <stop offset="0.3" stopColor="#FBF7F1" />
      <stop offset="0.62" stopColor="#E9E1D6" />
      <stop offset="0.82" stopColor="#D8D9D6" />
      <stop offset="0.92" stopColor="#E8D6D2" />
      <stop offset="1" stopColor="#B9B2A6" />
    </radialGradient>
  );
}

/** Points every `step` units along a polyline-with-arc path: the arch's two legs and its round head. */
function archPoints(w: number, h: number, inset: number, step: number) {
  const r = w / 2 - inset;
  const cx = w / 2;
  const cy = r + inset;
  const leg = h - cy;
  const arc = Math.PI * r;
  const total = leg * 2 + arc;
  const pts: { x: number; y: number }[] = [];
  for (let s = 0; s <= total; s += step) {
    if (s < leg) pts.push({ x: inset, y: h - s });
    else if (s < leg + arc) {
      const t = Math.PI + (s - leg) / r;
      pts.push({ x: cx + r * Math.cos(t), y: cy + r * Math.sin(t) });
    } else pts.push({ x: w - inset, y: cy + (s - leg - arc) });
  }
  return pts;
}

/** The arch's outline as an SVG path, `inset` in from the box. */
export function archPath(w: number, h: number, inset: number) {
  const r = w / 2 - inset;
  return `M ${inset} ${h} V ${r + inset} A ${r} ${r} 0 0 1 ${w - inset} ${r + inset} V ${h}`;
}

/**
 * Where a photo sits inside `PearlArch` (its inner champagne line, 16 of 300 in from the sides and top)
 * and the clip-path that rounds its head to the same circle.
 */
export const ARCH_OPENING = { top: "3.8%", left: "5.33%", right: "5.33%", bottom: "0" } as const;
export const ARCH_CLIP = "inset(0 round 50% 50% 0 0 / 33.2% 33.2% 0 0)";

/**
 * The signature pearl arch: a fine champagne line just inside a strand of pearls,
 * the pearls swelling a little toward the crown. Drawn at 300 × 420 and stretched
 * to its box by width (keep the box at 5 : 7). The photo sits in `ARCH_CLIP` under it.
 */
export function PearlArch({ id, className, style }: { id: string; className?: string; style?: CSSProperties }) {
  const W = 300;
  const H = 420;
  const beads = archPoints(W, H, 7, 9.2);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={cn("pointer-events-none", className)} style={style} aria-hidden>
      <defs><PearlGradient id={`${id}-p`} /></defs>
      <path d={archPath(W, H, 16)} fill="none" stroke={OV.champagne} strokeWidth="1.2" />
      <path d={archPath(W, H, 20)} fill="none" stroke={OV.champagne} strokeOpacity="0.45" strokeWidth="0.6" />
      {beads.map((p, i) => {
        // Larger toward the crown, with a small bead between every two, as a hand-strung strand.
        const crown = 1 - Math.min(1, Math.abs(p.y - 0) / H);
        const r = (i % 3 === 1 ? 2.6 : 3.7) + crown * 1.3;
        return (
          <g key={i}>
            <circle cx={round(p.x)} cy={round(p.y + 0.8)} r={r} fill="#123F4B" opacity="0.12" />
            <circle cx={round(p.x)} cy={round(p.y)} r={r} fill={`url(#${id}-p)`} />
          </g>
        );
      })}
    </svg>
  );
}

/** A strand of pearls hanging in a shallow curve, for dividers and the closing. `sag` is the curve's depth in % of the width. */
export function PearlStrand({ id, className, count = 23, sag = 9 }: { id: string; className?: string; count?: number; sag?: number }) {
  const W = 300;
  const H = 12 + (sag / 100) * W;
  const beads = Array.from({ length: count }, (_, i) => {
    const t = i / (count - 1);
    return { x: 8 + t * (W - 16), y: 7 + Math.sin(Math.PI * t) * (H - 14), r: i % 2 ? 3.2 : 4.4 - Math.abs(t - 0.5) * 1.6 };
  });
  return (
    <svg viewBox={`0 0 ${W} ${round(H)}`} className={cn("pointer-events-none", className)} aria-hidden>
      <defs><PearlGradient id={`${id}-p`} /></defs>
      {beads.map((b, i) => (
        <g key={i}>
          <circle cx={round(b.x)} cy={round(b.y + 0.8)} r={b.r} fill="#123F4B" opacity="0.12" />
          <circle cx={round(b.x)} cy={round(b.y)} r={b.r} fill={`url(#${id}-p)`} />
        </g>
      ))}
    </svg>
  );
}

/** A single pearl, for milestones and small marks. */
export function Pearl({ id, size = 14, className }: { id: string; size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 20 20" width={size} height={size} className={cn("pointer-events-none", className)} aria-hidden>
      <defs><PearlGradient id={`${id}-p`} /></defs>
      <circle cx="10" cy="10.6" r="8.6" fill="#123F4B" opacity="0.14" />
      <circle cx="10" cy="10" r="8.6" fill={`url(#${id}-p)`} />
    </svg>
  );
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

/** A wax seal's uneven round edge, as a CSS polygon (percent of the box). */
const SEAL_EDGE = `polygon(${Array.from({ length: 72 }, (_, i) => {
  const a = (i / 72) * Math.PI * 2;
  const r = 47 + Math.sin(a * 7 + 0.6) * 1.6 + Math.sin(a * 3 + 2.1) * 1.1 + Math.sin(a * 13) * 0.5;
  return `${round(50 + r * Math.cos(a))}% ${round(50 + r * Math.sin(a))}%`;
}).join(", ")})`;

/**
 * The mother-of-pearl wax seal that opens the invitation: ivory wax with a nacre
 * sheen (a slow conic play of pink, aqua and gold over it), a pressed inner ring,
 * the scallop emblem and the couple's initials in champagne. `sheen` is a class
 * for the light that crosses it (set by the opening).
 */
export function PearlSeal({ initials, size = 112, className, sheenClassName }: { initials: string; size?: number; className?: string; sheenClassName?: string }) {
  return (
    <span className={cn("relative block", className)} style={{ width: size, height: size }} aria-hidden>
      {/* Its shadow on the paper beneath, following the wax's edge. */}
      <span className="absolute inset-0 translate-y-[3px] bg-[#123F4B]/25 blur-[5px]" style={{ clipPath: SEAL_EDGE }} />
      <span
        className="absolute inset-0 overflow-hidden"
        style={{
          clipPath: SEAL_EDGE,
          background: [
            "radial-gradient(circle at 34% 28%, rgba(255,255,255,0.95), rgba(255,255,255,0) 42%)",
            "conic-gradient(from 210deg at 50% 50%, #f7efe6, #e6f2f0, #f3e2df, #fbf7ee, #dcefe9, #efe3cf, #f7efe6)",
          ].join(", "),
          boxShadow: "inset 0 -6px 12px rgba(18,63,75,0.18), inset 0 4px 8px rgba(255,255,255,0.9)",
        }}
      >
        <span className={cn("absolute inset-y-0 -left-full w-full -skew-x-12 bg-linear-to-r from-transparent via-white/80 to-transparent", sheenClassName)} />
      </span>
      {/* The pressed ring and the emblem: a raised champagne line with a highlight below it. */}
      <span className="absolute inset-[15%] rounded-full border border-[#B8A078]/70 shadow-[0_1px_0_rgba(255,255,255,0.9),inset_0_1px_2px_rgba(18,63,75,0.18)]" />
      <span className="absolute inset-0 flex flex-col items-center justify-center" style={{ color: OV.champagneInk }}>
        <Scallop className="w-[24%] drop-shadow-[0_1px_0_rgba(255,255,255,0.9)]" strokeWidth={3.4} />
        <span lang="en" className="lang-both mt-[2%] font-serif leading-none italic drop-shadow-[0_1px_0_rgba(255,255,255,0.9)]" style={{ fontSize: size * 0.2 }}>
          {initials}
        </span>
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
