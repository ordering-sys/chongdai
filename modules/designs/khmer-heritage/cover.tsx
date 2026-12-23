/* eslint-disable @next/next/no-img-element -- static design art */
import { cn } from "@/lib/cn";
import { eventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import { getTemplate, type Invitation } from "@/lib/mock-data";
import { Crest, GateLeafArt, GoldRule, Medallion, SilkBand, TeakBoard } from "./art";
import { ART, KH, fitWords, initials, lastName } from "./palette";
import "./theme.css";

/**
 * The Royal Khmer Gates, held still, for previews (the pay screen, the editor's
 * phone): the carved teak leaves under the transom with the names and date,
 * golden shower hanging from the beam, and the gold seal on its emerald sash.
 * Always bilingual, as previews are.
 */
export function KhmerHeritageCoverCard({ invitation: inv, className }: { invitation: Invitation; className?: string }) {
  const type = eventType(getTemplate(inv.templateId)?.eventType ?? "wedding");
  const groomEn = lastName(inv.groomEn) || "—", brideEn = lastName(inv.brideEn) || "—";
  return (
    <div className={cn("relative flex h-full flex-col overflow-hidden text-center [container-type:inline-size]", className)} style={{ background: KH.rosewood, color: KH.parchment }}>
      {(["left", "right"] as const).map((side) => (
        <span key={side} className={cn("absolute inset-y-0 block w-1/2", side === "left" ? "left-0 border-r border-[#160903]" : "right-0 border-l border-[#160903]")}>
          <GateLeafArt side={side} />
        </span>
      ))}
      <span aria-hidden className="absolute inset-0" style={{ background: "radial-gradient(ellipse 90% 70% at 50% 60%, transparent 55%, rgba(10,4,2,0.55))" }} />
      <span aria-hidden className="kh-rays absolute inset-0 opacity-70" />

      <div className="relative">
        <span aria-hidden className="pointer-events-none absolute inset-x-0 top-full block">
          <img src={ART.spraySmall} alt="" className="absolute -top-3 left-[-16%] w-[52%] -scale-x-100 drop-shadow-[0_10px_14px_rgba(10,4,2,0.5)]" />
          <img src={ART.spraySmall} alt="" className="absolute -top-3 right-[-16%] w-[52%] drop-shadow-[0_10px_14px_rgba(10,4,2,0.5)]" />
        </span>
        <TeakBoard className="px-5 pt-5 pb-6">
          <span lang="km" className="block font-moul text-[12px] leading-[1.9]" style={{ color: KH.champagne }}>{type.headingKm}</span>
          <span lang="en" className="block text-[9.5px] tracking-[0.32em] uppercase" style={{ color: KH.softGold }}>{type.headingEn}</span>
          <GoldRule className="mx-auto mt-1.5 w-28" color={KH.champagne} />
          <span lang="km" className="mt-1.5 block font-moul text-[19px] leading-[1.75] wrap-break-word">
            {lastName(inv.groomKm) || "—"} <span className="font-khmer text-[0.72em]" style={{ color: KH.champagne }}>&amp;</span> {lastName(inv.brideKm) || "—"}
          </span>
          <span lang="en" className="block font-serif leading-[1.15] wrap-anywhere" style={{ fontSize: fitWords("28px", `${groomEn} ${brideEn}`, "100cqw - 40px", 17) }}>
            {groomEn} <span className="italic" style={{ color: KH.champagne }}>&amp;</span> {brideEn}
          </span>
          {inv.eventDate && (
            <span className="mt-1 block" style={{ color: KH.softGold }}>
              <span lang="km" className="block text-[12px] leading-[1.8]">{formatKhmerDate(inv.eventDate)}</span>
              <span lang="en" className="block text-[10px] tracking-[0.26em] uppercase">{formatEnglishDate(inv.eventDate)}</span>
            </span>
          )}
          <Crest className="absolute -bottom-4.5 left-1/2 w-5 -translate-x-1/2 drop-shadow-[0_3px_4px_rgba(10,4,2,0.55)]" />
        </TeakBoard>
      </div>

      <div aria-hidden className="absolute inset-x-0 top-[63.5%] h-0">
        <SilkBand className="absolute inset-x-0 top-0 h-4 -translate-y-1/2" />
        <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <Medallion size={84} monogram={initials(inv.groomEn || "D", inv.brideEn || "S")} />
        </span>
      </div>
    </div>
  );
}
