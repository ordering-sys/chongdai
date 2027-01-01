/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import type { CSSProperties, ReactNode } from "react";
import { Butterfly } from "./Butterfly";
import { ART, FLY, type Kind } from "./palette";

/** `at`: degrees clockwise from the top. `out`: how far from the middle, in half-widths of the portrait. `from`: where it flies in from, in the same measure. */
type Spot = { at: number; out: number; size: number; turn: number; open?: number; kind: Kind | "folded"; from: [number, number]; wait: number };

/** The wreath: two arrivals (the lead and its companion) come last. Near four o'clock there is a gap for the tendril. */
const SPOTS: Spot[] = [
  { at: 236, out: 1.15, size: 0.62, turn: -52, open: 24, kind: "a", from: [-2.6, 1.4], wait: 0 },
  { at: 74, out: 1.17, size: 0.5, turn: 62, open: 42, kind: "b", from: [2.4, -0.6], wait: 0.16 },
  { at: 170, out: 1.14, size: 0.56, turn: 158, open: 30, kind: "a", from: [0.8, 3], wait: 0.3 },
  { at: 276, out: 1.18, size: 0.44, turn: -84, open: 50, kind: "b", from: [-2.8, -0.8], wait: 0.46 },
  { at: 203, out: 1.19, size: 0.46, turn: 0, kind: "folded", from: [0, 0], wait: 0.6 },
  { at: 356, out: 1.16, size: 0.46, turn: 6, open: 36, kind: "b", from: [0.6, -3.2], wait: 0.68 },
  { at: 142, out: 1.17, size: 0.42, turn: 132, open: 46, kind: "a", from: [2.6, 2], wait: 0.76 },
  { at: 322, out: 1.15, size: 0.72, turn: -26, open: 12, kind: "a", from: [-1.5, -3], wait: 0.86 },
  { at: 30, out: 1.17, size: 0.58, turn: 24, open: 18, kind: "b", from: [1.9, -2.8], wait: 1 },
];

/** A tendril as sweet peas climb with: it leaves the wreath at four o'clock and winds up. */
const Curl = () => (
  <svg aria-hidden viewBox="0 0 120 120" fill="none" className="bw-curl">
    <path d="M6 10C34 22 52 42 60 66c7 22 24 34 38 24 13-10 5-29-9-27-12 2-13 18-3 20 7 1 9-7 4-10" stroke="#5f8f52" strokeWidth="3" strokeLinecap="round" />
    <path d="M6 9C34 21 52 41 60 65" stroke="#a9cc8c" strokeWidth="1" strokeLinecap="round" />
  </svg>
);

/**
 * "An Open Ring": the portrait as a round print with nine butterflies settled about it, sweet peas behind.
 * Their places are measured in the portrait's own half-width (`--u`), so the wings stay off the picture at any
 * size. On the page they fly in one by one (Hero.tsx); the one with closed wings is there already; `still` leaves that out.
 */
export function Ring({ children, still }: { children: ReactNode; still?: boolean }) {
  return (
    <div className="bw-ring">
      <img src={ART.spray} width={560} height={643} alt="" loading={still ? "lazy" : undefined} className="bw-ring-flower" data-side="left" />
      <img src={ART.cream} width={420} height={538} alt="" loading={still ? "lazy" : undefined} className="bw-ring-flower" data-side="right" />
      <Curl />
      <div className="bw-portrait">{children}</div>
      {SPOTS.map((s, i) => {
        const a = (s.at * Math.PI) / 180;
        return (
          <span key={s.at} aria-hidden className="bw-spot" data-kind={s.kind} data-first={i === SPOTS.length - 1 || undefined} style={{ "--x": (Math.sin(a) * s.out).toFixed(3), "--y": (-Math.cos(a) * s.out).toFixed(3), "--z": s.size, "--r": `${s.turn}deg`, "--fx": s.from[0], "--fy": s.from[1], "--w": s.wait, "--head": s.turn } as CSSProperties}>
            <span className="bw-lift"><span className="bw-come"><span className="bw-turn">
              {s.kind === "folded" ? <img src={FLY.folded} width={260} height={136} alt="" className="bw-folded" /> : <Butterfly kind={s.kind} open={s.open} mood={still ? undefined : "rest"} eager={!still} />}
            </span></span></span>
          </span>
        );
      })}
    </div>
  );
}
