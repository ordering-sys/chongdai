import { JasmineDivider, KbachCorners } from "@/components/invitation/Kbach";
import { Lotus } from "@/components/invitation/Lotus";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import { sampleInvitation as inv } from "@/lib/mock-data";

const shortNamesEn = `${inv.groomEn.split(" ").at(-1)} & ${inv.brideEn.split(" ").at(-1)}`;

/** Phone frame showing the sample invitation in the Royal Maroon style. */
export function PhoneMock({ size = "md", children }: { size?: "md" | "lg"; children?: React.ReactNode }) {
  if (size === "lg") return <PhoneMockLarge>{children}</PhoneMockLarge>;
  return (
    <div className="h-[400px] w-[220px] shrink-0 rounded-[34px] bg-charcoal p-[9px] shadow-[0_18px_40px_rgba(122,31,43,0.25)]">
      <div className="relative flex h-full flex-col items-center justify-center overflow-hidden rounded-[26px] bg-maroon p-5 text-center text-ivory">
        <div aria-hidden className="absolute inset-3 rounded-2xl border border-gold" />
        <Lotus size={28} color="var(--color-gold)" strokeWidth={1.3} />
        <div lang="km" className="mt-2 font-moul text-xs leading-[1.9] text-gold">សិរីមង្គលអាពាហ៍ពិពាហ៍</div>
        <div lang="km" className="mt-2.5 text-[15px] font-semibold">
          {inv.groomKm} &amp; {inv.brideKm}
        </div>
        <div lang="en" className="font-serif text-lg leading-snug italic">{shortNamesEn}</div>
        <div aria-hidden className="my-3 h-px w-[60px] bg-gold" />
        <div lang="km" className="text-[11px] leading-[1.9]">{formatKhmerDate(inv.eventDate)}</div>
        <div lang="en" className="text-[10px] opacity-85">{formatEnglishDate(inv.eventDate)}</div>
        {children ?? (
          <div className="mt-3.5 rounded-full bg-gold px-3.5 py-1.5 text-[11px] font-bold text-charcoal">RSVP</div>
        )}
      </div>
    </div>
  );
}

/**
 * Desktop hero version: the taller screen is filled top to bottom (heading, names
 * and date, venue and RSVP) and framed with light kbach corners.
 */
function PhoneMockLarge({ children }: { children?: React.ReactNode }) {
  return (
    <div className="h-[520px] w-[260px] shrink-0 rounded-[40px] bg-charcoal p-2.5 shadow-[0_18px_40px_rgba(122,31,43,0.25)]">
      <div className="relative flex h-full flex-col items-center justify-between overflow-hidden rounded-[31px] bg-maroon px-6 pt-9 pb-8 text-center text-ivory">
        <div aria-hidden className="absolute inset-3.5 rounded-[20px] border border-gold/70">
          <KbachCorners />
        </div>

        <div className="relative flex flex-col items-center">
          <Lotus size={36} color="var(--color-gold)" strokeWidth={1.3} />
          <div lang="km" className="mt-2 font-moul text-sm leading-[1.9] text-gold">សិរីមង្គលអាពាហ៍ពិពាហ៍</div>
        </div>

        <div className="relative flex flex-col items-center">
          <div lang="km" className="text-[17px] leading-[1.7] font-semibold">
            {inv.groomKm} &amp; {inv.brideKm}
          </div>
          <div lang="en" className="font-serif text-2xl leading-snug italic">{shortNamesEn}</div>
          <JasmineDivider className="my-3 w-[110px]" />
          <div lang="km" className="text-[13px] leading-[1.9]">{formatKhmerDate(inv.eventDate)}</div>
          <div lang="en" className="text-[11px] opacity-85">{formatEnglishDate(inv.eventDate)}</div>
        </div>

        <div className="relative flex flex-col items-center">
          <div lang="km" className="text-xs leading-[1.7] text-gold">{inv.venueNameKm}</div>
          <div lang="en" className="text-[10px] opacity-75">{inv.venueNameEn}</div>
          {children ?? (
            <div className="mt-3 rounded-full bg-gold px-[18px] py-2 text-[13px] font-bold text-charcoal">RSVP</div>
          )}
        </div>
      </div>
    </div>
  );
}
