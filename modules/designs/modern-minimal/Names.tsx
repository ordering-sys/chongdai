import type { Invitation } from "@/lib/mock-data";
import { shortName } from "@/modules/guest/components/sections";
import { fitWord } from "./palette";

/** The couple, left-aligned: their Khmer names whole in the titles' own Khmer letters, or their English given names in the serif. A side the host left empty borrows the other. */
export function Names({ invitation: inv, as: Tag = "span" }: { invitation: Invitation; as?: "h1" | "span" }) {
  const km = [inv.groomKm || inv.groomEn, inv.brideKm || inv.brideEn];
  const en = [shortName(inv.groomEn) || inv.groomKm, shortName(inv.brideEn) || inv.brideKm];
  return (
    <Tag className="jm-names">
      <span lang="km" className="jm-names-km font-moul [&_*]:font-moul" style={{ fontSize: fitWord("var(--name-km)", km.join(" "), "min(100cqw, 480px) - 72px", 19, 0.62) }}>
        <span className="block">{km[0]}</span>
        <span className="block"><span className="text-[var(--jm-accent)]">&amp;</span> {km[1]}</span>
      </span>
      <span lang="en" className="jm-names-en" style={{ fontSize: fitWord("var(--name-size)", en.join(" "), "min(100cqw, 480px) - 72px", 26, 0.56) }}>
        <span className="block">{en[0]}</span>
        <span className="block text-[var(--jm-accent)] italic">&amp; {en[1]}</span>
      </span>
    </Tag>
  );
}
