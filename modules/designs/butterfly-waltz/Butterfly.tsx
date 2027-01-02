/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { FLY, type Kind } from "./palette";
import "./butterfly.css";

/**
 * A real butterfly (a Great Orange Tip), seen from above, its head up: one photographed wing, its mirror and the
 * body they turn about. Fore and hind wing are one piece, as they are coupled in this family's flight.
 * `mood`: `fly` beats and glides, `rest` opens and closes slowly, nothing keeps still at `open` (degrees the
 * wings are raised).
 */
export function Butterfly({ kind, mood, open, eager, className, style }: { kind: Kind; mood?: "fly" | "rest"; open?: number; eager?: boolean; className?: string; style?: CSSProperties }) {
  const loading = eager ? undefined : "lazy";
  return (
    <span aria-hidden className={cn("bw-fly", className)} data-mood={mood} style={open === undefined ? style : { ...style, "--open": `${open}deg` } as CSSProperties}>
      <span className="bw-fly-in">
        <span className="bw-wing"><img src={FLY.wing[kind]} width={300} height={304} alt="" loading={loading} /></span>
        <span className="bw-wing" data-side="right"><img src={FLY.wing[kind]} width={300} height={304} alt="" loading={loading} /></span>
        <img src={FLY.body[kind]} width={84} height={301} alt="" loading={loading} className="bw-body" />
      </span>
    </span>
  );
}
