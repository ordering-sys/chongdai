"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/**
 * Whether the visitor asked for reduced motion. Use this instead of motion's
 * `useReducedMotion`, which reads the setting during the first browser render:
 * the server can't know it, so any component that renders differently for
 * reduced motion broke hydration. This one returns `false` while hydrating
 * (matching the server's HTML), then the real setting, and follows changes.
 */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => false);
}
