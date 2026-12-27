"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Whether the host sidebar is a narrow icon rail. The host's choice is remembered on this device;
 * until they choose, it is a rail on small laptops (1024–1279 px) and open on wider screens.
 */
const KEY = "chongdai.sidebarCollapsed";
const EVENT = "chongdai:sidebar-collapsed";
const NARROW_QUERY = "(max-width: 1279px)";
// Used when storage is blocked, so the button still works for this visit.
let memory: string | null = null;

function read(): boolean {
  let saved = memory;
  try {
    saved = window.localStorage.getItem(KEY) ?? memory;
  } catch {
    // Storage blocked: `memory` holds the choice.
  }
  return saved === null ? window.matchMedia(NARROW_QUERY).matches : saved === "1";
}

function subscribe(cb: () => void) {
  const narrow = window.matchMedia(NARROW_QUERY);
  narrow.addEventListener("change", cb);
  window.addEventListener("storage", cb);
  window.addEventListener(EVENT, cb);
  return () => {
    narrow.removeEventListener("change", cb);
    window.removeEventListener("storage", cb);
    window.removeEventListener(EVENT, cb);
  };
}

export function useSidebarCollapsed(): [boolean, (collapsed: boolean) => void] {
  const collapsed = useSyncExternalStore(subscribe, read, () => false);
  const setCollapsed = useCallback((next: boolean) => {
    memory = next ? "1" : "0";
    try {
      window.localStorage.setItem(KEY, memory);
    } catch {
      // Storage blocked: `memory` keeps the choice for this visit.
    }
    window.dispatchEvent(new Event(EVENT));
  }, []);
  return [collapsed, setCollapsed];
}
