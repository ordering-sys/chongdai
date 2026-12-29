import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { Invitation } from "@/lib/mock-data";
import { shortName } from "@/modules/guest/components/sections";
import { fitWord } from "./palette";

/** A turned wooden rod in three pieces: its ends keep their shape and only the bare wood between them repeats. `rail`: the lighter one at the foot of a blind, tied at both ends. */
export const Rod = ({ rail, className }: { rail?: boolean; className?: string }) => <span aria-hidden className={cn("rd-rod", rail && "rd-rail", className)}><i /><i /><i /></span>;

/** The head of the letter: a roller, a short bamboo valance and a woven palm band. `children`: the light on it. `hung`: without the roller, which the letter itself hangs from. */
export const Header = ({ children, hung }: { children?: ReactNode; hung?: boolean }) => (
  <span aria-hidden className="rd-head">
    {!hung && <Rod />}
    <span className="rd-valance" />
    <span className="rd-band">{children}</span>
  </span>
);

/** Between two parts of the letter: a narrow woven rule tied in the middle, or (`wood`) a thin wooden rod. */
export const Rule = ({ wood }: { wood?: boolean }) => <span aria-hidden className="rd-rule">{wood ? <Rod rail /> : <><b /><i /></>}</span>;

/** A part's heading: Khmer in the titles' own letters, English in the serif. Its words slide, but the heading the tabs scroll to stays put. */
export function Label({ id, km, en }: { id: string; km: string; en: string }) {
  return (
    <h2 id={id} className="rd-label">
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
    <Tag className="rd-names">
      <span lang="km" className="font-moul [&_*]:font-moul" style={{ fontSize: fitWord(km, k.join(" "), room, 18, 0.62) }}>
        <span>{k[0]}</span><i>&amp;</i><span>{k[1]}</span>
      </span>
      <span lang="en" className="font-serif" style={{ fontSize: fitWord(en, e.join(" "), room, 24, 0.56) }}>
        <span>{e[0]}</span><i>&amp;</i><span>{e[1]}</span>
      </span>
    </Tag>
  );
}
