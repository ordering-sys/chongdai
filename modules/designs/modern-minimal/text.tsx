import { cn } from "@/lib/cn";
import type { DayParts } from "./palette";

/** A section's head: a fine rule, then a small Khmer label (English when the guest reads English), left-aligned. */
export function Label({ km, en, id }: { km: string; en: string; id?: string }) {
  return (
    <div className="jm-label">
      <span aria-hidden data-line className="jm-rule" />
      <h2 id={id}>
        <span lang="km" className="block text-[17px] leading-[1.8] font-semibold">{km}</span>
        <span lang="en" className="block font-serif text-[23px] leading-[1.35] italic">{en}</span>
      </h2>
    </div>
  );
}

/** The wedding day: the day as a huge numeral, with the weekday, month and year beside it, each language in its own numerals. */
export function BigDay({ parts, className }: { parts: { km: DayParts; en: DayParts }; className?: string }) {
  return (
    <>
      {(["km", "en"] as const).map((lang) => (
        <p key={lang} lang={lang} className={cn("jm-day", className)}>
          <span className={cn("jm-numeral", lang === "en" && "jm-numeral-en")}>{parts[lang].day}</span>
          <span className="jm-day-words">
            <span className="block font-semibold">{parts[lang].weekday}</span>
            <span className="block">{parts[lang].monthYear}</span>
          </span>
        </p>
      ))}
    </>
  );
}
