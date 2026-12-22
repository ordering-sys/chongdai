import { useId } from "react";
import { cn } from "@/lib/cn";

/**
 * A band of Khmer silk (like the border of a hol or a sampot): a row of gold
 * lozenges, each with a blush heart, between small gold beads, woven on navy
 * between two fine gold rules. Repeats across any width. Decorative only.
 */
export function GcSilkBand({ className }: { className?: string }) {
  const id = "gcsilk" + useId().replace(/[^a-zA-Z0-9_-]/g, "");
  return (
    <svg aria-hidden className={cn("pointer-events-none block h-[22px] w-full", className)} preserveAspectRatio="none">
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F3DFA8" />
          <stop offset="0.5" stopColor="#C9A24B" />
          <stop offset="1" stopColor="#8A6A26" />
        </linearGradient>
        <pattern id={id} width="24" height="22" patternUnits="userSpaceOnUse">
          {/* A gold lozenge with a smaller navy one inside and a blush heart. */}
          <path d="M12 4L19 11L12 18L5 11Z" fill={`url(#${id}g)`} />
          <path d="M12 7.2L15.8 11L12 14.8L8.2 11Z" fill="#1F2A44" />
          <path d="M12 9.4L13.6 11L12 12.6L10.4 11Z" fill="#E9B7BC" />
          {/* Beads between the lozenges. */}
          <circle cx="0" cy="11" r="1.4" fill={`url(#${id}g)`} />
          <circle cx="24" cy="11" r="1.4" fill={`url(#${id}g)`} />
          <circle cx="0" cy="5.5" r="0.8" fill="#C9A24B" opacity=".7" />
          <circle cx="0" cy="16.5" r="0.8" fill="#C9A24B" opacity=".7" />
        </pattern>
      </defs>
      <rect width="100%" height="22" fill="#18213A" />
      <rect width="100%" height="22" fill={`url(#${id})`} />
      <rect y="1" width="100%" height="1" fill={`url(#${id}g)`} />
      <rect y="20" width="100%" height="1" fill={`url(#${id}g)`} />
    </svg>
  );
}
