/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { cn } from "@/lib/cn";
import { ART } from "./palette";

/** The four corners, each the same carved kbach piece, mirrored. */
const CORNERS = ["-scale-100 right-0 bottom-0", "-scale-x-100 top-0 right-0", "-scale-y-100 bottom-0 left-0", "top-0 left-0"] as const;

/**
 * The double kbach border, laid over a `relative` box (the whole invitation, a door leaf or a
 * thumbnail): two fine lines in the template's accent with carved gold kbach in the corners.
 * The corners keep their size whatever the box is, so nothing carved is ever stretched.
 */
export function RoyalFrame({ color, className, corner = "clamp(50px, 15cqw, 92px)" }: { color: string; className?: string; /** Size of the carved corners; null leaves them out. */ corner?: string | null }) {
  return (
    <span aria-hidden className={cn("pointer-events-none absolute", className ?? "inset-2")}>
      <span className="absolute inset-0 border-[1.5px]" style={{ borderColor: color }} />
      <span className="absolute inset-[5px] border opacity-70" style={{ borderColor: color }} />
      {corner && CORNERS.map((at) => <img key={at} src={ART.kbach} width={400} height={400} alt="" className={cn("absolute h-auto max-w-none", at)} style={{ width: corner }} />)}
    </span>
  );
}

/** A small diamond-and-lines rule, the Royal Frame section separator. `wide`: its lines run as far as the box lets them. */
export function RoyalRule({ color, className, wide }: { color: string; className?: string; wide?: boolean }) {
  const line = wide ? "h-px flex-1" : "h-px w-14";
  return (
    <span aria-hidden className={cn("flex items-center justify-center gap-2", className)}>
      <span className={line} style={{ background: `linear-gradient(to right, transparent, ${color})` }} />
      <span className="size-2 rotate-45 border" style={{ borderColor: color }} />
      <span className="size-1.5 rotate-45" style={{ background: color }} />
      <span className="size-2 rotate-45 border" style={{ borderColor: color }} />
      <span className={line} style={{ background: `linear-gradient(to left, transparent, ${color})` }} />
    </span>
  );
}
