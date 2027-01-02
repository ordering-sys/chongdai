import type { CSSProperties } from "react";
import { oneName } from "@/lib/event-names";
import type { Invitation } from "@/lib/mock-data";
import { fitWord } from "./palette";

/** A section's heading. */
export function Label({ km, en, id }: { km: string; en: string; id?: string }) {
  return (
    <h2 id={id} className="bs-label">
      <span lang="km" className="font-moul">
        {km}
      </span>
      <span lang="en" className="font-serif">
        {en}
      </span>
    </h2>
  );
}

/** The celebrant as written in each language; a language left empty borrows the other (lib/event-names.ts). */
export const celebrant = (inv: Invitation) => oneName(inv) ?? { km: "", en: "" };

/** A name so long that it needs smaller letters and more room than the usual ones. */
export const longName = (inv: Invitation) => {
  const n = celebrant(inv);
  return Math.max(n.km.length, n.en.length) > 22;
};

/** Their name. `room`: the width it may take; `km` and `en` its sizes for a short name. */
export function Name({
  invitation,
  as: Tag = "span",
  room = "100cqw - 48px",
  km = 34,
  en = 46,
}: {
  invitation: Invitation;
  as?: "h1" | "span";
  room?: string;
  km?: number;
  en?: number;
}) {
  const n = celebrant(invitation),
    long = longName(invitation),
    style = (size: string): CSSProperties => ({ fontSize: size });
  if (!n.km) return null;
  return (
    <Tag className="bs-name">
      <span lang="km" className="font-moul" style={style(fitWord(`${long ? km * 0.72 : km}px`, n.km, room, 17, 0.66))}>
        {n.km}
      </span>
      <span lang="en" className="font-serif" style={style(fitWord(`${long ? en * 0.76 : en}px`, n.en, room, 21, 0.56))}>
        {n.en}
      </span>
    </Tag>
  );
}
