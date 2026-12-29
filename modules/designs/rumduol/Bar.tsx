"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { getTemplate, templates } from "@/lib/mock-data";
import type { GuestBarProps } from "../types";
import { BasketIcon, BlindIcon, FluteIcon, KnotIcon, PinIcon, ReplyIcon, RollerIcon } from "./icons";
import { ART, themeVars } from "./palette";
import "./scene.css";
import "./Controls.css";

/** `id`: the heading each tab goes to. A part the host left empty has no heading, so it gets no tab. In the order of the page, so the plate always goes one way. */
const links = [
  { id: "invitation", km: "ទំព័រដើម", en: "Home", Icon: RollerIcon },
  { id: "rd-schedule", km: "កម្មវិធី", en: "Schedule", Icon: KnotIcon },
  { id: "rd-gallery", km: "រូបភាព", en: "Photos", Icon: BlindIcon },
  { id: "rd-venue", km: "ទីតាំង", en: "Venue", Icon: PinIcon },
];

/** The two parts of Good to Know. The plate rests on RSVP, then on Gift, while they are read and to the end of the page; a tap on these tabs opens the sheet. */
const guide = ["rd-reply", "rd-gift"];

/**
 * The tab bar: a slip of pale palm paper. A honey-coloured plate tied with one small knot slides to the part being read; the reply and the gift open their sheets.
 */
export function RumduolBar({ invitation, onRsvp, onGift }: GuestBarProps) {
  const bar = useRef<HTMLElement>(null);
  const [available, setAvailable] = useState(links);
  const [visible, setVisible] = useState("invitation");
  const [destination, setDestination] = useState<string | null>(null);
  const active = destination ?? visible;
  const tabs = available.length + (onGift ? 2 : 1), order = [...available.map(({ id }) => id), ...(onGift ? guide : guide.slice(0, 1))], at = Math.max(0, order.indexOf(active));

  // The plate stays on the chosen tab while the page glides past the parts between. Photographs that load
  // on the way make the page longer, so the glide is aimed at the heading again whenever that happens. A slow phone
  // can stand still for a few hundred ms in the middle of it, so it has only ended after half a second of rest.
  useEffect(() => {
    if (!destination) return;
    const over = new AbortController(), passive = { passive: true, signal: over.signal };
    const release = () => setDestination(null);
    let timer = window.setTimeout(release, 700), long = 0;
    const page = document.getElementById("invitation");
    const longer = new ResizeObserver(() => {
      const now = page?.offsetHeight ?? 0;
      if (long && now !== long) bar.current?.querySelector<HTMLElement>("[aria-current]")?.click();
      long = now;
    });
    if (page) longer.observe(page);
    window.addEventListener("scroll", () => { window.clearTimeout(timer); timer = window.setTimeout(release, 500); }, passive);
    window.addEventListener("wheel", release, passive);
    window.addEventListener("touchmove", release, passive);
    return () => { window.clearTimeout(timer); over.abort(); longer.disconnect(); };
  }, [destination]);

  useEffect(() => {
    const parts = [...links.map(({ id }) => id), ...guide].flatMap((id) => { const el = document.getElementById(id); return el ? [{ id, el }] : []; });
    const over = new AbortController(), options = { passive: true, signal: over.signal };
    const update = () => setVisible(parts.findLast(({ id, el }) => el.getBoundingClientRect().top <= Math.max(110, window.innerHeight * (guide.includes(id) ? 0.62 : 0.36)))?.id ?? "invitation");
    const first = requestAnimationFrame(() => {
      setAvailable(links.filter(({ id }) => parts.some((p) => p.id === id)));
      update();
    });
    window.addEventListener("scroll", update, options);
    window.addEventListener("resize", update, options);
    return () => { cancelAnimationFrame(first); over.abort(); };
  }, []);

  const go = (e: MouseEvent, id: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    setDestination(id);
    // Lenis glides there by itself (it hears the click at the window). The browser's own jump would race it and can leave the page halfway.
    if (document.documentElement.classList.contains("lenis")) e.preventDefault();
  };

  return (
    <nav ref={bar} aria-label="ម៉ឺនុយ · Menu" className="rd-bar" style={themeVars((getTemplate(invitation.templateId) ?? templates[0]).theme)}>
      {/* Slid by CSS in one step: motion would rewrite its style on every frame, which restyles the whole page (see README, Movement). */}
      <span aria-hidden className="rd-tab-plate" style={{ "--tabs": tabs, "--at": at } as CSSProperties} />
      {available.map(({ id, km, en, Icon }) => (
        <a
          key={id}
          href={`#${id}`}
          aria-current={active === id ? "location" : undefined}
          onClick={(e) => go(e, id)}
          className="rd-tab"
        >
          <Icon size={22} />
          <span lang="km">{km}</span><span lang="en">{en}</span>
        </a>
      ))}
      <button type="button" data-tab="reply" data-here={active === "rd-reply" || undefined} onClick={onRsvp} className="rd-tab rd-tab-reply"><ReplyIcon size={22} /><span lang="km">ឆ្លើយតប</span><span lang="en">RSVP</span></button>
      {onGift && <button type="button" data-tab="gift" data-here={active === "rd-gift" || undefined} onClick={onGift} className="rd-tab"><BasketIcon size={22} /><span lang="km">ចំណងដៃ</span><span lang="en">Gift</span></button>}
      <span aria-hidden className="rd-tab-plate rd-tab-tie" style={{ "--tabs": tabs, "--at": at } as CSSProperties}><img src={ART.knot} width={150} height={150} alt="" /></span>
    </nav>
  );
}

/** The music button: a bamboo flute, struck through while it is off. */
export const RumduolMusicIcon = ({ playing }: { playing: boolean }) => <FluteIcon size={22} off={!playing} />;
