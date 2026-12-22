"use client";

import { useEffect, useRef } from "react";

/** How long after the sheet opens its opening shot runs (the last field settles by about 2 s). */
const OPENING_MS = 2200;

/**
 * Marks the sheet's panel `data-gc-opening` for its first moments each time it
 * opens, so Sheet.css can bring in parts that also come and go later (the
 * guest-count row) with the opening shot, without replaying it when they do.
 */
export function GcSheetCue() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const panel = ref.current?.parentElement;
    const dialog = panel?.closest("dialog");
    if (!panel || !dialog) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const watch = new MutationObserver(() => {
      clearTimeout(timer);
      if (!dialog.open) return void delete panel.dataset.gcOpening;
      panel.dataset.gcOpening = "";
      timer = setTimeout(() => delete panel.dataset.gcOpening, OPENING_MS);
    });
    watch.observe(dialog, { attributes: true, attributeFilter: ["open"] });
    return () => {
      watch.disconnect();
      clearTimeout(timer);
    };
  }, []);
  return <span ref={ref} hidden />;
}
