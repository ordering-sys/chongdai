"use client";

import Image from "next/image";
import Link from "next/link";
import { PinIcon } from "@/components/ui/Icons";
import { useToast } from "@/components/ui/Toast";
import { buildIcs, directionsUrl } from "@/modules/guest/lib/calendar";
import { useContent } from "@/lib/i18n";
import type { Invitation } from "@/lib/mock-data";
import { cn } from "@/lib/cn";
import { guestContent } from "@/modules/guest/content";

/** Small client pieces inside the server-rendered invitation (labels follow the KH/EN toggle). */

/**
 * `tone="navy"`: gold outline on navy, for Sapphire Night. A design can give its own
 * look instead: `className` replaces the button's classes and `icon` its icon.
 */
export function AddToCalendar({
  invitation, url, tone = "light", className, icon,
}: { invitation: Invitation; url: string; tone?: "light" | "navy"; className?: string; icon?: React.ReactNode }) {
  const c = useContent(guestContent);
  const { showToast } = useToast();
  function download() {
    const blob = new Blob([buildIcs(invitation, url)], { type: "text/calendar;charset=utf-8" });
    const href = URL.createObjectURL(blob);
    const a = Object.assign(document.createElement("a"), { href, download: `chongdai-${invitation.slug}.ics` });
    a.click();
    // Some browsers start the download asynchronously; revoke afterwards.
    setTimeout(() => URL.revokeObjectURL(href), 1000);
    showToast(c.calDone);
  }
  return (
    <button
      type="button"
      onClick={download}
      className={
        className ??
        cn(
          "mx-auto mt-3.5 flex min-h-11 cursor-pointer items-center gap-2 rounded-card border-[1.5px] px-5 text-[13px] font-semibold",
          tone === "navy" ? "border-gold/70 bg-transparent text-gold-light hover:bg-white/5" : "border-maroon bg-white text-maroon hover:bg-sand-light",
        )
      }
    >
      {icon ?? (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M3 10h18M8 3v4M16 3v4M12 13v5M9.5 15.5h5" />
        </svg>
      )}
      {c.cal}
    </button>
  );
}

/** A design can give its own look: `className` replaces the link's classes and `icon` its pin. */
export function DirectionsLink({
  invitation, tone = "light", className, icon,
}: { invitation: Invitation; tone?: "light" | "navy" | "gold"; className?: string; icon?: React.ReactNode }) {
  const c = useContent(guestContent);
  return (
    <a
      href={directionsUrl(invitation)}
      target="_blank"
      rel="noreferrer"
      className={className ?? cn(
        "mt-2.5 flex min-h-[46px] items-center justify-center gap-2 px-5 text-[15px] font-semibold no-underline",
        tone === "gold" ? "" : "rounded-card",
        tone === "navy" ? "bg-[var(--chrome-bg,#0E1F3A)] text-gold-light hover:bg-[var(--chrome-panel,#16305A)]" : tone === "gold" ? "rounded-full bg-gold text-[var(--chrome-bg,#0E1F3A)] hover:brightness-105" : "bg-maroon text-white hover:bg-maroon-dark",
      )}
    >
      {icon ?? <PinIcon size={18} />}
      {c.directions}
    </a>
  );
}

export function MadeWith({ tone = "light" }: { tone?: "light" | "dark" }) {
  const c = useContent(guestContent);
  return (
    <div className={cn("flex items-center justify-center gap-1.5 px-4 pt-[22px] pb-2 text-xs", tone === "dark" ? "text-white/60" : "text-muted")}>
      {c.madeWith}
      <Link href="/" aria-label="ចងដៃ Chongdai" className="flex min-h-11 items-center">
        <Image src={tone === "dark" ? "/brand/logo-horizontal-on-dark.svg" : "/brand/logo-horizontal-on-light.svg"} alt="" width={384} height={136} unoptimized className="h-8 w-auto" />
      </Link>
    </div>
  );
}
