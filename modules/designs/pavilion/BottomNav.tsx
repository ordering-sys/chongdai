"use client";

import { useEffect, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/cn";
import type { GuestBarProps } from "../types";
import { PAVILION_BLUSH } from "./art";
import { PvGiftIcon, PvHomeIcon, PvLetterIcon, PvProgrammeIcon, PvVenueIcon } from "./icons";
import { PV_PART } from "./ids";


type Spot = "home" | "schedule" | "venue";

/**
 * Blush Pavilion's bottom bar: a small menu, as on a wedding website. Home,
 * Programme and Venue glide to their part (links, so Lenis scrolls them
 * smoothly and they work without it); Gift and RSVP open the shell's sheets.
 * RSVP is the one maroon button. A gold dot marks the part on screen.
 */
export function PvBottomNav({ invitation, onRsvp, onGift }: GuestBarProps) {
  const here = useSpot(invitation.schedule.length > 0);
  return (
    <nav
      aria-label="ម៉ឺនុយ · Menu"
      className="pv-theme border-t border-pv-gold/70 px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-6px_18px_rgba(126,44,65,0.08)]"
      style={{ background: `linear-gradient(to bottom, #FFF8F3, ${PAVILION_BLUSH})` }}
    >
      <ul className="flex items-stretch">
        <Tab href="#top" active={here === "home"} icon={<PvHomeIcon />} km="ទំព័រដើម" en="Home" />
        {invitation.schedule.length > 0 && (
          <Tab href={`#${PV_PART.schedule}`} active={here === "schedule"} icon={<PvProgrammeIcon />} km="កម្មវិធី" en="Programme" />
        )}
        <Tab href={`#${PV_PART.venue}`} active={here === "venue"} icon={<PvVenueIcon />} km="ទីកន្លែង" en="Venue" />
        {onGift && <Tab onClick={onGift} icon={<PvGiftIcon />} km="ចំណងដៃ" en="Gift" />}
        <li className="flex flex-1 items-center justify-center px-0.5">
          <motion.button
            type="button"
            onClick={onRsvp}
            whileTap={{ scale: 0.94 }}
            className="flex min-h-[52px] w-full max-w-[96px] cursor-pointer flex-col items-center justify-center rounded-xl bg-pv-rose px-1 text-white shadow-[0_4px_12px_rgba(126,44,65,0.3)] hover:bg-pv-rose-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pv-gold"
          >
            <PvLetterIcon size={20} />
            <span lang="km" className="text-[11px] leading-[1.6] font-semibold">ឆ្លើយតប</span>
            <span lang="en" className="-mt-0.5 text-[9px] leading-none tracking-wide opacity-85 [html[lang=en]_&]:mt-1 [html[lang=en]_&]:text-[11px] [html[lang=en]_&]:font-semibold [html[lang=en]_&]:opacity-100">RSVP</span>
          </motion.button>
        </li>
      </ul>
    </nav>
  );
}

function Tab({ href, onClick, active = false, icon, km, en }: { href?: string; onClick?: () => void; active?: boolean; icon: ReactNode; km: string; en: string }) {
  const body = (
    <>
      <span className="relative">
        {icon}
        <span
          aria-hidden
          className={cn(
            "absolute -top-1 -right-1.5 size-1.5 rounded-full bg-pv-gold-deep transition-[opacity,scale] duration-300",
            active ? "scale-100 opacity-100" : "scale-0 opacity-0",
          )}
        />
      </span>
      <span lang="km" className="mt-0.5 text-[11px] leading-[1.6] font-semibold">{km}</span>
      <span lang="en" className="-mt-0.5 text-[9px] leading-none tracking-wide text-pv-ink-soft [html[lang=en]_&]:mt-1 [html[lang=en]_&]:text-[11px] [html[lang=en]_&]:font-semibold [html[lang=en]_&]:text-current">{en}</span>
    </>
  );
  const cls = cn(
    "flex min-h-[52px] w-full cursor-pointer flex-col items-center justify-center rounded-xl px-0.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pv-gold",
    active ? "text-pv-rose" : "text-pv-rose/70 hover:text-pv-rose",
  );
  return (
    <li className="flex flex-1">
      {href ? (
        <a href={href} aria-current={active ? "location" : undefined} className={cls}>{body}</a>
      ) : (
        <button type="button" onClick={onClick} className={cls}>{body}</button>
      )}
    </li>
  );
}

/** A small pavilion arch: the home of the page. */
/** Which part is on screen: the last one whose top has passed 40% of the window. */
function useSpot(hasSchedule: boolean): Spot {
  const [spot, setSpot] = useState<Spot>("home");
  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const line = window.innerHeight * 0.4;
      const past = (id: string) => {
        const el = document.getElementById(id);
        return !!el && el.getBoundingClientRect().top <= line;
      };
      setSpot(past(PV_PART.venue) ? "venue" : hasSchedule && past(PV_PART.schedule) ? "schedule" : "home");
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [hasSchedule]);
  return spot;
}
