/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { monthName, toKhmerNumerals, weekdayShort } from "@/lib/khmer";
import { ART } from "./palette";

/** The month of the wedding, with a jasmine laid on the day. Only a picture of the date written above it, so it is hidden from screen readers. */
export function Month({ date }: { date: string }) {
  const [y, m, day] = date.split("-").map(Number);
  const before = new Date(Date.UTC(y, m - 1, 1)).getUTCDay(), days = new Date(Date.UTC(y, m, 0)).getUTCDate();
  return (
    <div aria-hidden className="jm-month">
      {(["km", "en"] as const).map((lang) => (
        <div key={lang} lang={lang}>
          <p className="jm-month-name">{lang === "km" ? `ខែ${monthName(m - 1, lang)} ${toKhmerNumerals(y)}` : `${monthName(m - 1, lang)} ${y}`}</p>
          <div className="jm-month-days">
            {weekdayShort(lang).map((w) => <b key={w}>{w}</b>)}
            {Array.from({ length: days }, (_, i) => (
              <span key={i} data-day={i + 1 === day || undefined} style={i === 0 ? { gridColumnStart: before + 1 } : undefined}>
                {lang === "km" ? toKhmerNumerals(i + 1) : i + 1}
                {i + 1 === day && <img src={ART.blossom} width={420} height={435} alt="" loading="lazy" />}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
