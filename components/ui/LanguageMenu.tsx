"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/cn";
import { useLanguage, type Lang } from "@/lib/i18n";
import { FlagEN, FlagKH } from "./Flags";
import { CheckIcon, ChevronRightIcon } from "./Icons";

// Each language named in its own script.
const OPTIONS: { value: Lang; name: string; Flag: typeof FlagKH }[] = [
  { value: "km", name: "ខ្មែរ", Flag: FlagKH },
  { value: "en", name: "English", Flag: FlagEN },
];

/** Language picker as a dropdown: the current flag and name, and a menu of languages. */
export function LanguageMenu({ className }: { className?: string }) {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const id = useId();
  const current = OPTIONS.find((o) => o.value === lang) ?? OPTIONS[0];

  function close() {
    setOpen(false);
    button.current?.focus();
  }

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    // Keyboard users land on the current language.
    root.current?.querySelector<HTMLButtonElement>('[aria-checked="true"]')?.focus();
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  function onMenuKey(e: React.KeyboardEvent) {
    if (e.key === "Escape") {
      e.stopPropagation();
      close();
    } else if (e.key === "Tab") {
      setOpen(false);
    } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const items = Array.from(root.current?.querySelectorAll<HTMLButtonElement>('[role="menuitemradio"]') ?? []);
      const i = items.indexOf(document.activeElement as HTMLButtonElement);
      items[(i + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length]?.focus();
    }
  }

  return (
    <div ref={root} className={cn("relative shrink-0", className)}>
      <button
        ref={button}
        type="button"
        aria-label={`${t.common.languageToggle}: ${current.name}`}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => setOpen((v) => !v)}
        className="flex min-h-11 cursor-pointer items-center gap-2 rounded-xl px-2.5 text-sm leading-[1.6] font-semibold transition-colors hover:bg-sand-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        <current.Flag size="md" />
        <span lang={current.value} className="max-sm:hidden">{current.name}</span>
        <ChevronRightIcon size={14} strokeWidth={2.4} className={cn("transition-transform duration-200", open ? "-rotate-90" : "rotate-90")} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id={id}
            role="menu"
            aria-label={t.common.languageToggle}
            onKeyDown={onMenuKey}
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.16 }}
            className="absolute top-full right-0 z-20 mt-2 w-44 origin-top-right rounded-card bg-raised p-1.5 shadow-lift"
          >
            {OPTIONS.map(({ value, name, Flag }) => (
              <button
                key={value}
                type="button"
                role="menuitemradio"
                aria-checked={lang === value}
                lang={value}
                onClick={() => {
                  setLang(value);
                  close();
                }}
                className="flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-lg px-2.5 text-left text-[15px] leading-[1.6] font-medium outline-none hover:bg-sand-light focus-visible:bg-sand"
              >
                <Flag size="md" />
                <span className="grow">{name}</span>
                {lang === value && <CheckIcon size={16} className="text-gold-ink" />}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
