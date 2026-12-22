"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { ClockIcon, GiftIcon, HeartIcon, ImageIcon, MailIcon, PinIcon } from "@/components/ui/Icons";
import type { GuestBarProps } from "../types";
import { AdLotus } from "./art";
import "./BottomNav.css";

const sections = [
  { id: "invitation", km: "ទំព័រដើម", en: "Home", Icon: HeartIcon },
  { id: "ad-schedule", km: "កម្មវិធី", en: "Schedule", Icon: ClockIcon },
  { id: "ad-gallery", km: "រូបភាព", en: "Photos", Icon: ImageIcon },
  { id: "ad-venue", km: "ទីតាំង", en: "Venue", Icon: PinIcon },
];

const item = "relative flex min-h-16 min-w-0 flex-1 cursor-pointer flex-col items-center justify-center gap-1 text-[clamp(10px,3vw,13px)] leading-5 no-underline focus-visible:outline-2 focus-visible:outline-offset-[-3px]";

export function DuskBottomNav({ onRsvp, onGift }: GuestBarProps) {
  const [links, setLinks] = useState(sections);
  const [current, setCurrent] = useState("invitation");
  const reduce = useReducedMotion();

  useEffect(() => {
    const targets = sections.flatMap(link => {
      const node = document.getElementById(link.id);
      return node ? [{ link, node }] : [];
    });
    const update = () => {
      const active = targets.findLast(({ node }) => node.getBoundingClientRect().top <= Math.max(90, innerHeight / 3));
      setCurrent(active?.link.id ?? "invitation");
    };
    const frame = requestAnimationFrame(() => {
      setLinks(targets.map(({ link }) => link));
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
    <nav aria-label="ម៉ឺនុយ · Menu" className="ad-nav flex px-1 pb-[env(safe-area-inset-bottom)]">
      {links.map(({ id, km, en, Icon }) => (
        <a key={id} href={`#${id}`} aria-current={current === id ? "location" : undefined}
          className={item}>
          {current === id && (
            <motion.span aria-hidden layoutId={reduce ? undefined : "ad-sunset"}
              transition={{ duration: reduce ? 0 : .38, ease: [.22, 1, .36, 1] }}
              className="ad-nav-marker">
              <AdLotus className="w-8" />
            </motion.span>
          )}
          <Icon size={19} />
          <span lang="km">{km}</span><span lang="en">{en}</span>
        </a>
      ))}
      {onGift && <button type="button" className={item} onClick={onGift}>
        <GiftIcon size={19} /><span lang="km">ចំណងដៃ</span><span lang="en">Gift</span>
      </button>}
      <button type="button" className={`${item} text-[#ffd9a5]`} onClick={onRsvp}>
        <MailIcon size={19} /><span lang="km">ឆ្លើយតប</span><span lang="en">RSVP</span>
      </button>
    </nav>
  );
}
