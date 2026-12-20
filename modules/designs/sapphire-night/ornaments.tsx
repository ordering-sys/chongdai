"use client";

import { useId, type CSSProperties, type ReactNode } from "react";
import { useReducedMotion } from "./useMedia";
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

/** A four-point star of light, `s` from its centre to each point. */
const star = (s: number) => {
  const w = s * 0.16;
  return `M0 ${-s} L${w} ${-w} L${s} 0 L${w} ${w} L0 ${s} L${-w} ${w} L${-s} 0 L${-w} ${-w} Z`;
};

// Fixed shapes, worked out once. Symmetric pieces are drawn as their right half and mirrored.
const DIVIDER_LEAVES = [leaf(1, 12, -32, 15, 3, 0.35), leaf(1, 12, 32, 15, 3, -0.35)].join(" ");

/** What a drawing is painted with: gold (or the glint), its sapphires, and whether they sparkle. */
type Paint = { gold: string; gem: string; relief: string; spark: boolean };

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
      {/* A polished ridge down each petal, with a darker return at its edges. */}
      <linearGradient id={`${o.id}p`} x1="0" y1="0" x2="1" y2=".15">
        <stop stopColor="#966021" />
        <stop offset=".22" stopColor="#F7CF74" />
        <stop offset=".46" stopColor="#FFF4C4" />
        <stop offset=".51" stopColor="#B67928" />
        <stop offset=".8" stopColor="#E6B554" />
        <stop offset="1" stopColor="#FFF0AA" />
      </linearGradient>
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
      <g filter={shadow ? o.lift : undefined}>{art({ gold: o.gold, gem: o.gem, relief: `url(#${o.id}p)`, spark: !o.still })}</g>
      {/* Limit the shine across the whole flower, including overlapping petals. */}
      {!o.still && <g opacity={0.42}>{art({ gold: o.glint, gem: "none", relief: o.glint, spark: false })}</g>}
    </>
  );
}

/** A sapphire in a gold collet; now and then a star of light flashes on it. */
function Gem({ p, cx, cy, size }: { p: Paint; cx: number; cy: number; size: number }) {
  return (
    <>
      <circle cx={cx} cy={cy} r={size + 1.6} fill={p.gold} />
      <circle cx={cx} cy={cy} r={size} fill={p.gem} />
      {p.gem !== "none" && (
        <g transform={`translate(${cx} ${cy}) scale(${size})`}>
          <path d="M-1 0 -.4 .35 0 1 .58 .18 1 0 .38 .8 0 1 -.72 .67Z" fill="#84CBFF" opacity=".8" />
          <path d="M-.85 -.18 -.42 -.8 .35 -.78 0 -.44Z" fill="#FFF" opacity=".8" />
        </g>
      )}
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

/** Each petal pivots from the setting. The inner ridge catches the light. */
function Lotus({ p, transform }: { p: Paint; transform: string }) {
  return (
    <g transform={transform}>
      {[-72, 72, -46, 46, -24, 24, 0].map((angle) => (
        <g key={angle} transform={`rotate(${angle}) scale(${1 - Math.abs(angle) / 185})`}>
          <path d="M0 2C-28-18-8-40 0-58C8-40 28-18 0 2Z" fill={p.relief} stroke={p.gold} strokeWidth="1.2" />
          {p.gem !== "none" && (
            <path d="M0-4Q-14-21 0-47Q14-21 0-4Z" fill="none" stroke="#784415" strokeWidth="1.2" opacity=".72" />
          )}
        </g>
      ))}
      <Gem p={p} cx={0} cy={-12} size={7.8} />
    </g>
  );
}

/** A chased vine with an open scroll, a curled leaf and a string of gold beads. */
function Vine({ p, transform }: { p: Paint; transform: string }) {
  return (
    <g transform={transform} fill={p.gold} strokeLinecap="round">
      <path d="M0 0C58 2 83-42 122-42C153-42 148-10 132-13C119-15 123-28 130-25M35-5C72-18 75-59 53-57C34-55 42-32 53-40" fill="none" stroke={p.gold} strokeWidth="2.5" />
      <path d="M8-3C38-10 22-33 44-41C29-24 55-14 8-3ZM61-15C89-34 71-50 103-63C85-45 106-32 61-15ZM102-38Q124-42 139-59Q131-34 102-38Z" />
      <path d="M3 5Q84 13 157-18M66-9Q103-32 114-23Q123-14 111-11" fill="none" stroke={p.gold} strokeWidth="1.3" />
      <path d="M144-31Q155-48 170-45Q154-41 144-31Z" />
      <circle cx="160" cy="-19" r="2.5" />
      <circle cx="130" cy="-25" r="2.4" />
      <circle cx="53" cy="-40" r="2.4" />
      {[0, 1, 2, 3, 4, 5].map(i => <circle key={i} cx={38 + i * 7} cy={-1 - i * i * .29} r={1.35} />)}
    </g>
  );
}

function CrownArt({ p }: { p: Paint }) {
  return (
    <>
      <Mirrored w={400}>
        <Vine p={p} transform="translate(220 95)" />
        <path d="M200 102Q251 105 271 96Q245 100 232 96Z" fill={p.gold} />
      </Mirrored>
      <Lotus p={p} transform="translate(200 98) scale(1.55)" />
      <ellipse cx="200" cy="101" rx="25" ry="4" fill={p.gold} />
    </>
  );
}

function MedallionArt({ p }: { p: Paint }) {
  return (
    <>
      <Mirrored w={400}>
        <Vine p={p} transform="translate(217 21) scale(1 -.86)" />
      </Mirrored>
      <Lotus p={p} transform="translate(200 21) rotate(180) scale(1.06)" />
      <path d="M200 78Q214 92 200 105Q186 92 200 78Z" fill={p.relief} />
      <Gem p={p} cx={200} cy={93} size={4} />
    </>
  );
}

/** The crest's scrolls, either side of its heart (a bud with a sapphire, or room for the lily). */
function CrestArt({ p, bud }: { p: Paint; bud: boolean }) {
  return (
    <>
      <Mirrored w={240}>
        <Vine p={p} transform="translate(132 67) scale(.62 .76)" />
      </Mirrored>
      {bud && <Lotus p={p} transform="translate(120 68)" />}
    </>
  );
}

/** One vine corner, 100×100, for the top-left corner: the card's corner is at (56, 56). */
function CornerArt({ p }: { p: Paint }) {
  return (
    <>
      <path d="M96 49 H60 C53.4 49 49 53.4 49 60 V96" fill="none" stroke={p.gold} strokeWidth={1.8} strokeLinecap="round" />
      <path d="M84 43 H58 C49.7 43 43 49.7 43 58 V84" fill="none" stroke={p.gold} strokeWidth={0.8} opacity={0.85} />
      <path d="M47 47 C35 37 21 37 16 45 C12 52 19 59 25 55 C28 53 26 48 22 50" fill="none" stroke={p.gold} strokeWidth={1.4} strokeLinecap="round" />
      <path d="M47 47 C37 35 37 21 45 16 C52 12 59 19 55 25 C53 28 48 26 50 22" fill="none" stroke={p.gold} strokeWidth={1.4} strokeLinecap="round" />
      <Lotus p={p} transform="translate(47 47) rotate(-45) scale(.68)" />
      <Gem p={p} cx={56} cy={56} size={4.6} />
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
            </>
          )}
        />
      </svg>
      <span className="absolute bottom-[88%] left-1/2 aspect-[360/98] w-[46%] -translate-x-1/2 bg-[url('/templates/sapphire-night/lotus-plaque.webp')] bg-cover bg-top" />
      <span className="absolute top-[83%] left-1/2 aspect-[900/166] w-[65%] -translate-x-1/2 bg-[url('/templates/sapphire-night/garland.webp')] bg-contain bg-no-repeat" />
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
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0 z-10 rounded-xl border border-[#eec77e]">
      {["-top-5 -left-5", "-top-5 -right-5 -scale-x-100", "-bottom-5 -left-5", "-bottom-5 -right-5 -scale-x-100"].map((corner) => (
        <span key={corner} className={cn("absolute aspect-[5/3] w-[24%] max-w-[64px] bg-[url('/templates/sapphire-night/garland.webp')] bg-size-[320%_auto] bg-left bg-no-repeat [mask-image:linear-gradient(to_right,black_78%,transparent)]", corner)} />
      ))}
    </span>
  );
}
