"use client";

import { cn } from "@/lib/cn";
import "./PhoneFrame.css";

// Scale the shell and its 280 × 600 screen together, including the camera and buttons.
function fitPhone(slot: HTMLDivElement | null) {
  if (!slot) return;
  const observer = new ResizeObserver(([entry]) => {
    const { width, height } = entry.contentRect;
    if (height && width) slot.style.setProperty("--phone-scale", String(Math.min(width / 300, height / 620, 1)));
  });
  observer.observe(slot);
  return () => observer.disconnect();
}

/** Phone-shaped frame for previews. */
export function PhoneFrame({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div ref={fitPhone} className={cn("w-[300px] max-h-[620px]", className)}>
      <div className="invitation-phone">
        <div className="invitation-phone-buttons" aria-hidden="true">
          <span />
          <span />
        </div>
        <div className="invitation-phone-screen">{children}</div>
      </div>
    </div>
  );
}
