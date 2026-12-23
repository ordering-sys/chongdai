"use client";

import { useEffect, useRef, useState } from "react";
import { canCopyImage, copyImage } from "@/lib/copy-image";
import { useContent } from "@/lib/i18n";
import { guestContent } from "@/modules/guest/content";

/** "Copy image" beside "Save image" (a design's `chrome.sheet.copyQr`). Says when it is done; not shown where the browser can't copy pictures. */
export function CopyQrButton({ url }: { url: string }) {
  const c = useContent(guestContent);
  const [state, setState] = useState<"idle" | "busy" | "copied" | "failed">("idle");
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  if (typeof window === "undefined" || !canCopyImage()) return null;

  async function copy() {
    if (state === "busy") return;
    window.clearTimeout(timer.current);
    setState("busy");
    const done = await copyImage(url);
    setState(done ? "copied" : "failed");
    if (done) timer.current = window.setTimeout(() => setState("idle"), 2600);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => void copy()}
        className="flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-card border-[1.5px] border-maroon px-5 text-[15px] font-semibold text-maroon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          {state === "copied" ? <path d="m5 12.5 4.5 4.5L19 7.5" /> : <path d="M9 9h11v11H9zM5 15H4V4h11v1" />}
        </svg>
        {state === "copied" ? c.copied : c.copy}
      </button>
      <span role="status" className={state === "failed" ? "text-center text-[13px] text-ink-soft" : "sr-only"}>
        {state === "copied" ? c.copied : state === "failed" ? c.copyFailed : ""}
      </span>
    </>
  );
}
