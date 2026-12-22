/* eslint-disable @next/next/no-img-element -- static art; next/image adds nothing here */
import { useId } from "react";
import type { DoorSide } from "../types";
import { ARCH_CENTRE, ARCH_GILT, ARCH_H, ARCH_PATH, INNER_PATH, PHOTO, TWINKLES, WREATH } from "./wreath";
import "./night.css";

/** A fine lacquer grain (SVG noise), laid over the leaf at low strength. */
const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.55 0'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E")`;

/** A gilded metal edge: bright where the light falls, a deep fold, light again. */
export const GILT = "linear-gradient(135deg, #F7E8B8, #C9A24B 28%, #7E6124 50%, #D9B868 72%, #8A6A26)";

/**
 * The wreath on the doors: the same width as the opening's (./wreath
 * WREATH_WIDTH is a share of the column; a leaf is half of it, less its 4 px
 * inset) and at the same height (under the opening's 22 px silk band and 16 px
 * gap, less the leaf's 4 px inset), so the photo is found in it when the doors part.
 */
const DOOR_WREATH_WIDTH = "min(calc(176% + 8.8px), calc((100svh - 320px) * 0.75))";
const DOOR_WREATH_TOP = 34;
/**
 * The same box measured on the whole doorway instead of a leaf (a leaf is half the
 * doorway less 5 px, its 1 px edge and the panel's 4 px inset, and starts 4 px down),
 * centred on the seam: where FloatingDoorWreath stands in for the halves.
 */
const FLOAT_WIDTH = "min(88%, calc((100svh - 320px) * 0.75))";
const FLOAT_TOP = DOOR_WREATH_TOP + 4;

/** The wreath's gold arch: the line and a finer rule inside it, with a gradient of its own. */
function ArchLines({ className, style, bead }: { className?: string; style?: React.CSSProperties; bead?: boolean }) {
  const id = "gcarch" + useId().replace(/[^a-zA-Z0-9_-]/g, "");
  return (
    <svg aria-hidden className={`absolute overflow-visible ${className ?? ""}`} style={{ ...PHOTO, ...style }} viewBox={`0 0 100 ${ARCH_H}`} preserveAspectRatio="none">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          {ARCH_GILT.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />)}
        </linearGradient>
      </defs>
      <path d={ARCH_PATH} fill="none" stroke={`url(#${id})`} strokeWidth="2.6" vectorEffect="non-scaling-stroke" />
      <path d={INNER_PATH} fill="none" stroke="#F3DFA8" strokeOpacity="0.6" strokeWidth="0.9" vectorEffect="non-scaling-stroke" />
      {bead && (
        <path d={ARCH_PATH} pathLength={1} fill="none" stroke="#FFF6DC" strokeWidth="3.4" strokeLinecap="round" vectorEffect="non-scaling-stroke"
          className="gc-arch-bead [filter:drop-shadow(0_0_4px_rgba(255,236,190,0.95))]" />
      )}
    </svg>
  );
}

/**
 * The doors' wreath and arch whole, on the doorway rather than on the leaves, so it
 * does not turn with them. On the tap it takes the halves' place (they are the
 * same picture in the same place, breathing in step since the page loaded), so
 * the frame holds still while the doors swing away behind it, and then hands
 * over to the opening's own wreath, which stands in the same place (./DoorsArt).
 */
export function FloatingDoorWreath() {
  return (
    <span className="absolute block aspect-[3/4]" style={{ top: FLOAT_TOP, width: FLOAT_WIDTH, left: "50%", transform: `translateX(-${ARCH_CENTRE * 100}%)` }}>
      <ArchLines />
      <img src={WREATH} alt="" draggable={false} className="gc-breathe absolute inset-0 size-full object-contain select-none [filter:drop-shadow(0_12px_18px_rgba(0,0,0,0.55))]" />
    </span>
  );
}

/**
 * Half of the rumdul wreath and its gold arch, on one door. The whole frame is
 * drawn on both leaves, centred on the seam with the arch's centre line on it,
 * and each leaf (which clips to itself) shows its own half; when the doors
 * swing, each half goes with its door. Inside the arch: deep lacquer with warm
 * light from beyond at its crown. `live` (the Premium doors): on load the
 * rumdul grow up round the arch out of a soft focus and the gold line draws
 * itself; then, while the doors wait, the flowers breathe, a bead of light runs
 * round the arch now and then and points of light twinkle in the flowers, as in
 * the opening shot (all CSS, so both halves keep in step).
 */
function DoorWreath({ side, live, leaving }: { side: DoorSide; live: boolean; leaving: boolean }) {
  const left = side === "left";
  // On the tap the floating wreath takes over (see FloatingDoorWreath), so the halves step aside, unseen.
  const handOff: React.CSSProperties = { opacity: leaving ? 0 : 1, transition: "opacity 0.35s ease" };
  const place = left
    ? { right: `calc(${DOOR_WREATH_WIDTH} * ${-(1 - ARCH_CENTRE)})` }
    : { left: `calc(${DOOR_WREATH_WIDTH} * ${-ARCH_CENTRE})` };
  return (
    <span className="absolute block aspect-[3/4]" style={{ top: DOOR_WREATH_TOP, width: DOOR_WREATH_WIDTH, ...place }}>
      {/* The arch's field: lacquer sunk a little deeper, lit at its crown by the room beyond. */}
      <span
        className="absolute rounded-t-[999px] rounded-b-[3px]"
        style={{
          ...PHOTO,
          background: "radial-gradient(ellipse 75% 32% at 50% 6%, rgba(255,214,150,0.26), transparent 72%), radial-gradient(ellipse 90% 30% at 50% 100%, rgba(233,183,188,0.14), transparent 70%), linear-gradient(180deg, #0D1324, #172038 60%, #1B2540)",
          boxShadow: "inset 0 14px 30px rgba(0,0,0,0.55), inset 0 -8px 20px rgba(0,0,0,0.3)",
        }}
      />
      {/* The gold line round the arch, a finer rule inside it, and (live) a bead of light running round. */}
      <ArchLines className={live ? "gc-door-draw" : undefined} style={handOff} bead={live} />
      {/* (live) The flare at the crown as the two sides meet: it sits on the seam, half on each leaf. */}
      {live && (
        <span
          className="gc-door-crown pointer-events-none absolute size-40 rounded-full opacity-0 mix-blend-screen"
          style={{ left: `${ARCH_CENTRE * 100}%`, top: PHOTO.top, background: "radial-gradient(circle, rgba(255,244,214,0.95), rgba(233,207,142,0.45) 30%, transparent 65%)" }}
        />
      )}
      {/* The rumdul round the arch, and (live) points of light twinkling in them. */}
      <span className={`absolute inset-0 ${live ? "gc-door-grow" : ""}`} style={handOff}>
        <img src={WREATH} alt="" draggable={false} className={`absolute inset-0 size-full object-contain select-none [filter:drop-shadow(0_12px_18px_rgba(0,0,0,0.55))] ${live ? "gc-breathe" : ""}`} />
        {live && TWINKLES.map(([x, y, d], k) => (
          <span
            key={k}
            className="gc-spark absolute size-1.5 rounded-full bg-[#FFF3D0] shadow-[0_0_8px_3px_rgba(255,236,190,0.8)]"
            style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${3 + d * 1.7}s` }}
          />
        ))}
      </span>
    </span>
  );
}

/**
 * One door leaf in the opening's own hand: navy lacquer with a fine grain under
 * lamplight, a burnished gilt edge and a fine gold rule inside it (the card's
 * double rule), and across the two leaves the rumdul wreath with its gold arch
 * (half on each). The ring pulls hang at the seam inside the arch (./DoorsArt).
 * The left leaf carries the gilded strip that covers the meeting edge. Still
 * unless `glow` (the Premium doors): then light runs round the arch and
 * twinkles in the flowers.
 */
export function CarvedDoorLeaf({ side, glow, leaving = false }: { side: DoorSide; accent?: string; glow?: boolean; leaving?: boolean }) {
  const left = side === "left";
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <span className="gc-stars absolute inset-0 opacity-30" />
      {/* Lacquer: lamplight from above, the leaf darker towards its hinge, and a fine grain. */}
      <span
        className="absolute inset-0"
        style={{
          background: [
            "radial-gradient(ellipse 90% 45% at 50% 18%, rgba(255,236,190,0.10), transparent 70%)",
            `linear-gradient(${left ? "90deg" : "270deg"}, rgba(0,0,0,0.42), rgba(0,0,0,0.08) 55%, rgba(255,236,190,0.05))`,
          ].join(", "),
        }}
      />
      <span className="absolute inset-0 opacity-[0.08] mix-blend-overlay" style={{ backgroundImage: GRAIN }} />

      {/* A burnished gilt edge round the leaf, then the card's fine gold rule inside it. */}
      <span className="absolute inset-[6px] border-[1.5px] shadow-[inset_0_0_0_3px_rgba(5,9,22,0.35),inset_0_4px_10px_rgba(0,0,0,0.45)]" style={{ borderImage: `${GILT} 1` }} />
      <span className="absolute inset-[13px] border border-[#C9A24B]/45" />

      <DoorWreath side={side} live={!!glow} leaving={leaving} />

      {/* The gilded strip that covers the meeting edge (on the left leaf, which closes last). */}
      {left ? (
        <span
          className="absolute inset-y-[6px] right-0 w-[6px]"
          style={{ background: "linear-gradient(90deg, #6E5520, #F3DFA8 35%, #C9A24B 55%, #6E5520)", boxShadow: "2px 0 6px rgba(0,0,0,0.55), -1px 0 0 rgba(0,0,0,0.4)" }}
        />
      ) : (
        <span className="absolute inset-y-0 left-0 w-px" style={{ background: "rgba(0,0,0,0.6)" }} />
      )}
    </span>
  );
}
