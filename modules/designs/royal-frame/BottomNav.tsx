"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import type { GuestBarProps } from "../types";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { ArchIcon, GiftIcon, PinIcon, ProgrammeIcon, ReplyIcon, SongIcon, TurnIcon } from "./icons";
import "./Controls.css";

const links = [
  { id: "invitation", km: "ទំព័រដើម", en: "Home", Icon: ArchIcon },
  { id: "rf-schedule", km: "កម្មវិធី", en: "Schedule", Icon: ProgrammeIcon },
  { id: "rf-gallery", km: "រូបភាព", en: "Photos", Icon: TurnIcon },
  { id: "rf-venue", km: "ទីតាំង", en: "Venue", Icon: PinIcon },
];

const tab = "relative isolate flex min-h-[52px] min-w-0 flex-1 cursor-pointer touch-manipulation flex-col items-center justify-center gap-1 rounded-full text-[clamp(11px,3vw,13px)] leading-4 font-medium whitespace-nowrap no-underline focus-visible:outline-2 focus-visible:outline-[#7A1F2B] motion-safe:transition motion-safe:duration-200 motion-safe:ease-out motion-safe:active:scale-95 active:duration-75 motion-safe:[&>svg]:transition-transform motion-safe:[&>svg]:duration-200 motion-safe:hover:[&>svg]:-translate-y-0.5 motion-safe:focus-visible:[&>svg]:-translate-y-0.5";
const hover = "hover:bg-[#7A1F2B]/8 focus-visible:bg-[#7A1F2B]/8 active:bg-[#7A1F2B]/16";

export function RfBottomNav({ onRsvp, onGift }: GuestBarProps) {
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
    <nav aria-label="ម៉ឺនុយ · Menu" className="mx-[clamp(6px,2.5vw,14px)] mb-[max(12px,env(safe-area-inset-bottom))] flex items-center rounded-full border border-[#C9A24B]/70 bg-[#FFFBF4]/95 p-1 text-[#2B2B2B] shadow-[0_6px_22px_rgb(84_64_18/18%),inset_0_1px_0_#fff] backdrop-blur-lg [&_svg]:text-[#7A1F2B]">
      {available.map(({ id, km, en, Icon }) => (
        <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}
          onClick={(event) => {
            if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) setDestination(id);
          }}
          className={`${tab} ${id === "rf-schedule" ? "max-[359px]:flex-[1.2]" : ""} ${active === id ? "text-[#7A1F2B]" : hover}`}>
          {active === id && (
            <motion.span aria-hidden layoutId={reduce ? undefined : "rf-current"}
              transition={{ type: "spring", stiffness: 380, damping: 38 }}
              className="absolute inset-0 -z-10 rounded-full border border-[#C9A24B]/60 bg-[#F3E2DC]/70">
              <span className="absolute inset-x-[32%] -top-px h-0.5 rounded-full bg-[#7A1F2B]" />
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
      <button type="button" onClick={onRsvp} className={`${tab} border border-[#7A1F2B] bg-[#7A1F2B] text-white hover:bg-[#651722] [&>svg]:text-white`}>
        <ReplyIcon size={22} />
        <span lang="km">ឆ្លើយតប</span><span lang="en">RSVP</span>
      </button>
    </nav>
  );
}

/** What a tap will do: the note stands in its ring while the song is heard, and is crossed out while it is not. */
export function RfMusicIcon({ playing }: { playing: boolean }) {
  return <SongIcon playing={playing} size={23} />;
}
