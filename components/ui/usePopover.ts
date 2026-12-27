"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Open state for a panel under a form field (date and time pickers): a click outside closes it,
 * Escape closes it and returns to the field, and opening scrolls the whole panel into view.
 * Put `root` around the field and its panel, `button` on the field, `panel` and `onKeyDown` on the panel.
 */
export function usePopover() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    panel.current?.scrollIntoView({ block: "nearest", behavior: smooth ? "smooth" : "auto" });
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  function close() {
    setOpen(false);
    button.current?.focus();
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key !== "Escape") return;
    // Escape inside a <dialog> would also close it; stop it here.
    e.stopPropagation();
    e.preventDefault();
    close();
  }

  return { open, setOpen, close, root, button, panel, onKeyDown };
}

/** The field and panel look shared by both pickers. The scroll margins clear the editor's top and bottom bars. */
export const pickerField = "flex cursor-pointer items-center gap-2 text-left leading-[1.6]";
export const pickerPanel =
  "absolute top-full left-0 z-30 mt-2 scroll-mt-40 scroll-mb-28 rounded-2xl bg-white p-3 shadow-lift motion-safe:animate-fade-in";
