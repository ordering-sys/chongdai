/* eslint-disable @next/next/no-img-element -- small static artwork; next/image adds nothing here */
import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import "./scene.css";

/** Angkor Dusk's colours. Its pictures, and where each came from: ./README.md. */
export const DUSK = {
  plum: "#3B2A4A",
  night: "#1E1430",
  gold: "#D9B866",
  goldLight: "#F0D89A",
  ivory: "#F6EEDD",
  muted: "#C9B8CF",
} as const;

type Picture = "lotus-1-bud" | "lotus-2-half" | "lotus-3-full" | "lotus-leaf" | "clasp" | "clasp-bar";
export const art = (name: Picture) => `/templates/angkor-dusk/${name}.webp`;

/** One of the design's pictures, for decoration only. */
export function Art({ name, w, h, className, eager }: { name: Picture; w: number; h: number; className?: string; eager?: boolean }) {
  return <img src={art(name)} width={w} height={h} alt="" aria-hidden draggable={false} loading={eager ? "eager" : "lazy"} decoding="async" className={cn("pointer-events-none block max-w-none select-none", className)} />;
}

/** The open pink lotus by itself. */
export const AdLotus = ({ className }: { className?: string }) => <Art name="lotus-3-full" w={640} h={475} className={cn("h-auto", className)} />;

/**
 * Angkor Wat at dusk, one screen of it: the same crop on the doors, behind the whole page and at
 * the end, so the horizon never moves between them. The shade over its sky keeps the words legible.
 */
export function Wat() {
  return <span aria-hidden className="ad-wat"><i /></span>;
}

/**
 * One lotus standing in the moat: three photographs of the same species, bud, half open and open,
 * on one stem (`./scene.css`). `rise` and `bloom` are its stretches of the cover's scroll, in
 * percent. Without them, or without scroll-driven animation, it is simply open, or a bud if `closed`.
 */
export function Lily({ className, rise, bloom, closed, eager }: { className?: string; closed?: boolean; rise?: readonly [number, number]; bloom?: readonly [number, number]; eager?: boolean }) {
  const span = (r?: readonly [number, number]) => r && `contain ${r[0]}% contain ${r[1]}%`;
  return (
    <span aria-hidden className={cn("ad-lily", className)} data-film={bloom ? "" : undefined} data-closed={closed || undefined} style={{ "--rise": span(rise), "--bloom": span(bloom) } as CSSProperties}>
      <span className="ad-lily-ring" />
      <span className="ad-lily-plant">
        <Art name="lotus-1-bud" w={300} h={595} eager={eager} className="ad-lily-stem" />
        {(bloom || closed) && <Art name="lotus-1-bud" w={300} h={595} eager={eager} className="ad-lily-bud" />}
        {bloom && <Art name="lotus-2-half" w={520} h={443} eager={eager} className="ad-lily-half" />}
        {!closed && <Art name="lotus-3-full" w={640} h={475} eager={eager} className="ad-lily-full" />}
      </span>
      <Art name="lotus-leaf" w={560} h={360} eager={eager} className="ad-lily-leaf" />
    </span>
  );
}

/** Carved sandstone round whatever it stands in: nine parts of one doorway, so it fits any shape (`--s` is its breadth). `light` passes along the stone only, never over the picture. */
export function Stone({ light = true }: { light?: boolean }) {
  return (
    <>
      <span aria-hidden className="ad-stone" />
      {light && <span aria-hidden className="ad-stone-light"><i /></span>}
    </>
  );
}
