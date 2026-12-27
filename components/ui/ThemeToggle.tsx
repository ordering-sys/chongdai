"use client";

import { useLanguage } from "@/lib/i18n";
import { MoonIcon, SunIcon } from "./Icons";
import { useTheme } from "./useTheme";

/** Sun and moon turn into each other; which one shows comes from CSS, so it is right from first paint. */
export function ThemeToggle() {
  const label = useLanguage().t.common.darkMode;
  const { dark, toggle } = useTheme();
  const icon = "absolute transition-[rotate,scale,opacity] duration-500 ease-out motion-reduce:transition-none";
  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label={label}
      title={label}
      onClick={(e) => toggle(e.currentTarget)}
      className="relative flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-xl text-heading transition-colors hover:bg-sand-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
    >
      <MoonIcon className={`${icon} night:scale-0 night:-rotate-90 night:opacity-0`} />
      <SunIcon className={`${icon} scale-0 rotate-90 text-gold-light opacity-0 night:scale-100 night:rotate-0 night:opacity-100`} />
    </button>
  );
}
