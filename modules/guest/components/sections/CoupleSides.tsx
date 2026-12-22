import { cn } from "@/lib/cn";
import type { Invitation } from "@/lib/mock-data";

type Side = "groom" | "bride";

/** Who their parents are ("Son of" / "Daughter of"); nothing when no parent is filled in. */
export function ParentsBlock({ invitation: inv, side }: { invitation: Invitation; side: Side }) {
  const p = inv.parents[side];
  if (!(p.fatherKm || p.motherKm || p.fatherEn || p.motherEn)) return null;
  const isGroom = side === "groom";
  return (
    <div className="mt-2.5 rounded-xl bg-ivory px-2 py-2 text-xs text-muted">
      <span lang="km">{isGroom ? "កូនប្រុសរបស់" : "កូនស្រីរបស់"}</span><span className="lang-sep"> · </span><span lang="en">{isGroom ? "Son of" : "Daughter of"}</span>
      {p.fatherKm && <div lang="km" className="text-ink-soft">{p.fatherKm}</div>}
      {p.motherKm && <div lang="km" className="text-ink-soft">{p.motherKm}</div>}
      {(p.fatherEn || p.motherEn) && <div lang="en" className="mt-0.5">{[p.fatherEn, p.motherEn].filter(Boolean).join(" & ")}</div>}
    </div>
  );
}

/** One partner: role label, Khmer and English name, then their parents. */
export function PartnerBlock({ invitation: inv, side, nameColor }: { invitation: Invitation; side: Side; nameColor?: string }) {
  const isGroom = side === "groom";
  return (
    <div className="min-w-0">
      <div className="text-[11px] tracking-wide text-muted">
        <span lang="km">{isGroom ? "កូនកំលោះ" : "កូនក្រមុំ"}</span><span className="lang-sep"> · </span><span lang="en">{isGroom ? "Groom" : "Bride"}</span>
      </div>
      <div lang="km" className={cn("mt-0.5 font-moul text-[17px] leading-[1.9]", !nameColor && "text-maroon")} style={nameColor ? { color: nameColor } : undefined}>{isGroom ? inv.groomKm : inv.brideKm}</div>
      <div lang="en" className="font-serif text-base italic">{isGroom ? inv.groomEn : inv.brideEn}</div>
      <ParentsBlock invitation={inv} side={side} />
    </div>
  );
}

/** Groom | & | Bride, side by side, with a fading line under the ampersand. `nameColor`: a design’s own ink for the Khmer names (maroon if unset). */
export function CoupleSides({ invitation: inv, accent, nameColor }: { invitation: Invitation; accent: string; nameColor?: string }) {
  return (
    <div className="mt-6 grid grid-cols-[1fr_auto_1fr] items-start gap-2">
      <PartnerBlock invitation={inv} side="groom" nameColor={nameColor} />
      <div aria-hidden className="flex flex-col items-center gap-1.5 self-stretch pt-6">
        <span className="font-serif text-2xl italic" style={{ color: accent }}>&amp;</span>
        <span className="w-px grow" style={{ background: `linear-gradient(to bottom, ${accent}, transparent)` }} />
      </div>
      <PartnerBlock invitation={inv} side="bride" nameColor={nameColor} />
    </div>
  );
}
