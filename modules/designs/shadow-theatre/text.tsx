import type { CSSProperties } from "react";
import type { Invitation } from "@/lib/mock-data";
import { shortName } from "@/modules/guest/components/sections";
import { fitWord } from "./palette";

/** A section's heading. */
export function Label({ km, en, id }: { km: string; en: string; id?: string }) {
  return (
    <h2 id={id} className="st-label">
      <span lang="km" className="font-moul">{km}</span>
      <span lang="en" className="font-serif">{en}</span>
    </h2>
  );
}

/** The longer of two names as one unbroken word, while it is short enough to stand on one line. */
const longer = (names: string[]) => { const all = names.map((n) => n.trim()).sort((a, b) => b.length - a.length)[0] ?? ""; return all.length < 17 ? all.replace(/\s+/g, "_") : all; };

/** The couple as written in each language; a side the host left empty borrows the other. */
export const coupleNames = (inv: Invitation) => ({
  km: [inv.groomKm || inv.groomEn, inv.brideKm || inv.brideEn],
  en: [shortName(inv.groomEn) || inv.groomKm, shortName(inv.brideEn) || inv.brideKm],
});

/** Names so long that they need smaller letters and more room than the usual ones. */
export const longNames = (inv: Invitation) => Math.max(...Object.values(coupleNames(inv)).map((n) => n.join(" ").length)) > 36;

/** Their names: side by side where there is room, else one under the other. `room`: the width one name may take. */
export function Names({ invitation, as: Tag = "span", room = "100cqw - 48px", km = 26, en = 44, className }: { invitation: Invitation; as?: "h1" | "span"; room?: string; km?: number; en?: number; className?: string }) {
  const n = coupleNames(invitation), style = (size: string): CSSProperties => ({ fontSize: size });
  const pair = ([a, b]: string[]) => <><span className="st-name">{a}</span> <span className="st-name"><em>&amp;</em> {b}</span></>;
  return (
    <Tag className={className ? `st-names ${className}` : "st-names"}>
      <span lang="km" className="font-moul [&_*]:font-moul" style={style(fitWord(`${km}px`, longer(n.km), room, 16, 0.66))}>{pair(n.km)}</span>
      <span lang="en" className="font-serif" style={style(fitWord(`${en}px`, longer(n.en), room, 20, 0.6))}>{pair(n.en)}</span>
    </Tag>
  );
}
