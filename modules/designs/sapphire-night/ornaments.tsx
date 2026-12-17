"use client";

import { useId, type CSSProperties, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";

/**
 * Sapphire Night's gold ornaments, drawn as SVG: fine kbach flames in metal gold
 * with a small sapphire set in each, and the design's real blue water lily.
 * - the crown and the medallion (`SnCrown`, `SnMedallion`), above and below the cover
 *   arch and the doors' plaque, and small on the photo's ring (`SnRingFrame`);
 * - the crest over each title (`SnCrest`), with a sapphire or the lily at its heart;
 * - the divider's halves (`SnDividerHalf`), gold lines and beads out from a lily;
 * - the vine corners (`SnCorners`), outside the corners of the map and gift QR cards,
 *   so they frame a card without covering it.
 * A glint of light crosses the gold every few seconds and the sapphires sparkle
 * (SVG animation, drawn only when motion is allowed). Decorative only.
 */

const r = (n: number) => Math.round(n * 10) / 10;

/**
 * One kbach flame leaf: base at (x, y), pointing at `deg` (0 = right, -90 = up),
 * `L` long and `W` wide; the tip curls by `curl` (positive: anticlockwise).
 */
function leaf(x: number, y: number, deg: number, L: number, W: number, curl = 0.25) {
  const a = (deg * Math.PI) / 180;
  const pt = (u: number, v: number) => `${r(x + u * Math.cos(a) - v * Math.sin(a))} ${r(y + u * Math.sin(a) + v * Math.cos(a))}`;
  const tip = -curl * L;
  return `M${pt(0, 0)} C${pt(L * 0.25, -W * 1.1)} ${pt(L * 0.72, -W * 0.9 + tip * 0.5)} ${pt(L, tip)} C${pt(L * 0.68, -W * 0.15 + tip * 0.35)} ${pt(L * 0.3, W * 0.55)} ${pt(0, W * 0.25)} Z`;
}

/** Three leaves from one base, sweeping one way like the tongues of a flame. */
const flame = (x: number, y: number, deg: number, L: number, W: number, curl = 0.25) =>
  [leaf(x, y, deg + 40, L * 0.5, W * 0.6, curl), leaf(x, y, deg + 20, L * 0.74, W * 0.8, curl), leaf(x, y, deg, L, W, curl)].join(" ");

/** A four-point star of light, `s` from its centre to each point. */
const star = (s: number) => {
  const w = s * 0.16;
  return `M0 ${-s} L${w} ${-w} L${s} 0 L${w} ${w} L0 ${s} L${-w} ${w} L${-s} 0 L${-w} ${-w} Z`;
};

// Fixed shapes, worked out once. Symmetric pieces are drawn as their right half and mirrored.
const CROWN_LEAVES = [
  leaf(203, 92, -62, 40, 9, -0.35),
  leaf(206, 98, -18, 34, 7, -0.3),
  flame(236, 96, -58, 44, 9, 0.3),
  flame(280, 86, -50, 38, 8, 0.3),
  flame(320, 74, -40, 30, 6.5, 0.3),
  leaf(350, 70, -20, 34, 5, 0.35),
].join(" ");
const MEDALLION_LEAVES = [
  flame(226, 46, -8, 40, 8, 0.32),
  flame(268, 34, -28, 40, 8, 0.3),
  flame(312, 22, -16, 32, 6.5, 0.3),
  leaf(228, 54, 22, 40, 7, -0.25),
  leaf(276, 52, 14, 34, 6, -0.25),
].join(" ");
const CREST_LEAVES = [
  flame(140, 67, -74, 24, 5, 0.3),
  flame(163, 63, -62, 24, 5, 0.3),
  leaf(198, 38, -8, 24, 4.5, 0.32),
  leaf(186, 72.5, -12, 20, 3.6, 0.3),
  leaf(212, 64.5, -26, 18, 3.2, 0.3),
].join(" ");
const CREST_BUD_PETALS = [leaf(122, 67, -64, 26, 5.5, -0.35), leaf(124, 70, -20, 20, 4, -0.3)].join(" ");
const CORNER_LEAVES = [flame(47, 47, -135, 34, 5.5, 0.3), leaf(96, 49, 0, 16, 3, -0.2), leaf(49, 96, 90, 16, 3, 0.2)].join(" ");
const DIVIDER_LEAVES = [leaf(1, 12, -32, 15, 3, 0.35), leaf(1, 12, 32, 15, 3, -0.35)].join(" ");

/** What a drawing is painted with: gold (or the glint), its sapphires, and whether they sparkle. */
type Paint = { gold: string; gem: string; spark: boolean };

/** Ids unique to one drawing, and whether it may move. */
function useOrnament() {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const still = useReducedMotion() ?? false;
  return { id, still, gold: `url(#${id}g)`, gem: `url(#${id}s)`, lift: `url(#${id}f)`, glint: `url(#${id}h)`, fade: `url(#${id}l)` };
}
type Ornament = ReturnType<typeof useOrnament>;

/**
 * The paints of one `w`×`h` drawing. The glint is a narrow band of light that
 * crosses the whole drawing in about two seconds, then waits off to the side;
 * `glintAt` sets when it first passes, so neighbouring ornaments don't flash together.
 */
function Defs({ o, w, h, glintAt = 1.5, every = 7 }: { o: Ornament; w: number; h: number; glintAt?: number; every?: number }) {
  return (
    <defs>
      {/* Bands of light and shade that repeat, so the gold reads as metal at any size. */}
      <linearGradient id={`${o.id}g`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={r(w * 0.12)} y2={r(h * 0.55)} spreadMethod="reflect">
        <stop offset="0" stopColor="#FFF6D2" />
        <stop offset="0.35" stopColor="#F0CF7A" />
        <stop offset="0.62" stopColor="#C79A3E" />
        <stop offset="0.85" stopColor="#F7DE96" />
        <stop offset="1" stopColor="#E2B95C" />
      </linearGradient>
      <radialGradient id={`${o.id}s`} cx="0.36" cy="0.32" r="0.75">
        <stop offset="0" stopColor="#E4EEFF" />
        <stop offset="0.3" stopColor="#6E9BEA" />
        <stop offset="0.75" stopColor="#244C9E" />
        <stop offset="1" stopColor="#132E66" />
      </radialGradient>
      {/* Gold that fades out along a line (the divider). */}
      <linearGradient id={`${o.id}l`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={w} y2="0">
        <stop offset="0" stopColor="#F3D88E" />
        <stop offset="0.55" stopColor="#C79A3E" stopOpacity="0.75" />
        <stop offset="1" stopColor="#C79A3E" stopOpacity="0" />
      </linearGradient>
      {!o.still && (
        <linearGradient
          id={`${o.id}h`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={r(w * 0.3)} y2={h}
          gradientTransform={`translate(${-w} 0)`}
        >
          <stop offset="0.38" stopColor="#FFF4D6" stopOpacity="0" />
          <stop offset="0.5" stopColor="#FFF7E2" stopOpacity="0.72" />
          <stop offset="0.62" stopColor="#FFF4D6" stopOpacity="0" />
          <animateTransform
            attributeName="gradientTransform" type="translate"
            values={`${-w} 0; ${w} 0; ${w} 0`} keyTimes="0; 0.24; 1" keySplines="0.45 0 0.55 1; 0 0 1 1" calcMode="spline"
            dur={`${every}s`} begin={`${glintAt}s`} repeatCount="indefinite"
          />
        </linearGradient>
      )}
      <filter id={`${o.id}f`} x="-5%" y="-10%" width="110%" height="130%">
        <feDropShadow dx="0" dy="1.4" stdDeviation="1.2" floodColor="#000" floodOpacity="0.5" />
      </filter>
    </defs>
  );
}

/** Draws `art` in gold with its shadow, then again in the passing glint (when motion is allowed). */
function Gilded({ o, art, shadow = true }: { o: Ornament; art: (p: Paint) => ReactNode; shadow?: boolean }) {
  return (
    <>
      <g filter={shadow ? o.lift : undefined}>{art({ gold: o.gold, gem: o.gem, spark: !o.still })}</g>
      {!o.still && <g>{art({ gold: o.glint, gem: "none", spark: false })}</g>}
    </>
  );
}

/** A sapphire in a gold collet; now and then a star of light flashes on it. */
function Gem({ p, cx, cy, size }: { p: Paint; cx: number; cy: number; size: number }) {
  return (
    <>
      <circle cx={cx} cy={cy} r={size + 1.6} fill={p.gold} />
      <circle cx={cx} cy={cy} r={size} fill={p.gem} />
      {p.spark && (
        <g transform={`translate(${r(cx - size * 0.3)} ${r(cy - size * 0.35)})`}>
          <path d={star(size * 1.9)} fill="#FFFFFF" transform="scale(0)">
            <animateTransform
              attributeName="transform" type="scale" values="0; 1; 0; 0" keyTimes="0; 0.05; 0.12; 1"
              dur="5.5s" begin={`${r(2 + ((cx * 7 + cy * 3) % 40) / 10)}s`} repeatCount="indefinite"
            />
          </path>
        </g>
      )}
    </>
  );
}

/** Draws `children` and its mirror image across the middle of a `w`-wide drawing. */
function Mirrored({ w, children }: { w: number; children: ReactNode }) {
  return (
    <>
      <g>{children}</g>
      <g transform={`matrix(-1 0 0 1 ${w} 0)`}>{children}</g>
    </>
  );
}

function CrownArt({ p }: { p: Paint }) {
  return (
    <>
      <Mirrored w={400}>
        <path d={CROWN_LEAVES} fill={p.gold} />
        <path d="M214 100 C250 101 278 94 300 82 C320 71 338 65 356 68 C370 71 372 86 361 88 C353 90 349 82 355 79" fill="none" stroke={p.gold} strokeWidth={2} strokeLinecap="round" />
        <path d="M220 104 C270 107 330 102 388 84" fill="none" stroke={p.gold} strokeWidth={0.9} opacity={0.8} />
        <circle cx={392} cy={82} r={1.8} fill={p.gold} />
      </Mirrored>
      <path d="M176 104 C182 94 191 89 200 89 C209 89 218 94 224 104 Z" fill={p.gold} />
      <path d="M200 6 C204 22 219 34 218 56 C217 72 208 82 200 88 C192 82 183 72 182 56 C181 34 196 22 200 6 Z" fill={p.gold} />
      <path d="M200 20 C203 31 211 41 210 57 C209 68 204 75 200 79 C196 75 191 68 190 57 C189 41 197 31 200 20 Z" fill="none" stroke="#7A5A1E" strokeWidth={0.8} opacity={0.55} />
      <Gem p={p} cx={200} cy={58} size={5.5} />
    </>
  );
}

function MedallionArt({ p }: { p: Paint }) {
  return (
    <>
      <Mirrored w={400}>
        <path d={MEDALLION_LEAVES} fill={p.gold} />
        <path d="M222 50 C252 51 276 42 298 28 C316 17 334 13 350 18 C364 23 362 38 351 37 C343 36 342 28 348 27" fill="none" stroke={p.gold} strokeWidth={2} strokeLinecap="round" />
        <path d="M224 54 C250 60 276 60 300 54" fill="none" stroke={p.gold} strokeWidth={1.3} strokeLinecap="round" />
        <path d="M220 6 C276 3 334 8 388 26" fill="none" stroke={p.gold} strokeWidth={0.9} opacity={0.8} />
        <circle cx={392} cy={28} r={1.8} fill={p.gold} />
      </Mirrored>
      {[0, 90, 180, 270].map((d) => (
        <path key={d} transform={`rotate(${d} 200 50)`} d="M200 15 C207 23 207 28 200 31 C193 28 193 23 200 15 Z" fill={p.gold} />
      ))}
      {[45, 135, 225, 315].map((d) => (
        <path key={d} transform={`rotate(${d} 200 50)`} d="M200 22 C204 26 204 29 200 31 C196 29 196 26 200 22 Z" fill={p.gold} />
      ))}
      <circle cx={200} cy={50} r={19.5} fill="none" stroke={p.gold} strokeWidth={2.6} />
      <circle cx={200} cy={50} r={15.5} fill="none" stroke={p.gold} strokeWidth={0.8} strokeDasharray="0 3.4" strokeLinecap="round" />
      <Gem p={p} cx={200} cy={50} size={8} />
      <path d="M200 70 C208 80 208 90 200 104 C192 90 192 80 200 70 Z" fill={p.gold} />
    </>
  );
}

/** The crest's scrolls, either side of its heart (a bud with a sapphire, or room for the lily). */
function CrestArt({ p, bud }: { p: Paint; bud: boolean }) {
  return (
    <>
      <Mirrored w={240}>
        <path d={CREST_LEAVES} fill={p.gold} />
        <path d="M124 67 C150 69 174 63 190 48 C203 36 204 19 192 14 C181 10 172 21 179 29 C185 35 193 30 190 24" fill="none" stroke={p.gold} strokeWidth={2} strokeLinecap="round" />
        <path d="M126 72 C160 78 198 73 228 58" fill="none" stroke={p.gold} strokeWidth={1.1} strokeLinecap="round" opacity={0.9} />
        <circle cx={232} cy={56} r={1.8} fill={p.gold} />
        {bud && <path d={CREST_BUD_PETALS} fill={p.gold} />}
      </Mirrored>
      {bud && (
        <>
          <path d="M106 73 C110 67 115 65 120 65 C125 65 130 67 134 73 Z" fill={p.gold} />
          <path d="M120 10 C123.5 23 133 31 132 46 C131 57 125.5 63 120 67 C114.5 63 109 57 108 46 C107 31 116.5 23 120 10 Z" fill={p.gold} />
          <path d="M120 21 C122.5 30 128 37 127.5 47 C127 55 123.5 59 120 62 C116.5 59 113 55 112.5 47 C112 37 117.5 30 120 21 Z" fill="none" stroke="#7A5A1E" strokeWidth={0.7} opacity={0.5} />
          <Gem p={p} cx={120} cy={47} size={4.5} />
        </>
      )}
    </>
  );
}

/** One vine corner, 100×100, for the top-left corner: the card's corner is at (56, 56). */
function CornerArt({ p }: { p: Paint }) {
  return (
    <>
      <path d="M96 49 H60 C53.4 49 49 53.4 49 60 V96" fill="none" stroke={p.gold} strokeWidth={1.8} strokeLinecap="round" />
      <path d="M84 43 H58 C49.7 43 43 49.7 43 58 V84" fill="none" stroke={p.gold} strokeWidth={0.8} opacity={0.85} />
      <path d={CORNER_LEAVES} fill={p.gold} />
      <path d="M47 47 C35 37 21 37 16 45 C12 52 19 59 25 55 C28 53 26 48 22 50" fill="none" stroke={p.gold} strokeWidth={1.4} strokeLinecap="round" />
      <path d="M47 47 C37 35 37 21 45 16 C52 12 59 19 55 25 C53 28 48 26 50 22" fill="none" stroke={p.gold} strokeWidth={1.4} strokeLinecap="round" />
      <Gem p={p} cx={56} cy={56} size={3.6} />
    </>
  );
}

type ArtProps = { className?: string; style?: CSSProperties; glintAt?: number };

/** The crown, 400×110: its base (y = 104) rests on the top edge of what it crowns. */
export function SnCrown({ className, style, glintAt = 1.2 }: ArtProps) {
  const o = useOrnament();
  return (
    <svg aria-hidden viewBox="0 0 400 110" className={cn("pointer-events-none aspect-[400/110] overflow-visible", className)} style={style}>
      <Defs o={o} w={400} h={110} glintAt={glintAt} />
      <Gilded o={o} art={(p) => <CrownArt p={p} />} />
    </svg>
  );
}

/** The medallion, 400×110: its top (y = 6) hangs from the bottom edge of what it closes. */
export function SnMedallion({ className, style, glintAt = 2.2 }: ArtProps) {
  const o = useOrnament();
  return (
    <svg aria-hidden viewBox="0 0 400 110" className={cn("pointer-events-none aspect-[400/110] overflow-visible", className)} style={style}>
      <Defs o={o} w={400} h={110} glintAt={glintAt} />
      <Gilded o={o} art={(p) => <MedallionArt p={p} />} />
    </svg>
  );
}

/**
 * The crest over a title, 240×84: gold scrolls either side of its heart. Without
 * `heart`, the heart is a gold bud set with a sapphire; otherwise `heart` (the
 * design's real water lily) fills a square box in the middle, a little above the scrolls' base.
 */
export function SnCrest({ heart, className, style, glintAt = 1.6 }: ArtProps & { heart?: ReactNode }) {
  const o = useOrnament();
  return (
    <span aria-hidden className={cn("pointer-events-none relative block aspect-[240/84]", className)} style={style}>
      <svg viewBox="0 0 240 84" className="absolute inset-0 size-full overflow-visible">
        <Defs o={o} w={240} h={84} glintAt={glintAt} />
        <Gilded o={o} art={(p) => <CrestArt p={p} bud={!heart} />} />
      </svg>
      {heart && <span className="absolute top-[56%] left-1/2 aspect-square w-[23%] -translate-x-1/2 -translate-y-1/2">{heart}</span>}
    </span>
  );
}

/**
 * One half of the divider, 120×24, drawn for the right side (`flip` for the left):
 * two gold leaves at the lily, then a gold line fading out, strung with beads.
 */
export function SnDividerHalf({ flip, className, glintAt = 1.8 }: { flip?: boolean; className?: string; glintAt?: number }) {
  const o = useOrnament();
  const beads = [[24, 2.3], [38, 1.7], [66, 1.4], [80, 1.1], [94, 0.8]] as const;
  return (
    <svg aria-hidden viewBox="0 0 120 24" className={cn("pointer-events-none block overflow-visible", flip && "-scale-x-100", className)}>
      <Defs o={o} w={120} h={24} glintAt={glintAt} every={8} />
      <path d="M3 12 H118" stroke={o.fade} strokeWidth={1.1} />
      <Gilded
        o={o} shadow={false}
        art={(p) => (
          <>
            <path d={DIVIDER_LEAVES} fill={p.gold} />
            {beads.map(([x, size], i) => <circle key={x} cx={x} cy={12} r={size} fill={p.gold} opacity={1 - i * 0.14} />)}
            <path d="M52 8.6 L55.4 12 L52 15.4 L48.6 12 Z" fill={p.gold} opacity={0.9} />
          </>
        )}
      />
    </svg>
  );
}

/**
 * The gold ring round the first photo, 400×400: the photo is the circle of radius 144
 * at the centre (14% in from each side). The beaded outer ring turns very slowly.
 */
export function SnRingFrame({ className, style }: ArtProps) {
  const o = useOrnament();
  return (
    <span aria-hidden className={cn("pointer-events-none relative block", className)} style={style}>
      {/* Its own layer, so the browser turns it without redrawing (stopped for "reduce motion"). */}
      <svg viewBox="0 0 400 400" className="absolute inset-0 size-full overflow-visible motion-safe:animate-[spin_120s_linear_infinite]">
        <circle cx={200} cy={200} r={165} fill="none" stroke="#E8C872" strokeWidth={2.6} strokeDasharray="0 9.4" strokeLinecap="round" opacity={0.9} />
      </svg>
      <svg viewBox="0 0 400 400" className="absolute inset-0 size-full overflow-visible">
        <Defs o={o} w={400} h={400} glintAt={1.4} every={8} />
        <Gilded
          o={o}
          art={(p) => (
            <>
              <circle cx={200} cy={200} r={148.5} fill="none" stroke={p.gold} strokeWidth={1.2} />
              <circle cx={200} cy={200} r={156} fill="none" stroke={p.gold} strokeWidth={6} />
              <g transform="translate(100 -6) scale(0.5)"><CrownArt p={p} /></g>
              <g transform="translate(100 343) scale(0.5)"><MedallionArt p={p} /></g>
            </>
          )}
        />
      </svg>
    </span>
  );
}

/** Each corner: the two sides it sits against, and how the top-left drawing is flipped to fit it. */
const CORNERS = [
  { x: "left", y: "top", flip: undefined },
  { x: "right", y: "top", flip: "scaleX(-1)" },
  { x: "left", y: "bottom", flip: "scaleY(-1)" },
  { x: "right", y: "bottom", flip: "scale(-1,-1)" },
] as const;

/**
 * The vine corners, laid over a `relative` card: each sits outside one corner,
 * `size` px square, so the card itself stays clear. Leave about half of `size` around the card.
 */
export function SnCorners({ size = 84, className }: { size?: number; className?: string }) {
  const o = useOrnament();
  const out = -size * 0.56;
  return (
    <span aria-hidden className={cn("pointer-events-none absolute inset-0 z-10", className)}>
      <svg width="0" height="0" className="absolute"><Defs o={o} w={100} h={100} glintAt={2} every={8} /></svg>
      {CORNERS.map((c) => (
        <svg
          key={c.x + c.y} viewBox="0 0 100 100" width={size} height={size} className="absolute overflow-visible"
          style={{ [c.x]: out, [c.y]: out, transform: c.flip }}
        >
          <Gilded o={o} art={(p) => <CornerArt p={p} />} />
        </svg>
      ))}
    </span>
  );
}

/** Frames the gift KHQR in the gift sheet (the design's `chrome.GiftQrFrame`). */
export function SnGiftQrFrame() {
  return <SnCorners size={76} />;
}
