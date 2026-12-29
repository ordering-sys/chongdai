import type { ReactNode } from "react";

/** A print laid on a warm mount and held by two diagonal paper corners. The photograph keeps its own shape and colours. */
export const Mount = ({ children }: { children: ReactNode }) => (
  <span className="ci-mount">{children}<i aria-hidden data-at="tl" /><i aria-hidden data-at="br" /></span>
);
