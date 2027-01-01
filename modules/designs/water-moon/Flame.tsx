/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import type { CSSProperties } from "react";
import { ART } from "./palette";

/** A flame that stands on its wick: only its tip leans, and its light breathes. `beat` sets it apart from its neighbours. */
export const Flame = ({ beat = 0 }: { beat?: number }) => <span className="wm-flame" style={{ "--beat": `${-beat}s` } as CSSProperties}><img src={ART.flame} width={96} height={220} alt="" /></span>;

/** One lantern of folded leaves with its flame, and that flame's light broken up on the water under it. */
export function Lantern({ beat = 0, lazy }: { beat?: number; lazy?: boolean }) {
  return (
    <span className="wm-lantern">
      <i className="wm-glint" style={{ "--beat": `${-beat}s` } as CSSProperties} />
      <i className="wm-contact" />
      <img src={ART.lantern} width={760} height={547} alt="" loading={lazy ? "lazy" : undefined} />
      <Flame beat={beat} />
    </span>
  );
}
