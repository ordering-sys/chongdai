"use client";

import { usePendingRoute } from "./usePendingRoute";

/** A thin gold bar across the top of the page while the next page loads (see `usePendingRoute`). */
export function RouteProgress() {
  if (usePendingRoute() === null) return null;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-60 h-[3px] overflow-hidden bg-gold/20">
      <div className="h-full w-full origin-left animate-route-progress bg-gold" />
    </div>
  );
}
