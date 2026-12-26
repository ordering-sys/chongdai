"use client";

import { useContext, useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { rising } from "./rising";

/**
 * A block whose parts come to rest as the guest scrolls, down the page and back up it
 * (./rising.ts). The block itself never moves or remounts, so it can be measured and can hold
 * a map or a clock. Everything simply stands there on the server, without motion, and before
 * the guest has opened it.
 */
export function Settle({ children, className }: { children: ReactNode; className?: string }) {
  const opened = useContext(DoorsOpenContext);
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (ref.current && opened && !reduced) return rising(ref.current);
  }, [opened, reduced]);
  return <div ref={ref} className={className}>{children}</div>;
}
