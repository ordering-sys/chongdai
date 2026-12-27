"use client";

import { useEffect } from "react";
import { cn } from "@/lib/cn";
import { useLanguage } from "@/lib/i18n";
import { formatTime, toKhmerNumerals } from "@/lib/khmer";
import { ClockIcon } from "./Icons";
import { pickerField, pickerPanel, usePopover } from "./usePopover";

type Props = {
  id: string;
  /** 24-hour "HH:MM", or "" when nothing is chosen. */
  value: string;
  onChange: (value: string) => void;
  /** Id of the visible label, or `label` when there is none. */
  labelledBy?: string;
  label?: string;
  className?: string;
};

const pad = (n: number) => String(n).padStart(2, "0");
const HOURS = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

/** Time field with our own list of hours, minutes (every 5) and morning / afternoon. Each choice saves at once. */
export function TimePicker({ id, value, onChange, labelledBy, label, className }: Props) {
  const { lang, t } = useLanguage();
  const c = t.picker;
  const { open, setOpen, close, root, button, panel, onKeyDown } = usePopover();
  // Until something is chosen, a first tap starts from 7:00 in the morning.
  const [h, min] = (value || "07:00").split(":").map(Number);
  const pm = h >= 12;
  const num = (s: string | number) => (lang === "km" ? toKhmerNumerals(s) : String(s));
  // A time saved before with other minutes (7:42) stays in the list.
  const minutes = [...new Set([...Array.from({ length: 12 }, (_, i) => i * 5), min])].sort((a, b) => a - b);
  const set = (hour12: number, m: number, afternoon: boolean) => onChange(`${pad((hour12 % 12) + (afternoon ? 12 : 0))}:${pad(m)}`);

  // Open on the chosen hour and minute.
  useEffect(() => {
    if (!open) return;
    const chosen = panel.current?.querySelectorAll<HTMLButtonElement>('[aria-checked="true"]');
    chosen?.forEach((el) => {
      const list = el.parentElement!;
      list.scrollTop = el.offsetTop - list.clientHeight / 2 + el.clientHeight / 2;
    });
    chosen?.[0]?.focus({ preventScroll: true });
  }, [open, panel]);

  const columns = [
    { name: c.hour, items: HOURS.map((n) => ({ key: n, text: num(n), on: n === (h % 12 || 12), pick: () => set(n, min, pm) })) },
    { name: c.minute, items: minutes.map((n) => ({ key: n, text: num(pad(n)), on: n === min, pick: () => set(h, n, pm) })) },
    { name: c.period, items: [false, true].map((v) => ({ key: Number(v), text: v ? c.pm : c.am, on: v === pm, pick: () => set(h, min, v) })) },
  ];

  /** Arrow keys choose within a column, like a group of radio buttons. */
  function onColumnKey(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const items = Array.from(e.currentTarget.querySelectorAll<HTMLButtonElement>("button"));
    const i = items.indexOf(document.activeElement as HTMLButtonElement);
    const next = items[(i + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length];
    next.focus();
    next.click();
  }

  return (
    <div ref={root} className="relative">
      <button
        ref={button}
        id={id}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={labelledBy ? undefined : `${label}: ${value ? formatTime(value, lang) : c.chooseTime}`}
        aria-labelledby={labelledBy ? `${labelledBy} ${id}-value` : undefined}
        onClick={() => (open ? close() : setOpen(true))}
        className={cn(className, pickerField)}
      >
        <span id={`${id}-value`} className={cn("min-w-0 grow truncate", !value && "text-muted")}>
          {value ? formatTime(value, lang).replace("ម៉ោង ", "") : c.chooseTime}
        </span>
        <ClockIcon size={18} className="shrink-0 text-gold-ink" />
      </button>

      {open && (
        <div ref={panel} role="dialog" aria-label={label} aria-labelledby={labelledBy} onKeyDown={onKeyDown} className={cn(pickerPanel, "w-64")}>
          <div className="grid grid-cols-3 gap-1.5">
            {columns.map((col) => (
              <div key={col.name} className="min-w-0">
                <p aria-hidden className="mb-1 text-center text-xs leading-[1.6] font-semibold text-muted">{col.name}</p>
                <div role="radiogroup" aria-label={col.name} onKeyDown={onColumnKey} className="relative flex max-h-56 flex-col gap-1 overflow-y-auto overscroll-contain scrollbar-none">
                  {col.items.map((item) => (
                    <button
                      key={item.key}
                      type="button"
                      role="radio"
                      aria-checked={item.on}
                      tabIndex={item.on ? 0 : -1}
                      onClick={item.pick}
                      className={cn(
                        "min-h-11 shrink-0 cursor-pointer rounded-xl text-[15px] leading-[1.6] tabular-nums transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-gold",
                        item.on ? "bg-maroon font-bold text-white" : "font-medium text-charcoal hover:bg-sand",
                      )}
                    >
                      {item.text}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              if (!value) set(h, min, pm);
              close();
            }}
            className="mt-2 min-h-11 w-full cursor-pointer rounded-xl border-t border-line text-sm leading-[1.6] font-semibold text-maroon hover:bg-sand focus-visible:outline-2 focus-visible:outline-gold"
          >
            {c.done}
          </button>
        </div>
      )}
    </div>
  );
}
