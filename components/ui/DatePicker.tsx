"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { useLanguage } from "@/lib/i18n";
import { addDays, formatEnglishDate, formatKhmerDate, formatNumericDate, monthName, toKhmerNumerals, weekdayShort } from "@/lib/khmer";
import { ChevronRightIcon, NavCalendarIcon } from "./Icons";
import { pickerField, pickerPanel, usePopover } from "./usePopover";

type Props = {
  id: string;
  /** "YYYY-MM-DD", or "" when nothing is chosen. */
  value: string;
  onChange: (value: string) => void;
  /** Id of the visible label. */
  labelledBy: string;
  className?: string;
};

const iso = (y: number, m: number, d: number) => `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
const today = () => {
  const now = new Date();
  return iso(now.getFullYear(), now.getMonth(), now.getDate());
};
/** The same day `n` months on, or that month's last day when it is shorter. */
function addMonths(date: string, n: number) {
  const [y, m, d] = date.split("-").map(Number);
  const first = new Date(Date.UTC(y, m - 1 + n, 1));
  const last = new Date(Date.UTC(y, m + n, 0)).getUTCDate();
  return iso(first.getUTCFullYear(), first.getUTCMonth(), Math.min(d, last));
}

/**
 * Date field with our own calendar, in Khmer or English (the browser's can't be styled or translated).
 * The month name opens a list of months. Arrow keys move by day and week, Page Up / Down by month.
 */
export function DatePicker({ id, value, onChange, labelledBy, className }: Props) {
  const { lang, t } = useLanguage();
  const c = t.picker;
  const { open, setOpen, close, root, button, panel, onKeyDown } = usePopover();
  // The day the keyboard is on; its month is the one shown.
  const [cursor, setCursor] = useState("2026-01-01");
  const [months, setMonths] = useState(false);
  const focusDay = useRef(false);
  const num = (n: number) => (lang === "km" ? toKhmerNumerals(n) : String(n));

  useEffect(() => {
    if (!open || months || !focusDay.current) return;
    focusDay.current = false;
    panel.current?.querySelector<HTMLButtonElement>(`[data-day="${cursor}"]`)?.focus({ preventScroll: true });
  }, [open, panel, months, cursor]);

  function toggle() {
    if (open) return close();
    focusDay.current = true;
    setCursor(value || today());
    setMonths(false);
    setOpen(true);
  }

  function choose(date: string) {
    onChange(date);
    close();
  }

  function onGridKey(e: React.KeyboardEvent) {
    const weekday = new Date(`${cursor}T00:00:00Z`).getUTCDay();
    const next: Record<string, () => string> = {
      ArrowLeft: () => addDays(cursor, -1),
      ArrowRight: () => addDays(cursor, 1),
      ArrowUp: () => addDays(cursor, -7),
      ArrowDown: () => addDays(cursor, 7),
      Home: () => addDays(cursor, -weekday),
      End: () => addDays(cursor, 6 - weekday),
      PageUp: () => addMonths(cursor, -1),
      PageDown: () => addMonths(cursor, 1),
    };
    if (!next[e.key]) return;
    e.preventDefault();
    focusDay.current = true;
    setCursor(next[e.key]());
  }

  const [year, month] = cursor.split("-").map(Number);
  const first = iso(year, month - 1, 1);
  const start = addDays(first, -new Date(`${first}T00:00:00Z`).getUTCDay());
  const weeks = Array.from({ length: 6 }, (_, w) => Array.from({ length: 7 }, (_, d) => addDays(start, w * 7 + d)));
  const now = open ? today() : "";
  const arrow = "flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-xl text-maroon transition-colors hover:bg-sand focus-visible:outline-2 focus-visible:outline-gold";
  const step = months ? 12 : 1;

  return (
    <div ref={root} className="relative">
      <button
        ref={button}
        id={id}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-labelledby={`${labelledBy} ${id}-value`}
        onClick={toggle}
        className={cn(className, pickerField)}
      >
        <span id={`${id}-value`} className={cn("min-w-0 grow truncate", !value && "text-muted")}>
          {value ? formatNumericDate(value, lang) : c.chooseDate}
        </span>
        <NavCalendarIcon size={20} className="shrink-0 text-gold-ink" />
      </button>

      {open && (
        <div ref={panel} role="dialog" aria-labelledby={labelledBy} onKeyDown={onKeyDown} className={cn(pickerPanel, "w-[332px] max-w-[calc(100vw-4rem)]")}>
          <div className="mb-1 flex items-center justify-between gap-1">
            <button type="button" aria-label={months ? c.prevYear : c.prevMonth} onClick={() => setCursor(addMonths(cursor, -step))} className={arrow}>
              <ChevronRightIcon size={18} className="rotate-180" />
            </button>
            <button
              type="button"
              aria-expanded={months}
              onClick={() => setMonths(!months)}
              className="flex min-h-11 cursor-pointer items-center gap-1.5 rounded-xl px-3 text-[15px] leading-[1.6] font-bold text-maroon transition-colors hover:bg-sand focus-visible:outline-2 focus-visible:outline-gold"
            >
              <span aria-live="polite">{months ? num(year) : `${monthName(month - 1, lang)} ${num(year)}`}</span>
              <ChevronRightIcon size={14} strokeWidth={2.4} className={cn("transition-transform", months ? "-rotate-90" : "rotate-90")} />
            </button>
            <button type="button" aria-label={months ? c.nextYear : c.nextMonth} onClick={() => setCursor(addMonths(cursor, step))} className={arrow}>
              <ChevronRightIcon size={18} />
            </button>
          </div>

          {months ? (
            <div className="grid grid-cols-3 gap-1.5 py-1">
              {Array.from({ length: 12 }, (_, m) => (
                <button
                  key={m}
                  type="button"
                  aria-pressed={m === month - 1}
                  onClick={() => {
                    focusDay.current = true;
                    setCursor(addMonths(cursor, m - (month - 1)));
                    setMonths(false);
                  }}
                  className={cn(
                    "min-h-13 cursor-pointer rounded-xl text-sm leading-[1.6] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-gold",
                    m === month - 1 ? "bg-maroon text-white" : "text-charcoal hover:bg-sand",
                  )}
                >
                  {monthName(m, lang)}
                </button>
              ))}
            </div>
          ) : (
            <table role="grid" aria-label={`${monthName(month - 1, lang)} ${num(year)}`} onKeyDown={onGridKey} className="w-full table-fixed border-collapse text-center">
              <thead>
                <tr>
                  {weekdayShort(lang).map((d) => <th key={d} scope="col" className="h-9 text-xs leading-[1.6] font-semibold text-muted">{d}</th>)}
                </tr>
              </thead>
              <tbody>
                {weeks.map((week) => (
                  <tr key={week[0]}>
                    {week.map((date) => {
                      const on = date === value;
                      const outside = date.slice(0, 7) !== cursor.slice(0, 7);
                      return (
                        <td key={date} role="gridcell" aria-selected={on} className="p-0">
                          <button
                            type="button"
                            data-day={date}
                            tabIndex={date === cursor ? 0 : -1}
                            aria-current={date === now ? "date" : undefined}
                            aria-label={lang === "km" ? formatKhmerDate(date) : formatEnglishDate(date)}
                            onClick={() => choose(date)}
                            className={cn(
                              "relative mx-auto flex h-11 w-full max-w-11 cursor-pointer items-center justify-center rounded-xl text-[15px] leading-[1.6] tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-gold",
                              on ? "bg-maroon font-bold text-white" : outside ? "text-muted opacity-55 hover:bg-sand" : "font-medium text-charcoal hover:bg-sand",
                            )}
                          >
                            {num(Number(date.slice(8)))}
                            {/* Today: a gold dot. */}
                            {date === now && <span aria-hidden className="absolute bottom-1 size-1.5 rounded-full bg-gold" />}
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          <div className="mt-1.5 flex justify-between border-t border-line pt-1.5 text-sm leading-[1.6] font-semibold">
            <button type="button" onClick={() => choose("")} disabled={!value} className="min-h-11 cursor-pointer rounded-xl px-3 text-ink-soft hover:bg-sand focus-visible:outline-2 focus-visible:outline-gold disabled:cursor-default disabled:opacity-40">{c.clear}</button>
            <button type="button" onClick={() => choose(today())} className="min-h-11 cursor-pointer rounded-xl px-3 text-maroon hover:bg-sand focus-visible:outline-2 focus-visible:outline-gold">{c.today}</button>
          </div>
        </div>
      )}
    </div>
  );
}
