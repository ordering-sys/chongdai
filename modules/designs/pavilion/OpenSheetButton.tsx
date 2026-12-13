"use client";

import type { ReactNode } from "react";
import { openGuestSheet, type GuestSheet } from "@/modules/guest/lib/open-sheet";

/** A button inside the invitation that opens the shell's RSVP or gift sheet. */
export function OpenSheetButton({ which, className, label, children }: { which: GuestSheet; className?: string; label?: string; children: ReactNode }) {
  return (
    <button type="button" aria-label={label} onClick={() => openGuestSheet(which)} className={className}>
      {children}
    </button>
  );
}
