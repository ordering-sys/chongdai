import { cn } from "@/lib/cn";
import { KbachCorners } from "@/components/invitation/Kbach";

/**
 * Artwork for the "royal-frame" layout: a double ruled border in the template
 * accent with kbach corners, laid over a `relative` box (the whole guest page,
 * a thumbnail or the opening doors). Decorative only (aria-hidden).
 */
export function RoyalFrame({ color, className, tight }: { color: string; className?: string; tight?: boolean }) {
  return (
    <span aria-hidden className={cn("pointer-events-none absolute", tight ? "inset-1.5" : "inset-2.5", className)}>
      <span className="absolute inset-0 rounded-[14px] border-[1.5px]" style={{ borderColor: color }} />
      <span className={cn("absolute rounded-[10px] border opacity-70", tight ? "inset-1" : "inset-1.5")} style={{ borderColor: color }} />
      {!tight && <KbachCorners color={color} />}
    </span>
  );
}

/** A small diamond-and-lines rule, the Royal Frame section separator. */
export function RoyalRule({ color, className }: { color: string; className?: string }) {
  return (
    <span aria-hidden className={cn("flex items-center justify-center gap-2", className)}>
      <span className="h-px w-14" style={{ background: `linear-gradient(to right, transparent, ${color})` }} />
      <span className="size-2 rotate-45 border" style={{ borderColor: color }} />
      <span className="size-1.5 rotate-45" style={{ background: color }} />
      <span className="size-2 rotate-45 border" style={{ borderColor: color }} />
      <span className="h-px w-14" style={{ background: `linear-gradient(to left, transparent, ${color})` }} />
    </span>
  );
}
