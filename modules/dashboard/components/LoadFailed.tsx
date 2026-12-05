"use client";

import { cn } from "@/lib/cn";
import { SOFT_BUTTON } from "./RowMenu";

/** A list that failed to load: says so, and offers a retry. Never shown as an empty list. */
export function LoadFailed({ message, retry, onRetry, className }: { message: string; retry: string; onRetry: () => void; className?: string }) {
  return (
    <div role="alert" className={cn("flex flex-col items-center gap-3 px-6 py-8 text-center", className)}>
      <p className="max-w-90 text-sm leading-[1.7] text-muted">{message}</p>
      <button type="button" onClick={onRetry} className={SOFT_BUTTON}>{retry}</button>
    </div>
  );
}
