/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { Invitation } from "@/lib/mock-data";
import { shortName } from "@/modules/guest/components/sections";
import { ART, fitWord } from "./palette";

/** A turned wooden roller. Its ends keep their shape; only the bare shaft between them repeats. */
export const Roller = ({ className }: { className?: string }) => <span aria-hidden className={cn("ci-roller", className)}><i /><i /><i /></span>;

/** The binding at the head of the letter: the thread goes in and out of two holes and holds a spray of freesias. */
export function Binding({ small, children }: { small?: boolean; children?: ReactNode }) {
  return (
    <span aria-hidden className="ci-binding">
      <i className="ci-hole" /><i className="ci-hole" />
      <img src={small ? ART.spraySmall : ART.spray} width={820} height={1053} alt="" className="ci-spray" />
      <img src={ART.stitch} width={560} height={122} alt="" className="ci-stitch" />
      {children}
    </span>
  );
}

/** Between two parts of the letter: a pair of pen-drawn palm leaflets on a fine rule. */
export const LeafRule = () => (
  <svg aria-hidden viewBox="0 0 200 22" className="ci-rule" fill="none" stroke="currentColor" strokeWidth={1}>
    <path d="M4 11h70M126 11h70" opacity={0.45} />
    <path fill="currentColor" stroke="none" d="M97 11C90 4.500 82 4 74 11c8 7 16 6.500 23 0zM103 11c7-6.500 15-7 23 0-8 7-16 6.500-23 0z" opacity={0.9} /><path d="M77 11h17M106 11h17" stroke="#fbf6ec" strokeWidth={0.8} />
    <circle cx="100" cy="11" r="1.500" fill="currentColor" stroke="none" />
  </svg>
);

/** One short leaf stroke of a wide pen, beside the day. */
export const LeafStroke = ({ flip }: { flip?: boolean }) => (
  <svg aria-hidden viewBox="0 0 64 26" className="ci-stroke" style={flip ? { transform: "scaleX(-1)" } : undefined}>
    <path fill="currentColor" d="M2 17C16 3 38-1 62 9 46 11 33 25 14 21 9 20 5 19 2 17z" /><path d="M7 17.500C22 11 38 8 56 9.300" fill="none" stroke="#fbf6ec" strokeWidth={0.9} opacity={0.8} />
  </svg>
);

/** A part's heading: Khmer in the titles' own letters, English in the serif. Its words slide, but the heading the tabs scroll to stays put. */
export function Label({ id, km, en }: { id: string; km: string; en: string }) {
  return (
    <h2 id={id} className="ci-label">
      <span data-rise className="block">
        <span lang="km" className="font-moul">{km}</span>
        <span lang="en" className="font-serif italic">{en}</span>
      </span>
    </h2>
  );
}

/** The couple, one above the other. A side the host left empty borrows the other language. `room`: the width they may take. */
export function Names({ invitation: inv, as: Tag = "span", km = "var(--name-km)", en = "var(--name-en)", room = "min(100cqw, 640px) - 72px" }: { invitation: Invitation; as?: "h1" | "p" | "span"; km?: string; en?: string; room?: string }) {
  const k = [inv.groomKm || inv.groomEn, inv.brideKm || inv.brideEn];
  const e = [shortName(inv.groomEn) || inv.groomKm, shortName(inv.brideEn) || inv.brideKm];
  if (!k[0] && !k[1]) return null;
  return (
    <Tag className="ci-names">
      <span lang="km" className="font-moul [&_*]:font-moul" style={{ fontSize: fitWord(km, k.join(" "), room, 18, 0.62) }}>
        <span>{k[0]}</span><i>&amp;</i><span>{k[1]}</span>
      </span>
      <span lang="en" className="font-serif" style={{ fontSize: fitWord(en, e.join(" "), room, 24, 0.56) }}>
        <span>{e[0]}</span><i>&amp;</i><span>{e[1]}</span>
      </span>
    </Tag>
  );
}
