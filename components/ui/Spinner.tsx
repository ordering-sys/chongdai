"use client";

import { cn } from "@/lib/cn";
import { useLanguage } from "@/lib/i18n";

/**
 * Loading indicator: a gold ring with a turning green arc. Whole host pages use `PageSkeleton` instead.
 * `label` replaces the default "Loading…" for screen readers. With reduced motion the ring turns slower.
 */
export function Spinner({ size = 28, label, className }: { size?: number; label?: string; className?: string }) {
  const { lang } = useLanguage();
  return (
    <span role="status" className={cn("inline-flex items-center justify-center", className)}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden
        className="animate-spin motion-reduce:[animation-duration:2.4s]"
      >
        <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="2.5" className="text-gold-soft" />
        <path d="M12 2.5a9.5 9.5 0 0 1 9.5 9.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="text-maroon" />
      </svg>
      <span className="sr-only">{label ?? (lang === "km" ? "កំពុងផ្ទុក…" : "Loading…")}</span>
    </span>
  );
}

/** A spinner centred in a box of the given height, where a list or panel will appear. */
export function LoadingBlock({ className, label }: { className?: string; label?: string }) {
  return (
    <div aria-busy className={cn("flex items-center justify-center", className)}>
      <Spinner label={label} />
    </div>
  );
}
