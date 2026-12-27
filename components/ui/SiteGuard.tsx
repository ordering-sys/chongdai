"use client";

import { useEffect } from "react";

/** Places where the browser's own menu is needed: typing, pasting, opening or copying a link. */
const FREE = "input, textarea, select, a[href], [contenteditable]";

/** Shortcuts that open the developer tools, the page source or "Save page". By key position, so they also match on a Khmer keyboard. */
function isInspectShortcut(e: KeyboardEvent): boolean {
  if (e.code === "F12") return true;
  if (e.ctrlKey && e.shiftKey && !e.altKey) return ["KeyI", "KeyJ", "KeyC", "KeyK"].includes(e.code);
  if (e.metaKey && e.altKey) return ["KeyI", "KeyJ", "KeyC", "KeyU"].includes(e.code);
  return (e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && ["KeyU", "KeyS"].includes(e.code);
}

/** The real address to send a copied page to, or null when this is our own site (or a local or Vercel test address). */
function realAddress(siteUrl: string | undefined): string | null {
  if (!siteUrl || !URL.canParse(siteUrl)) return null;
  const bare = (host: string) => host.replace(/^www\./, "");
  const isTest = (host: string) => /^(localhost|127\.|10\.|192\.168\.|\[::1\])/.test(host) || host.endsWith(".vercel.app");
  const real = new URL(siteUrl);
  const { hostname, pathname, protocol } = window.location;
  if (isTest(real.hostname) || isTest(hostname) || bare(hostname) === bare(real.hostname)) return null;
  // A page saved to disk has a file path, not one of ours.
  return protocol === "file:" ? real.origin : real.origin + pathname;
}

/**
 * Makes casual copying harder: no inspect shortcuts, right-click menu (mouse only) or image dragging, and
 * a copy of our pages on another address sends its visitors to the real site. A browser always lets a
 * determined person read a page, so this is a deterrent: real protection is in the database rules.
 */
export function SiteGuard({ enabled }: { enabled: boolean }) {
  useEffect(() => {
    if (!enabled) return;
    const real = realAddress(process.env.NEXT_PUBLIC_SITE_URL);
    if (real) {
      window.location.replace(real);
      return;
    }
    const events = new AbortController();
    const options = { signal: events.signal, capture: true };
    const element = (e: Event) => (e.target instanceof Element ? e.target : null);

    document.addEventListener("keydown", (e) => isInspectShortcut(e) && e.preventDefault(), options);
    document.addEventListener("contextmenu", (e) => {
      // Long-press on a phone stays, so guests can still save a photo.
      const touch = (e as PointerEvent).pointerType === "touch";
      if (!touch && !element(e)?.closest(FREE)) e.preventDefault();
    }, options);
    document.addEventListener("dragstart", (e) => {
      if (element(e)?.matches("img") && !element(e)?.closest("[draggable=true]")) e.preventDefault();
    }, options);
    return () => events.abort();
  }, [enabled]);
  return null;
}
