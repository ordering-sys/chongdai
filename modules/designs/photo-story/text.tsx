import type { CSSProperties } from "react";
import { toKhmerNumerals } from "@/lib/khmer";
import type { Invitation } from "@/lib/mock-data";
import { shortName } from "@/modules/guest/components/sections";
import { fitWord } from "./palette";

/** A chapter's number and title, each language in its own numerals. */
export function ChapterLabel({ n, km, en, id }: { n: number; km: string; en: string; id?: string }) {
  const number = String(n).padStart(2, "0");
  return (
    <h2 id={id} className="jg-chapter">
      <span lang="km"><b>{toKhmerNumerals(number)}</b><i aria-hidden />{km}</span>
      <span lang="en" className="font-serif"><b>{number}</b><i aria-hidden />{en}</span>
    </h2>
  );
}

/** A smaller heading inside a chapter. */
export function Label({ km, en, id }: { km: string; en: string; id?: string }) {
  return (
    <h3 id={id} className="jg-label">
      <span lang="km" className="font-moul">{km}</span>
      <span lang="en" className="font-serif italic">{en}</span>
    </h3>
  );
}

/** The longer of two names as one unbroken word, while it is short enough to stand on one line. */
const longer = (names: string[]) => { const all = names.map((n) => n.trim()).sort((a, b) => b.length - a.length)[0] ?? ""; return all.length < 17 ? all.replace(/\s+/g, "_") : all; };

/** The couple as written in each language; a side the host left empty borrows the other. */
export const coupleNames = (inv: Invitation) => ({
  km: [inv.groomKm || inv.groomEn, inv.brideKm || inv.brideEn],
  en: [shortName(inv.groomEn) || inv.groomKm, shortName(inv.brideEn) || inv.brideKm],
});

/** Their names on one line, or `stack`ed as on a formal card: one, a gold ampersand between two rules, the other. `room`: the width they may take. */
export function Names({ invitation, as: Tag = "span", stack, room = "min(100cqw, 480px) - 56px", km = 30, en = 46, className }: { invitation: Invitation; as?: "h1" | "span"; stack?: boolean; room?: string; km?: number; en?: number; className?: string }) {
  const n = coupleNames(invitation), style = (size: string): CSSProperties => ({ fontSize: size });
  const pair = ([a, b]: string[]) => stack
    ? <><span className="jg-name">{a}</span><em className="jg-amp"> &amp; </em><span className="jg-name">{b}</span></>
    : <><span className="inline-block">{a}</span> <span className="inline-block"><em>&amp;</em> {b}</span></>;
  return (
    <Tag className={className ? `jg-names ${className}` : "jg-names"} data-stack={stack || undefined}>
      <span lang="km" className="font-moul [&_*]:font-moul" style={style(fitWord(`${km}px`, stack ? longer(n.km) : n.km.join(" "), room, 17, stack ? 0.6 : 0.62))}>{pair(n.km)}</span>
      <span lang="en" className="font-serif italic" style={style(fitWord(`${en}px`, stack ? longer(n.en) : n.en.join(" "), room, 22, 0.56))}>{pair(n.en)}</span>
    </Tag>
  );
}
