import { Fragment, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { ART, fitWord, upright, type Names } from "./palette";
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
      <span lang="en" className={cn("block", name && "font-serif", leading(name ? "leading-[1.35]" : "leading-[1.6]", enClass))}>{en || km}</span>
    </>
  );
}

/**
 * The couple's names, each on its own line only when the two do not fit on one. A name is
 * never broken while there is any size at which it fits `room`.
 */
export function Couple({ names: n, size, sizeEn, room, floor = 19 }: { names: Names; size: string; sizeEn: string; room: string; floor?: number }) {
  // The app gives every Khmer element the plain face, inner ones too: these say theirs again.
  const one = "inline-block max-w-full wrap-anywhere", km = cn(one, "font-moul");
  return (
    <>
      <span lang="km" className="block font-moul leading-[1.9]" style={{ fontSize: fitWord(size, `${n.groomKm} ${n.brideKm}`, room, Math.min(floor, 17), 0.82) }}>
        <span className={km}>{n.groomKm}</span> <span className={km}><span className="text-[0.68em] text-[#E8C872]">និង</span> {n.brideKm}</span>
      </span>
      <span lang="en" className="block font-serif leading-[1.18] italic" style={{ fontSize: fitWord(sizeEn, `${n.groomEn} ${n.brideEn}`, room, floor, 0.55) }}>
        <span className={cn(one, upright(n.groomEn))}>{n.groomEn}</span> <span className={one}><span className="text-[0.76em] text-[#E8C872] not-italic">&amp;</span> <span className={upright(n.brideEn)}>{n.brideEn}</span></span>
      </span>
    </>
  );
}

/** A section's title under one small sapphire: Khmer in Moul, English in the serif. */
export function Heading({ km, en, id, className }: { km: string; en: string; id?: string; className?: string }) {
  return (
    <Settle className={cn("text-center", className)}>
      <Setting className="mx-auto mb-3 size-[30px]" />
      <h2 id={id} className="sn-rise text-[#F8DFA5]">
        <span lang="km" className="block font-moul text-[22px] leading-[1.95] text-balance">{km}</span>
        <span lang="en" className="block font-serif text-[32px] leading-[1.25] text-balance italic">{en}</span>
      </h2>
    </Settle>
  );
}

/** One round sapphire in its gold setting, and the same stone with the moon on it (`.sn-lit`, turned up by the films). */
export function Setting({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("sn-setting block", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element -- small static design art */}
      <img src={ART.setting} width={120} height={120} alt="" />
      {/* eslint-disable-next-line @next/next/no-img-element -- small static design art */}
      <img src={ART.settingLit} width={120} height={120} alt="" className="sn-lit" />
    </span>
  );
}

/** A part's place in the order its block comes in (./rising.ts). */
export const step = (i: number) => ({ "--i": i }) as CSSProperties;
