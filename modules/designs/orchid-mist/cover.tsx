/* eslint-disable @next/next/no-img-element -- static design art */
import { cn } from "@/lib/cn";
import { eventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import { getTemplate, type Invitation } from "@/lib/mock-data";
import { GateLeafArt, Hairline } from "./art";
import { ART, OM, fitWords, lastName } from "./palette";
import "./theme.css";

/**
 * The Secret Garden's gate, held still, for previews (the pay screen, the
 * editor's phone): the closed gate in the morning mist with the names above it
 * and the wax seal on its silk. Always bilingual, as previews are.
 */
export function OrchidMistCoverCard({ invitation: inv, className }: { invitation: Invitation; className?: string }) {
  const type = eventType(getTemplate(inv.templateId)?.eventType ?? "wedding");
  const groomEn = lastName(inv.groomEn) || "—", brideEn = lastName(inv.brideEn) || "—";
  return (
    <div className={cn("relative flex h-full flex-col overflow-hidden text-center [container-type:inline-size]", className)} style={{ background: OM.mist, color: OM.ink }}>
      <img src={ART.conservatory[720]} alt="" aria-hidden className="absolute inset-0 size-full object-cover object-[50%_60%]" />
      <span aria-hidden className="om-mist top-[34%] left-[-20%] h-[50%] w-[140%] [animation:none]" />
      {(["left", "right"] as const).map((side) => (
        <span key={side} aria-hidden className={cn("absolute top-[68%] block h-0 w-1/2", side === "left" ? "left-0" : "right-0")}>
          <GateLeafArt side={side} />
        </span>
      ))}
      <img src={ART.cascadeMid} alt="" aria-hidden className="absolute top-[38%] left-[-17%] w-[58%] drop-shadow-[0_8px_10px_rgba(28,53,43,0.3)]" />
      <span aria-hidden className="absolute inset-x-0 top-0 h-[52%] bg-linear-to-b from-[#FCFCF8]/95 via-[#F8F7F2]/85 to-transparent" />
      <div className="relative px-6 pt-[9%]">
        <span lang="km" className="block font-moul text-[12px] leading-[1.9]" style={{ color: OM.botanical }}>{type.headingKm}</span>
        <span lang="en" className="block font-serif text-[13px] italic" style={{ color: OM.botanical }}>{type.headingEn}</span>
        <span lang="km" className="mt-1.5 block font-moul text-[20px] leading-[1.75] wrap-anywhere">
          {lastName(inv.groomKm) || "—"} <span className="font-khmer text-[0.7em]" style={{ color: OM.champagneInk }}>&amp;</span> {lastName(inv.brideKm) || "—"}
        </span>
        <span lang="en" className="block font-serif leading-[1.15] wrap-anywhere" style={{ fontSize: fitWords("30px", `${groomEn} ${brideEn}`, "100cqw - 48px", 17) }}>
          {groomEn} <span className="italic" style={{ color: OM.champagneInk }}>&amp;</span> {brideEn}
        </span>
        {inv.eventDate && (
          <>
            <Hairline className="mx-auto my-1.5 w-20" />
            <span lang="km" className="block text-[12px] leading-[1.8]">{formatKhmerDate(inv.eventDate)}</span>
            <span lang="en" className="block text-[12px]">{formatEnglishDate(inv.eventDate)}</span>
          </>
        )}
      </div>
      <div aria-hidden className="absolute inset-x-0 top-[68%] h-0">
        <img src={ART.sash} alt="" className="absolute left-0 w-[52%] -translate-y-1/2" />
        <img src={ART.sash} alt="" className="absolute right-0 w-[52%] -translate-y-1/2 -scale-x-100" />
        <img src={ART.seal} alt="" className="absolute left-1/2 w-20 -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_6px_8px_rgba(28,53,43,0.4)]" />
      </div>
    </div>
  );
}
