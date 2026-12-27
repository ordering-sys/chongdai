"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/** Quick page changes show no loading state. */
const DELAY_MS = 120;
/** Gives up if the page never changes (offline, or the click was cancelled). */
const GIVE_UP_MS = 15_000;

/**
 * The path being opened, from the moment an internal link is pressed until its page appears; null
 * otherwise. Links that only change the query or jump within the page don't count.
 * Reads the path, so it must sit inside a Suspense boundary (or render only in the browser).
 */
export function usePendingRoute(): string | null {
  const pathname = usePathname();
  const [pending, setPending] = useState<{ from: string; to: string } | null>(null);

  useEffect(() => {
    let start: ReturnType<typeof setTimeout>;
    let stop: ReturnType<typeof setTimeout>;
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.("a");
      if (!link || (link.target && link.target !== "_self") || link.hasAttribute("download")) return;
      // A locked link (Publish with details missing) goes nowhere.
      if (link.getAttribute("aria-disabled") === "true") return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return;
      clearTimeout(start);
      clearTimeout(stop);
      start = setTimeout(() => setPending({ from: pathname, to: url.pathname }), DELAY_MS);
      stop = setTimeout(() => setPending(null), GIVE_UP_MS);
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      clearTimeout(start);
      clearTimeout(stop);
      // Visited pages are kept alive: without this, coming back would still look like loading.
      setPending(null);
    };
  }, [pathname]);

  return pending?.from === pathname ? pending.to : null;
}
