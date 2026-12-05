import { cn } from "@/lib/cn";

/** Palm-leaf paper: a warm leaf tone with faint ruled fibres. Used by the "palm-scroll" layout and its thumbnail. */
export const PALM_PAPER = "#F1E4C6";
export const PALM_FIBRES = "repeating-linear-gradient(to bottom, transparent 0 13px, rgba(122,90,40,0.07) 13px 14px)";

/**
 * A wooden scroll roller in the template accent, with round knobs at each end.
 * Place one above and one below the paper. Decorative only (aria-hidden).
 */
export function ScrollRoller({ color, className, small }: { color: string; className?: string; small?: boolean }) {
  const knob = cn("shrink-0 rounded-full", small ? "size-1.5" : "size-4");
  return (
    <span aria-hidden className={cn("flex items-center", className)}>
      <span className={knob} style={{ background: color }} />
      <span
        className={cn("grow rounded-full", small ? "h-1" : "h-3")}
        style={{ background: `linear-gradient(to bottom, ${color}, color-mix(in srgb, ${color} 60%, black))` }}
      />
      <span className={knob} style={{ background: color }} />
    </span>
  );
}

/** Two small binding holes, as on a palm-leaf manuscript. */
export function LeafHoles({ color, className }: { color: string; className?: string }) {
  return (
    <span aria-hidden className={cn("flex justify-between", className)}>
      <span className="size-2 rounded-full border" style={{ borderColor: color }} />
      <span className="size-2 rounded-full border" style={{ borderColor: color }} />
    </span>
  );
}

/** Section separator: three small leaf dots between fading lines. */
export function LeafRule({ color, className }: { color: string; className?: string }) {
  return (
    <span aria-hidden className={cn("flex items-center justify-center gap-1.5", className)}>
      <span className="h-px w-12" style={{ background: `linear-gradient(to right, transparent, ${color})` }} />
      <span className="size-1 rounded-full" style={{ background: color }} />
      <span className="h-2 w-1 rounded-full" style={{ background: color }} />
      <span className="size-1 rounded-full" style={{ background: color }} />
      <span className="h-px w-12" style={{ background: `linear-gradient(to left, transparent, ${color})` }} />
    </span>
  );
}
