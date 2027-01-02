"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { getTemplate, templates } from "@/lib/mock-data";
import type { GuestBarProps } from "../types";
import { BasketIcon, SlipIcon, ParcelIcon, MarkerIcon, PrintIcon } from "./icons";
import { themeVars } from "./palette";
import "./scene.css";
import "./Controls.css";

/** `id`: the heading each tab goes to. A part the host left empty has no heading, so it gets no tab. In the order of the page, so the marker always goes one way. */
const links = [
  { id: "invitation", km: "ទំព័រដើម", en: "Home", Icon: BasketIcon },
  { id: "bs-gallery", km: "រូបភាព", en: "Photos", Icon: PrintIcon },
  { id: "bs-venue", km: "ទីតាំង", en: "Venue", Icon: MarkerIcon },
];

/** The two parts of Good to Know, in the page's order. The marker rests on RSVP, then on Gift, while they are read and to the end of the page; a tap on these tabs opens the sheet. */
const guide = ["bs-reply", "bs-gift"];

/**
 * A slim strip of canvas binding with one line of topstitching. The part being read has a short stitched underline,
 * as wide as its label. The reply and the gift open their sheets. A part the host left empty has no tab.
 */
export function BalloonSkyBar({ invitation, onRsvp, onGift }: GuestBarProps) {
  const bar = useRef<HTMLElement>(null);
  const [available, setAvailable] = useState(links);
  const [visible, setVisible] = useState("invitation");
  const [destination, setDestination] = useState<string | null>(null);
  const active = destination ?? visible;

  // The marker stays on the chosen tab while the page glides past the parts between. Photographs that load
  // on the way make the page longer, so the glide is aimed at the heading again whenever that happens.
  useEffect(() => {
    if (!destination) return;
    const over = new AbortController(),
      passive = { passive: true, signal: over.signal };
    const release = () => setDestination(null);
    let timer = window.setTimeout(release, 350),
      long = 0;
    const page = document.getElementById("invitation");
    const longer = new ResizeObserver(() => {
      const now = page?.offsetHeight ?? 0;
      if (long && now !== long) bar.current?.querySelector<HTMLElement>("[aria-current]")?.click();
      long = now;
    });
    if (page) longer.observe(page);
    window.addEventListener(
      "scroll",
      () => {
        window.clearTimeout(timer);
        timer = window.setTimeout(release, 150);
      },
      passive,
    );
    window.addEventListener("wheel", release, passive);
    window.addEventListener("touchmove", release, passive);
    return () => {
      window.clearTimeout(timer);
      over.abort();
      longer.disconnect();
    };
  }, [destination]);

  useEffect(() => {
    const parts = [...links.map(({ id }) => id), ...guide].flatMap((id) => {
      const el = document.getElementById(id);
      return el ? [{ id, el }] : [];
    });
    const over = new AbortController(),
      options = { passive: true, signal: over.signal };
    const line = (id: string) =>
      window.innerHeight * (id === "bs-gift" && beside() ? 0.3 : guide.includes(id) ? 0.62 : 0.4);
    // On a wide screen the two parts of the guide stand side by side: the gift then has its turn a little later.
    const beside = () => {
      const [a, b] = guide.map((id) => parts.find((p) => p.id === id)?.el.getBoundingClientRect().top);
      return a !== undefined && b !== undefined && Math.abs(a - b) < 8;
    };
    const update = () =>
      setVisible(
        parts.findLast(({ id, el }) => el.getBoundingClientRect().top <= Math.max(110, line(id)))?.id ?? "invitation",
      );
    const first = requestAnimationFrame(() => {
      setAvailable(links.filter(({ id }) => parts.some((p) => p.id === id)));
      update();
    });
    window.addEventListener("scroll", update, options);
    window.addEventListener("resize", update, options);
    return () => {
      cancelAnimationFrame(first);
      over.abort();
    };
  }, []);

  const go = (e: MouseEvent, id: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    setDestination(id);
    // Lenis glides there by itself (it hears the click at the window). The browser's own jump would race it and can leave the page halfway.
    if (document.documentElement.classList.contains("lenis")) e.preventDefault();
  };

  return (
    <nav
      ref={bar}
      aria-label="ម៉ឺនុយ · Menu"
      className="bs-bar"
      style={themeVars((getTemplate(invitation.templateId) ?? templates[0]).theme)}
    >
      {available.map(({ id, km, en, Icon }) => (
        <a
          key={id}
          href={`#${id}`}
          aria-current={active === id ? "location" : undefined}
          onClick={(e) => go(e, id)}
          className="bs-tab"
        >
          <Icon size={22} />
          <span className="bs-tab-name">
            <span lang="km">{km}</span>
            <span lang="en">{en}</span>
          </span>
        </a>
      ))}
      <button
        type="button"
        data-tab="reply"
        data-here={active === "bs-reply" || undefined}
        onClick={onRsvp}
        className="bs-tab bs-tab-reply"
      >
        <SlipIcon size={22} />
        <span className="bs-tab-name">
          <span lang="km">ឆ្លើយតប</span>
          <span lang="en">RSVP</span>
        </span>
      </button>
      {onGift && (
        <button
          type="button"
          data-tab="gift"
          data-here={active === "bs-gift" || undefined}
          onClick={onGift}
          className="bs-tab"
        >
          <ParcelIcon size={22} />
          <span className="bs-tab-name">
            <span lang="km">ចំណងដៃ</span>
            <span lang="en">Gift</span>
          </span>
        </button>
      )}
    </nav>
  );
}
