/* eslint-disable @next/next/no-img-element -- static design art */
import { cn } from "@/lib/cn";
import { eventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import { getTemplate, type Invitation } from "@/lib/mock-data";
import { PearlSeal, PearlStrand } from "./art";
import { ART, OV, fitWords } from "./palette";

const last = (s: string) => s.split(" ").at(-1) || s;
const initial = (s: string) => last(s).charAt(0).toUpperCase();

/**
 * The Silk Tide cover, held still, for previews (the pay screen, the editor's
 * phone): the shore through white silk, the names in the sky, the pearl seal on
 * its ribbon and hibiscus in the foreground. Always bilingual, as previews are.
 */
export function OceanCoverCard({ invitation: inv, className }: { invitation: Invitation; className?: string }) {
  const type = eventType(getTemplate(inv.templateId)?.eventType ?? "wedding");
  return (
    <div className={cn("relative flex h-full flex-col items-center overflow-hidden text-center [container-type:inline-size]", className)} style={{ background: OV.mist, color: OV.deep }}>
      <img src={ART.ocean[720]} alt="" className="absolute inset-0 size-full object-cover" />
      <span className="absolute inset-x-0 top-0 h-[55%] bg-linear-to-b from-[#FCFBF7]/75 via-[#FCFBF7]/35 to-transparent" />
      <span className="absolute inset-x-0 bottom-0 h-[30%] bg-linear-to-t from-[#F7F2E9]/75 to-transparent" />
      <img src={ART.silk} alt="" className="absolute top-0 left-0 h-full w-auto max-w-none -translate-x-[40%]" />
      <img src={ART.silk} alt="" className="absolute top-0 right-0 h-full w-auto max-w-none translate-x-[40%] -scale-x-100" />
      <PearlStrand id="ov-cover-card-strand" sag={8} className="absolute inset-x-[6%] -top-[2%] w-[88%] opacity-90" />

      <div className="relative mt-[14%] flex w-full flex-col items-center px-6">
        <span lang="km" className="font-moul text-[13px] leading-[1.9]" style={{ color: OV.lagoon }}>{type.headingKm}</span>
        <span lang="en" className="text-[10px] tracking-[0.32em] uppercase" style={{ color: OV.lagoon }}>{type.headingEn}</span>
        <span lang="km" className="mt-3 font-moul text-[20px] leading-[1.8] break-words">{last(inv.groomKm) || "—"} &amp; {last(inv.brideKm) || "—"}</span>
        <span lang="en" className="font-serif leading-[1.15] wrap-anywhere" style={{ fontSize: fitWords("30px", `${last(inv.groomEn)} ${last(inv.brideEn)}`, "100cqw - 48px", 18) }}>{last(inv.groomEn) || "—"} <span className="italic" style={{ color: OV.champagneInk }}>&amp;</span> {last(inv.brideEn) || "—"}</span>
        {inv.eventDate && (
          <>
            <span lang="km" className="mt-2 text-[13px] leading-[1.8]">{formatKhmerDate(inv.eventDate)}</span>
            <span lang="en" className="text-[11px] tracking-[0.26em] uppercase">{formatEnglishDate(inv.eventDate)}</span>
          </>
        )}
      </div>

      <div className="absolute inset-x-0 top-[63%] h-0">
        <span className="absolute inset-x-0 top-0 block h-[6px] -translate-y-1/2" style={{ background: "linear-gradient(180deg, #fff, #efebe3 55%, #cfd5d1)", boxShadow: "0 2px 6px rgba(18,63,75,0.18)" }} />
        <PearlSeal initials={`${initial(inv.groomEn || "D")}&${initial(inv.brideEn || "S")}`} size={88} className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2" />
      </div>
      {(["left", "right"] as const).map((side) => (
        <img
          key={side}
          src={ART.hibiscusSmall}
          alt=""
          className="absolute bottom-[-6%] w-[52%] drop-shadow-[0_10px_14px_rgba(18,63,75,0.25)]"
          style={{ [side]: "-18%", transform: side === "left" ? "rotate(-18deg)" : "rotate(162deg) scaleY(-1)" }}
        />
      ))}
    </div>
  );
}
