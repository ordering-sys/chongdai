"use client";

import { useLayoutEffect, useRef } from "react";
import { Bough, Seal } from "./Panels";

/**
 * Over the panels: the line of day at the seam, the magnolia and the seal. On the tap the two
 * are told where the page has its own (which wait hidden behind the panels), go there, and
 * stop on exactly the same pixels: nothing is swapped when the doors are taken away.
 */
export function PanelsOverlay({ opening }: { opening: boolean }) {
  const over = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const box = over.current, seat = document.querySelector(".ed-stage .ed-seat"), bough = document.querySelector(".ed-stage .ed-bough");
    if (!opening || !box || !seat || !bough) return;
    const lock = box.querySelector(".ed-lock")!.getBoundingClientRect(), to = seat.getBoundingClientRect();
    box.style.setProperty("--lock-to", `${to.left + to.width / 2 - lock.left - lock.width / 2}px ${to.top + to.height / 2 - lock.top - lock.height / 2}px`);
    box.style.setProperty("--lock-size", `${to.width / lock.width}`);
    // The bough is held at its upper right corner.
    const here = box.querySelector(".ed-bough")!.getBoundingClientRect(), there = bough.getBoundingClientRect();
    box.style.setProperty("--over-to", `${there.right - here.right}px ${there.top - here.top}px`);
    box.style.setProperty("--over-size", `${there.width / here.width}`);
  }, [opening]);
  return (
    <span ref={over} aria-hidden data-opening={opening || undefined} className="ed-geo-doors absolute inset-0 block overflow-hidden">
      <span className="ed-daylight" />
      <Bough />
      <Seal className="ed-lock" />
    </span>
  );
}
