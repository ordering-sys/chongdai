import { Fragment, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { serif } from "./fonts";
import { fitWord, type Names } from "./palette";
import { Settle } from "./Settle";

/** The small pieces every section's words are set with. They render on the server. */

/** Khmer words broken only at their own spaces (names, a list of titles): browsers guess where Khmer words end, and guess wrong here. */
export function KmWords({ children, className }: { children: string; className?: string }) {
  return children.trim().split(/\s+/).map((word, i) => <Fragment key={i}>{i > 0 && " "}<span className={cn("inline-block max-w-full", className)}>{word}</span></Fragment>);
}

/** The line height for `look`, unless it brings its own. */
const leading = (usual: string, look = "") => (look.includes("leading-") ? look : cn(usual, look));

/** One line in both languages; the guest sees the one they read in. A side left empty borrows the other. `name`: English in the serif. */
export function Both({ km, en, kmClass, enClass, name = false }: { km: ReactNode; en: ReactNode; kmClass?: string; enClass?: string; name?: boolean }) {
  return (
    <>
      <span lang="km" className={cn("block", leading("leading-[1.85]", kmClass))}>{km || en}</span>
      <span lang="en" className={cn("block", name && serif.className, leading(name ? "leading-[1.3]" : "leading-[1.6]", enClass))}>{en || km}</span>
    </>
  );
}

/**
 * The couple's names, each on its own line only when the two do not fit on one. A name is
 * never broken while there is any size at which it fits `room`.
 */
export function Couple({ names: n, size, sizeEn, room, floor = 19 }: { names: Names; size: string; sizeEn: string; room: string; floor?: number }) {
  // The app gives every Khmer element the plain face, inner ones too: these say theirs again.
  const one = "inline-block max-w-full wrap-anywhere", km = cn(one, "font-moul"), en = cn(one, serif.className);
  return (
    <>
      <span lang="km" className="block font-moul leading-[1.95]" style={{ fontSize: fitWord(size, `${n.groomKm} ${n.brideKm}`, room, Math.min(floor, 17), 0.82) }}>
        <span className={km}>{n.groomKm}</span> <span className={km}>&amp; {n.brideKm}</span>
      </span>
      <span lang="en" className={cn(serif.className, "block leading-[1.14]")} style={{ fontSize: fitWord(sizeEn, `${n.groomEn} ${n.brideEn}`, room, floor, 0.56) }}>
        <span className={en}>{n.groomEn}</span> <span className={en}>&amp; {n.brideEn}</span>
      </span>
    </>
  );
}

/** A section's title: Khmer in Moul, English in the serif. */
export function Heading({ km, en, className, id }: { km: string; en: string; className?: string; id?: string }) {
  return (
    <Settle className={className}>
      <h2 id={id} className="gh-rise gh-head">
        <span lang="km" className="block font-moul text-[21px] leading-[1.95] text-balance">{km}</span>
        <span lang="en" className={cn(serif.className, "block text-[clamp(min(30px,12.5cqw),9cqw,40px)] leading-[1.15] text-balance")}>{en}</span>
      </h2>
    </Settle>
  );
}

/** A section's box: its own space, and an id for links. `ground` is its paper, at its hour (theme.css). */
export function Section({ id, children, className, ground, labelledBy }: { id?: string; children: ReactNode; className?: string; ground: string; labelledBy?: string }) {
  return <section id={id} aria-labelledby={labelledBy} className={cn("gh-paper px-6", ground, className)}>{children}</section>;
}

/** A part's place in the order its block comes in (./rising.ts). */
export const step = (i: number) => ({ "--i": i }) as CSSProperties;
