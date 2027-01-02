"use client";

import { createContext, use, type ComponentType, type ReactNode } from "react";
import type { DesignManifest, LayoutProps } from "./types";

type GuestDesign = { manifest: DesignManifest; Layout: ComponentType<LayoutProps> };

const GuestDesignContext = createContext<GuestDesign | null>(null);

/** What a design's `guest.tsx` exports: its manifest and its page in one piece, loaded together by `guest-designs.tsx`. */
export function guestDesign(manifest: DesignManifest, Layout: ComponentType<LayoutProps>) {
  const design: GuestDesign = { manifest, Layout };
  return function GuestDesignProvider({ children }: { children: ReactNode }) {
    return <GuestDesignContext value={design}>{children}</GuestDesignContext>;
  };
}

/** The one design this guest page loaded. Only inside `WithGuestDesign` (GuestShell puts it there). */
export function useGuestDesign(): GuestDesign {
  const design = use(GuestDesignContext);
  if (!design) throw new Error("useGuestDesign needs WithGuestDesign above it");
  return design;
}

/** The loaded design's invitation page, in the invitation palette and one language at a time (see InvitationBody). */
export function GuestInvitation(props: LayoutProps) {
  const { Layout } = useGuestDesign();
  return <div className="guest-one-lang contents"><div className="invitation-theme contents"><Layout {...props} /></div></div>;
}
