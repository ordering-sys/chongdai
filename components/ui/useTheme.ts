"use client";

import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

const STORAGE_KEY = "chongdai.theme";
const listeners = new Set<() => void>();
const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => void listeners.delete(fn);
};
let latest: ViewTransition | null = null;
/** Where a switch that has not been drawn yet is heading, so a quick second press turns it back. */
let pending: boolean | null = null;
const isDark = () => document.documentElement.dataset.theme === "dark";

function apply(dark: boolean) {
  const root = document.documentElement;
  if (dark) root.dataset.theme = "dark";
  else delete root.dataset.theme;
  listeners.forEach((fn) => fn());
  try {
    window.localStorage.setItem(STORAGE_KEY, dark ? "dark" : "light");
  } catch {
    // Storage may be blocked in an embedded browser. Keep the choice for this visit.
  }
}

/**
 * Dark mode of every page except the guests' invitations. The choice is kept on this device, and the root layout applies it
 * before first paint. `toggle` opens the new look as a circle growing from the pressed button;
 * browsers without view transitions, and people who prefer less motion, get it at once.
 */
export function useTheme() {
  const dark = useSyncExternalStore(subscribe, isDark, () => false);

  function toggle(from: HTMLElement) {
    const next = !(pending ?? isDark());
    if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      apply(next);
      return;
    }
    const rect = from.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const root = document.documentElement;
    root.dataset.themeSwitching = "";
    pending = next;
    const transition = document.startViewTransition(() => {
      if (pending === next) pending = null;
      flushSync(() => apply(next));
    });
    latest = transition;
    transition.ready
      .then(() => root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 650, easing: "cubic-bezier(0.65, 0, 0.35, 1)", fill: "both", pseudoElement: "::view-transition-new(root)" },
      ))
      // A quick second press skips the first transition; the mode still changes.
      .catch(() => {});
    // While the picture opens, the browser sends every click to <html>, so a second press would be lost:
    // finish at once and pass the click on to what is under it.
    const passOn = (e: MouseEvent) => {
      if (e.target !== root) return;
      transition.skipTransition();
      void transition.finished.finally(() => {
        const under = document.elementFromPoint(e.clientX, e.clientY);
        under?.closest<HTMLElement>("a, button, input, label, summary")?.click();
      });
    };
    document.addEventListener("click", passOn, true);
    transition.finished.finally(() => {
      document.removeEventListener("click", passOn, true);
      if (latest === transition) delete root.dataset.themeSwitching;
    });
  }

  return { dark, toggle };
}
