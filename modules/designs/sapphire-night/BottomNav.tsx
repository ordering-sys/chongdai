"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import type { GuestBarProps } from "../types";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { CrownIcon, FacetIcon, GiftIcon, HourIcon, PendantIcon, PinIcon, ReplyIcon } from "./icons";
import "./Controls.css";

const links = [
  { id: "invitation", km: "ទំព័រដើម", en: "Home", Icon: CrownIcon },
  { id: "sn-schedule", km: "កម្មវិធី", en: "Schedule", Icon: HourIcon },
  { id: "sn-gallery", km: "រូបភាព", en: "Photos", Icon: FacetIcon },
  { id: "sn-venue", km: "ទីតាំង", en: "Venue", Icon: PinIcon },
];

const tab = "relative isolate flex min-h-[52px] min-w-0 flex-1 cursor-pointer touch-manipulation flex-col items-center justify-center gap-1 rounded-full text-[clamp(11px,3vw,13px)] leading-4 font-medium whitespace-nowrap no-underline focus-visible:outline-2 focus-visible:outline-[#fff0c5] motion-safe:transition motion-safe:duration-200 motion-safe:ease-out motion-safe:active:scale-95 active:duration-75 motion-safe:[&>svg]:transition-transform motion-safe:[&>svg]:duration-200 motion-safe:hover:[&>svg]:-translate-y-0.5 motion-safe:focus-visible:[&>svg]:-translate-y-0.5";
const hover = "hover:bg-[#efcc88]/10 hover:text-white focus-visible:bg-[#efcc88]/10 active:bg-[#efcc88]/20";

export function SnBottomNav({ onRsvp, onGift }: GuestBarProps) {
  const [available, setAvailable] = useState(links);
  const [visible, setVisible] = useState("invitation");
  const [destination, setDestination] = useState<string | null>(null);
  const active = destination ?? visible;
  const reduce = useReducedMotion();

  // Keep the indicator on the chosen link while smooth scrolling crosses other sections.
  useEffect(() => {
    if (!destination) return;
    const release = () => setDestination(null);
    let timer = window.setTimeout(release, 350);
    const onScroll = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(release, 150);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", release, { passive: true });
    window.addEventListener("touchmove", release, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", release);
      window.removeEventListener("touchmove", release);
    };
  }, [destination]);

  useEffect(() => {
    const sections = links.flatMap(link => {
      const element = document.getElementById(link.id);
      return element ? [{ link, element }] : [];
    });
    const update = () => {
      const current = sections.findLast(({ element }) => element.getBoundingClientRect().top <= Math.max(84, window.innerHeight * 0.32));
      setVisible(current?.link.id ?? "invitation");
    };
    const frame = requestAnimationFrame(() => {
      setAvailable(sections.map(section => section.link));
      update();
    });
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <nav aria-label="ម៉ឺនុយ · Menu" className="mx-[clamp(6px,2.5vw,14px)] mb-[max(12px,env(safe-area-inset-bottom))] flex items-center rounded-full border border-[#edce8a]/70 bg-[#081932]/95 p-1 text-[#f0e8d9] shadow-[0_6px_24px_#020b2070,inset_0_1px_0_#ffffff24] backdrop-blur-xl supports-[backdrop-filter:blur(1px)]:bg-[#081932]/80 [&_svg]:text-[#ebca88]">
      {available.map(({ id, km, en, Icon }) => (
        <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}
          onClick={(event) => {
            if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) setDestination(id);
          }}
          className={`${tab} ${id === "sn-schedule" ? "max-[359px]:flex-[1.2]" : ""} ${active === id ? "text-[#ffdf9b]" : hover}`}>
          {active === id && (
            <motion.span aria-hidden layoutId={reduce ? undefined : "sn-current"}
              transition={{ type: "spring", stiffness: 380, damping: 38 }}
              className="absolute inset-0 -z-10 rounded-full border border-[#f5d794]/45 bg-[#f5d794]/15">
              <span className="absolute inset-x-[32%] -top-px h-0.5 rounded-full bg-[#ffda88]" />
            </motion.span>
          )}
          <Icon size={22} />
          <span lang="km">{km}</span><span lang="en">{en}</span>
        </a>
      ))}
      {onGift && <button type="button" onClick={onGift} className={`${tab} ${hover}`}>
        <GiftIcon size={22} />
        <span lang="km">ចំណងដៃ</span><span lang="en">Gift</span>
      </button>}
      <button type="button" onClick={onRsvp} className={`${tab} border border-[#ffedbf] bg-linear-to-br from-[#ffe7ae] to-[#d3a24e] text-[#10213c] hover:brightness-105 [&>svg]:text-[#10213c]`}>
        <ReplyIcon size={22} />
        <span lang="km">ឆ្លើយតប</span><span lang="en">RSVP</span>
      </button>
    </nav>
  );
}

/** What a tap will do: the stone in the pendant is lit while the song is heard, and crossed out while it is not. */
export function SnMusicIcon({ playing }: { playing: boolean }) {
  return <PendantIcon playing={playing} size={23} />;
}
