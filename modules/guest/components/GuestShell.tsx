"use client";
/* eslint-disable @next/next/no-img-element -- host-uploaded KHQR image */

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EASE, popIn } from "@/components/motion/Motion";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { Button } from "@/components/ui/Button";
import { CheckIcon, CloseIcon, GiftIcon, MailIcon } from "@/components/ui/Icons";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { cn } from "@/lib/cn";
import { eventType } from "@/lib/event-types";
import { useContent, useLanguage } from "@/lib/i18n";
import { formatNumber } from "@/lib/khmer";
import { saveImage } from "@/lib/save-image";
import type { Invitation, Template } from "@/lib/mock-data";
import { addRsvp, addView, markGuestOpened } from "@/lib/store";
import { defaultPartySize, guestNameEn, guestNameKm, type InvitedGuest } from "@/modules/guest/lib/greeting";
import { guestContent } from "@/modules/guest/content";
import { OPEN_SHEET_EVENT, type GuestSheet } from "@/modules/guest/lib/open-sheet";
import { DoorsOpenContext } from "./reveal";
import { useMusic } from "@/modules/guest/hooks/useMusic";
import { useSmoothScroll } from "@/modules/guest/hooks/useSmoothScroll";
import { inputClass } from "@/components/ui/field";
import { BlossomCanopy, DoorArch, PAVILION_SEAL } from "@/modules/designs/pavilion/art";
import { GildedFrame } from "@/modules/designs/gilded-card/art";
import { getDesign } from "@/modules/designs/registry";

/**
 * `demo`: the built-in sample invitation. Views and RSVPs aren't saved, and a "Sample" pill links home.
 * `openingAnimation`: the "tap to open" screen is the animated doors (Premium) instead of a
 * still cover (Basic). Both need a tap, which also lets the music start.
 */
type Props = {
  invitation: Invitation;
  template: Template;
  demo?: boolean;
  openingAnimation?: boolean;
  /** False once the plan's RSVP limit is reached: the RSVP sheet says replies are closed. */
  rsvpsOpen?: boolean;
  /** Personal link (Premium): greet this guest on the cover, pre-fill and link their RSVP. */
  guest?: InvitedGuest;
  /** The personal link's code, to record when the guest first opens it. */
  guestCode?: string;
  children: React.ReactNode;
};

/** "សូមគោរពអញ្ជើញ … / Dear …" on the cover of a personal link. */
function CoverGreeting({ guest, accent }: { guest: InvitedGuest; accent: string }) {
  return (
    <span className="mb-2 flex flex-col items-center">
      <span lang="km" className="text-xs leading-[1.7] opacity-80">សូមគោរពអញ្ជើញ</span>
      <span lang="km" className="font-moul text-base leading-[1.9]" style={{ color: accent }}>{guestNameKm(guest)}</span>
      <span lang="en" className="font-serif text-sm italic opacity-90">Dear {guestNameEn(guest)}</span>
    </span>
  );
}

/**
 * Interactive layer around the server-rendered invitation: opening doors,
 * music, language toggle, sticky RSVP/Gift bar and their bottom sheets.
 */
export function GuestShell({ invitation: inv, template, demo = false, openingAnimation = true, rsvpsOpen = true, guest, guestCode, children }: Props) {
  const c = useContent(guestContent);
  const [doors, setDoors] = useState<"closed" | "opening" | "gone">("closed");
  // The floating controls step aside while the guest scrolls down (so text never runs under them) and come back on scroll up.
  const [scrollingDown, setScrollingDown] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 8) return;
      setScrollingDown(y > last && y > 80);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const [sheet, setSheet] = useState<"rsvp" | "gift" | null>(null);
  // Lenis-style smooth scrolling, held still behind the doors and under an open sheet.
  useSmoothScroll(doors !== "gone" || sheet !== null);
  // An audio file (built-in song or upload); `broken` (missing file, expired link) hides the button.
  const songUrl = inv.musicUrl && !inv.musicUrl.startsWith("custom:") ? inv.musicUrl : null;
  const music = useMusic(songUrl);
  const playing = music.playing;
  const hasMusic = !!songUrl && !music.broken;
  const hasGift = !!inv.giftQrUrl;

  // Layouts can open the RSVP or gift sheet from their own buttons (e.g. Blush Pavilion's reply page).
  useEffect(() => {
    const onOpen = (e: Event) => {
      const which = (e as CustomEvent<GuestSheet>).detail;
      if (which === "rsvp" || (which === "gift" && hasGift)) setSheet(which);
    };
    window.addEventListener(OPEN_SHEET_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_SHEET_EVENT, onOpen);
  }, [hasGift]);

  // Lock page scroll while the doors cover it.
  useEffect(() => {
    document.documentElement.style.overflow = doors === "gone" ? "" : "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [doors]);

  function openDoors() {
    setDoors("opening");
    // Opening is a user gesture, so browsers allow audio to start here.
    if (hasMusic && !inv.musicMutedDefault) music.play();
    // Doors (Premium) slide for 1 s; the plain cover (Basic) goes at once.
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(() => {
      setDoors("gone");
      // The cover button disappears; move focus to the invitation so it isn't lost.
      requestAnimationFrame(() => document.getElementById("invitation")?.focus());
    }, reduced || !openingAnimation ? 0 : 1000);
    if (!demo) {
      void addView(inv.id);
      if (guestCode) void markGuestOpened(inv.slug, guestCode);
    }
  }

  function toggleMusic() {
    if (playing) music.pause();
    else music.play();
  }

  const opened = doors !== "closed";
  // The design's own look for the action bar and both sheets (manifest `chrome`).
  const chrome = getDesign(template.theme.layout).chrome;
  const navy = chrome?.tone === "navy";

  return (
    <DoorsOpenContext.Provider value={opened}>
    {/* Wide screens: the template's own colour around the column, so the invitation sits on its paper
        (a soft tint of the accent for white templates). Phones never see it. */}
    <div className="min-h-dvh" style={{ background: template.theme.bg.toUpperCase() === "#FFFFFF" ? `${template.theme.accent}14` : template.theme.bg }}>
    <div className={cn("relative mx-auto min-h-dvh max-w-[480px] ring-1 ring-line", navy ? "bg-[#0E1F3A]" : "bg-white")}>
      {/* unslop-anything-ignore focus-removed -- focused by code when the doors open, not by Tab */}
      <main id="invitation" tabIndex={-1} className="outline-none" inert={doors !== "gone"}>{children}</main>

      {/* Sample invitation: a pill back to the landing page (top-left, opposite the controls). */}
      {demo && (
        <motion.a
          href="/"
          className="fixed top-3 left-[max(0.75rem,calc(50vw-240px+0.75rem))] z-20 flex min-h-11 items-center gap-2 rounded-full bg-charcoal/70 py-1.5 pr-3.5 pl-1.5 text-[13px] font-semibold text-white no-underline backdrop-blur-sm"
          inert={doors !== "gone" || scrollingDown}
          initial={false}
          animate={opened && !scrollingDown ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }}
          transition={{ duration: 0.25, ease: EASE, delay: opened && doors === "opening" ? 0.8 : 0 }}
        >
          <span className="rounded-full bg-gold px-2 py-0.5 text-[11px] font-bold text-charcoal">{c.sample}</span>
          {c.sampleCta}
        </motion.a>
      )}

      {/* Top-right controls */}
      <motion.div
        className="fixed top-3 right-[max(0.75rem,calc(50vw-240px+0.75rem))] z-20 flex items-center gap-2"
        inert={doors !== "gone" || scrollingDown}
        initial={false}
        animate={opened && !scrollingDown ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }}
        transition={{ duration: 0.25, ease: EASE, delay: opened && doors === "opening" ? 0.8 : 0 }}
      >
        <LanguageToggle variant="dark" />
        {hasMusic && (
          <motion.button
            type="button"
            onClick={toggleMusic}
            aria-label={playing ? c.musicOff : c.musicOn}
            whileTap={{ scale: 0.9 }}
            className="flex size-11 cursor-pointer items-center justify-center rounded-full bg-charcoal/55 text-white backdrop-blur-sm"
          >
            {playing ? (
              <span aria-hidden className="flex h-3.5 items-end gap-0.5">
                {[0, 0.2, 0.4].map((d) => (
                  <span key={d} className="w-[3px] motion-safe:animate-eq bg-gold-light" style={{ animationDelay: `${d}s` }} />
                ))}
              </span>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M11 5L6 9H2v6h4l5 4zM22 9l-6 6M16 9l6 6" />
              </svg>
            )}
          </motion.button>
        )}
      </motion.div>
      {music.element}

      {/* Sticky action bar: slides up right after the doors open. */}
      <motion.div
        className={cn(
          "fixed inset-x-0 bottom-0 z-20 mx-auto flex max-w-[480px] gap-2.5 border-t px-4 pt-3 pb-[max(1.125rem,env(safe-area-inset-bottom))]",
          navy ? "border-gold bg-[#0E1F3A]/95 backdrop-blur-sm" : "border-line bg-white",
        )}
        inert={doors !== "gone"}
        initial={false}
        animate={{ y: opened ? "0%" : "110%" }}
        transition={{ type: "spring", stiffness: 260, damping: 30, delay: opened ? 0.3 : 0 }}
      >
        {/* Sapphire Night: a gold reply button with navy ink, as on its Canva cover; the gift button outlined in gold. */}
        <Button variant={navy ? "gold" : "primary"} className={cn("min-h-[52px]", hasGift ? "flex-[2]" : "flex-1")} onClick={() => setSheet("rsvp")}>
          <MailIcon size={18} />
          {c.rsvp}
        </Button>
        {hasGift && (navy ? (
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => setSheet("gift")}
            className="flex min-h-[52px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-card border-[1.5px] border-gold bg-[#16305A] px-4 text-[15px] font-semibold text-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <GiftIcon size={18} />
            {c.gift}
          </motion.button>
        ) : (
          <Button variant="gold" className="min-h-[52px] flex-1" onClick={() => setSheet("gift")}>
            <GiftIcon size={18} />
            {c.gift}
          </Button>
        ))}
      </motion.div>

      <RsvpSheet open={sheet === "rsvp"} onClose={() => setSheet((s) => (s === "rsvp" ? null : s))} invitation={inv} demo={demo} rsvpsOpen={rsvpsOpen} guest={guest} onGift={hasGift ? () => setSheet("gift") : undefined} navy={navy} />
      {hasGift && <GiftSheet open={sheet === "gift"} onClose={() => setSheet((s) => (s === "gift" ? null : s))} invitation={inv} navy={navy} QrFrame={chrome?.GiftQrFrame} />}

      {doors !== "gone" &&
        (openingAnimation ? (
          <Doors invitation={inv} template={template} guest={guest} opening={doors === "opening"} onOpen={openDoors} />
        ) : (
          <PlainCover invitation={inv} template={template} guest={guest} onOpen={openDoors} />
        ))}
    </div>
    </div>
    </DoorsOpenContext.Provider>
  );
}

/**
 * Basic plan's "tap to open" screen: still, no doors or motion (the opening animation is
 * Premium). The tap is the user gesture browsers need before music can start.
 */
function PlainCover({ invitation: inv, template, guest, onOpen }: { invitation: Invitation; template: Template; guest?: InvitedGuest; onOpen: () => void }) {
  const c = useContent(guestContent);
  const { bg, fg, accent } = template.theme;
  const last = (s: string) => s.split(" ").at(-1) || s;

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={c.open}
      className="fixed inset-0 z-40 mx-auto flex max-w-[480px] cursor-pointer flex-col items-center justify-center gap-3 p-8 text-center"
      style={{ background: bg, color: fg }}
    >
      <span aria-hidden className="pointer-events-none absolute inset-4 rounded-card border" style={{ borderColor: accent }} />
      {guest && <CoverGreeting guest={guest} accent={accent} />}
      <span lang="km" className="font-moul text-base leading-[1.9]" style={{ color: accent }}>
        {eventType(template.eventType).headingKm}
      </span>
      <span lang="km" className="font-moul text-xl leading-[1.9]">
        {inv.groomKm} &amp; {inv.brideKm}
      </span>
      <span lang="en" className="font-serif text-2xl italic">
        {last(inv.groomEn)} &amp; {last(inv.brideEn)}
      </span>
      <span className="mt-5 flex min-h-11 items-center rounded-full border px-5 text-sm" style={{ borderColor: accent }}>
        <span lang="km">ចុចដើម្បីបើក</span>&nbsp;·&nbsp;<span lang="en">Tap or click to open</span>
      </span>
    </button>
  );
}

function Doors({ invitation: inv, template, guest, opening, onOpen }: { invitation: Invitation; template: Template; guest?: InvitedGuest; opening: boolean; onOpen: () => void }) {
  const c = useContent(guestContent);
  const { bg, fg, accent } = template.theme;
  const initial = (s: string) => (s.split(" ").at(-1) || s).charAt(0).toUpperCase();
  const door = "absolute inset-y-0 w-1/2";
  const doorTransition = { duration: 1, ease: [0.7, 0, 0.3, 1] } as const;
  // Blush Pavilion: ivory doors with gold arches under a blossom canopy, and a gold seal.
  const pavilion = template.theme.layout === "pavilion";
  // Royal Frame: a second ruled line inside each door, echoing the page border.
  const royal = template.theme.layout === "royal-frame";
  // Gilded Card: doors swing open on hinges (3D) instead of sliding, each with a square double rule and flourish.
  const gilded = template.theme.layout === "gilded-card";
  const swing = (side: "left" | "right") =>
    gilded ? { rotateY: opening ? (side === "left" ? -105 : 105) : 0, opacity: opening ? 0.4 : 1 } : { x: opening ? (side === "left" ? "-100%" : "100%") : "0%" };
  const doorBg = (side: "left" | "right") =>
    pavilion ? `linear-gradient(${side === "left" ? 90 : 270}deg, #F9E9E4 0%, #FFF8F3 85%, #F3DCD5 100%)` : bg;

  return (
    <button
      type="button"
      onClick={onOpen}
      disabled={opening}
      aria-label={c.open}
      className={cn("fixed inset-0 z-40 mx-auto block max-w-[480px] cursor-pointer overflow-hidden", gilded && "[perspective:1400px]")}
    >
      <motion.span
        className={cn(door, "left-0 border-r", gilded && "origin-left")}
        style={{ background: doorBg("left"), borderColor: accent }}
        initial={false}
        animate={swing("left")}
        transition={gilded ? { duration: 1.3, ease: [0.6, 0, 0.2, 1], delay: 0.35 } : doorTransition}
      >
        {pavilion ? (
          <DoorArch className="absolute inset-0 size-full" />
        ) : gilded ? (
          <span className="absolute inset-y-1 right-0 left-1"><GildedFrame color={accent} /></span>
        ) : (
          <>
            <span className="absolute inset-y-4 right-2 left-4 rounded-l-card border" style={{ borderColor: accent }} />
            {royal && <span className="absolute inset-y-6 right-3.5 left-6 rounded-l-lg border opacity-70" style={{ borderColor: accent }} />}
          </>
        )}
      </motion.span>
      <motion.span
        className={cn(door, "right-0 border-l", gilded && "origin-right")}
        style={{ background: doorBg("right"), borderColor: accent }}
        initial={false}
        animate={swing("right")}
        transition={gilded ? { duration: 1.3, ease: [0.6, 0, 0.2, 1], delay: 0.35 } : doorTransition}
      >
        {pavilion ? (
          <DoorArch className="absolute inset-0 size-full -scale-x-100" />
        ) : gilded ? (
          <span className="absolute inset-y-1 right-1 left-0"><GildedFrame color={accent} /></span>
        ) : (
          <>
            <span className="absolute inset-y-4 right-4 left-2 rounded-r-card border" style={{ borderColor: accent }} />
            {royal && <span className="absolute inset-y-6 right-6 left-3.5 rounded-r-lg border opacity-70" style={{ borderColor: accent }} />}
          </>
        )}
      </motion.span>
      {pavilion && (
        // Canopy over the door frame; lifts away as the doors open.
        <motion.span
          className="absolute inset-x-0 top-0 block h-[150px]"
          initial={false}
          animate={opening ? { opacity: 0, y: -40 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <BlossomCanopy className="size-full" />
        </motion.span>
      )}
      <motion.span
        className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 text-center"
        style={{ color: fg }}
        // No entrance: the server-rendered doors must be readable before JavaScript loads.
        initial={false}
        animate={opening ? (gilded ? { opacity: 0, scale: 1.25, y: -20 } : { opacity: 0, scale: 0.6 }) : { opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE }}
      >
        {guest && <CoverGreeting guest={guest} accent={accent} />}
        <span lang="km" className="font-moul text-base leading-[1.9]" style={{ color: accent }}>
          {eventType(template.eventType).headingKm}
        </span>
        <span
          className="flex size-24 items-center justify-center rounded-full border-4"
          style={pavilion ? { background: PAVILION_SEAL, borderColor: "rgba(255,255,255,0.35)" } : gilded ? { background: fg, borderColor: accent } : { background: accent, borderColor: "var(--color-gold-light)" }}
        >
          <span lang="en" className="font-serif text-[30px] italic" style={{ color: pavilion ? "var(--color-maroon-dark)" : gilded ? accent : bg }}>
            {initial(inv.groomEn)}&amp;{initial(inv.brideEn)}
          </span>
        </span>
        <span lang="en" className="font-serif text-2xl italic">
          {inv.groomEn.split(" ").at(-1)} &amp; {inv.brideEn.split(" ").at(-1)}
        </span>
        <span className="mt-[18px] rounded-full border px-[18px] py-2 text-sm" style={{ borderColor: accent }}>
          <span lang="km">ចុចដើម្បីបើក</span> · <span lang="en">Tap or click to open</span>
        </span>
      </motion.span>
    </button>
  );
}

const PETALS = Array.from({ length: 12 }, (_, i) => ({
  left: `${(i * 83) % 100}%`,
  duration: `${2.4 + ((i * 7) % 10) / 6}s`,
  delay: `${((i * 5) % 12) / 8}s`,
  color: i % 3 === 0 ? "var(--color-gold)" : i % 3 === 1 ? "var(--color-rose-soft)" : "var(--color-gold-light)",
}));

/** localStorage can throw (private mode, blocked storage); treat that as "not set". */
function readFlag(key: string): boolean {
  try {
    return localStorage.getItem(key) === "1";
  } catch {
    return false;
  }
}

/** Colours of the RSVP and gift sheets: the app's light sheet, or navy and gold (a design's `chrome.tone`). */
const SHEET_LIGHT = {
  body: "text-ink-soft", label: "text-ink-soft", muted: "text-muted", error: "text-maroon",
  input: inputClass,
  yesOn: "border-jade bg-jade-soft text-jade-ink", noOn: "border-maroon bg-rose-soft text-maroon", choiceOff: "border-line-strong bg-white text-charcoal",
  stepper: "border-line-strong bg-white text-maroon",
  notice: "bg-gold-soft text-gold-ink", alert: "bg-rose-soft text-maroon",
  thanksBadge: "bg-gold-soft text-maroon", thanksKm: "text-maroon", quiet: "",
  note: "bg-ivory", save: "bg-maroon text-white hover:bg-maroon-dark",
};
const SHEET_NAVY: typeof SHEET_LIGHT = {
  body: "text-[#F6EBD0]", label: "text-gold-light", muted: "text-[#A9B6CC]", error: "text-[#F2A7A7]",
  input:
    "w-full min-w-0 rounded-card border-[1.5px] border-[#3A5480] bg-[#16305A] text-[#F6EBD0] outline-none transition-[border-color,box-shadow] duration-150 " +
    "placeholder:text-[#7D8BA6] focus:border-gold focus:ring-3 focus:ring-gold/30 aria-invalid:border-[#F2A7A7]",
  yesOn: "border-gold bg-[#24406E] text-gold-light", noOn: "border-gold bg-[#24406E] text-gold-light", choiceOff: "border-[#3A5480] bg-[#16305A] text-[#F6EBD0]",
  stepper: "border-[#3A5480] bg-[#16305A] text-gold-light",
  notice: "border border-gold/40 bg-[#16305A] text-gold-light", alert: "border border-[#F2A7A7]/50 bg-[#16305A] text-[#F2A7A7]",
  thanksBadge: "border border-gold/60 bg-[#16305A] text-gold-light", thanksKm: "text-gold-light",
  quiet: "border-[1.5px] border-gold/60 bg-transparent text-gold-light",
  note: "border border-gold/30 bg-[#16305A] text-[#F6EBD0]", save: "bg-gold text-[#0E1F3A] hover:bg-gold-light",
};

function RsvpSheet({
  open, onClose, invitation: inv, demo, rsvpsOpen, guest, onGift, navy = false,
}: { open: boolean; onClose: () => void; invitation: Invitation; demo: boolean; rsvpsOpen: boolean; guest?: InvitedGuest; onGift?: () => void; navy?: boolean }) {
  const c = useContent(guestContent);
  const t = navy ? SHEET_NAVY : SHEET_LIGHT;
  const { lang } = useLanguage();
  // A personal link pre-fills the guest's own name (they can still change it).
  const [name, setName] = useState(guest?.nameKm ?? "");
  const [attending, setAttending] = useState(true);
  const [party, setParty] = useState(guest ? defaultPartySize(guest) : 2);
  const [message, setMessage] = useState("");
  const [touched, setTouched] = useState(false);
  const [sentName, setSentName] = useState<string | null>(null);
  const nameOk = name.trim().length > 0;

  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState<false | "network" | "busy">(false);
  // The page says whether RSVPs are open; a refused insert (limit hit since the page was cached) closes them too.
  const [closed, setClosed] = useState(!rsvpsOpen);
  // Remembered on this phone only, to stop accidental double replies. Not a security measure.
  // Read only while the sheet is open, which never happens during server rendering.
  const repliedKey = `chongdai:rsvp:${inv.id}`;
  const repliedBefore = open && !demo && readFlag(repliedKey);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (!nameOk) {
      document.getElementById("rsvp-name")?.focus();
      return;
    }
    if (sending) return;
    setSending(true);
    setSendError(false);
    try {
      // The sample shows the thank-you screen without saving anything.
      if (!demo) {
        await addRsvp({
          invitationId: inv.id,
          guestName: name.trim(),
          attending,
          partySize: attending ? party : 1,
          message: message.trim() || null,
          invitedGuestId: guest?.id ?? null,
        });
        try {
          localStorage.setItem(repliedKey, "1");
        } catch {}
      }
      setSentName(name.trim());
    } catch (err) {
      const msg = err instanceof Error ? err.message : "";
      if (msg.includes("rsvp_limit_reached")) setClosed(true);
      else setSendError(msg.includes("rsvp_rate_limited") ? "busy" : "network");
    } finally {
      setSending(false);
    }
  }

  function close() {
    onClose();
    // Reset after the sheet animates away so the next guest on this phone starts fresh.
    if (sentName) setTimeout(() => {
      setSentName(null);
      setName("");
      setMessage("");
      setTouched(false);
    }, 300);
  }

  return (
    <BottomSheet
      open={open}
      onClose={close}
      dialogOnDesktop
      tone={navy ? "navy" : "light"}
      title={sentName ? undefined : closed ? c.rsvpClosedTitle : c.rsvpTitle}
      label={c.thanksLabel}
      closeLabel={c.close}
    >
      {sentName ? (
        <div className="relative flex min-h-[420px] flex-col items-center justify-center gap-2 overflow-hidden text-center" role="status">
          {PETALS.map((p, i) => (
            <svg
              key={i}
              width="18"
              height="18"
              viewBox="0 0 24 24"
              aria-hidden
              className="absolute top-0 motion-safe:animate-petal motion-reduce:hidden"
              style={{ left: p.left, animationDuration: p.duration, animationDelay: p.delay }}
            >
              <path d="M12 2c3 4 3 8 0 12-3-4-3-8 0-12z" fill={p.color} />
            </svg>
          ))}
          <motion.div variants={popIn} initial="hidden" animate="show" className={cn("flex size-[84px] items-center justify-center rounded-full", t.thanksBadge)}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden>
              <path d="M12 3c2 3 2 6 0 9-2-3-2-6 0-9z" />
              <path d="M12 12c3-2 6-2 8 0-3 2-6 2-8 0z" />
              <path d="M12 12c-3-2-6-2-8 0 3 2 6 2 8 0z" />
            </svg>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.4, ease: EASE }} lang="km" className={cn("font-moul text-xl leading-[1.9]", t.thanksKm)}>សូមអរគុណ</motion.div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.4, ease: EASE }} lang="en" className="font-serif text-xl italic">Thank you, {sentName}!</motion.div>
          <p className={cn("max-w-[280px] text-sm", t.muted)}>{attending ? c.thanksYes : c.thanksNo}</p>
          {navy ? (
            <>
              <button type="button" className={cn("mt-2.5 min-h-12 min-w-[200px] cursor-pointer rounded-card px-5 text-[15px] font-semibold", t.quiet)} onClick={close}>{c.backInv}</button>
              {onGift && <Button variant="gold" className="min-w-[200px]" onClick={onGift}>{c.sendGift}</Button>}
            </>
          ) : (
            <>
              <Button variant="secondary" className="mt-2.5 min-w-[200px]" onClick={close}>{c.backInv}</Button>
              {onGift && <Button variant="gold" className="min-w-[200px]" onClick={onGift}>{c.sendGift}</Button>}
            </>
          )}
        </div>
      ) : closed ? (
        <div role="status" className="flex flex-col gap-3 pb-2">
          <p className={cn("text-sm leading-[1.7]", t.body)}>{c.rsvpClosed}</p>
          {navy ? (
            <button type="button" className={cn("min-h-12 w-full cursor-pointer rounded-card px-5 text-[15px] font-semibold", t.quiet)} onClick={close}>{c.backInv}</button>
          ) : (
            <Button variant="secondary" fullWidth onClick={close}>{c.backInv}</Button>
          )}
        </div>
      ) : (
        <form onSubmit={submit} noValidate className="flex flex-col gap-3">
          {repliedBefore && <p className={cn("rounded-card px-3 py-2 text-[13px] leading-[1.7]", t.notice)}>{c.alreadyReplied}</p>}
          <div>
            <label htmlFor="rsvp-name" className={cn("text-[13px] font-semibold", t.label)}>{c.name}</label>
            <input
              id="rsvp-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onBlur={() => setTouched(true)}
              placeholder={c.namePh}
              autoComplete="name"
              maxLength={80}
              required
              aria-invalid={touched && !nameOk}
              aria-describedby={touched && !nameOk ? "rsvp-name-err" : undefined}
              className={cn(t.input, "min-h-[50px] px-3 text-[15px]")}
            />
            {touched && !nameOk && <p id="rsvp-name-err" className={cn("mt-1 text-[13px]", t.error)}>{c.nameRequired}</p>}
          </div>

          <div role="group" aria-label={c.rsvpTitle} className="flex gap-2.5">
            {([true, false] as const).map((yes) => {
              const on = attending === yes;
              return (
                <motion.button
                  key={String(yes)}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setAttending(yes)}
                  whileTap={{ scale: 0.96 }}
                  className={cn(
                    "flex min-h-16 flex-1 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-card border-2 text-[15px] font-bold transition-colors",
                    on ? (yes ? t.yesOn : t.noOn) : t.choiceOff,
                  )}
                >
                  <motion.span animate={on ? { scale: [1, 1.25, 1] } : { scale: 1 }} transition={{ duration: 0.35 }}>
                    {yes ? <CheckIcon size={22} /> : <CloseIcon size={22} />}
                  </motion.span>
                  {yes ? c.yes : c.no}
                </motion.button>
              );
            })}
          </div>

          <AnimatePresence initial={false}>
            {attending && (
              <motion.div
                key="party"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="overflow-hidden"
              >
                <div className="flex items-center justify-between">
                  <span id="party-label" className={cn("text-sm font-semibold", t.body)}>{c.people}</span>
                  <div className="flex items-center gap-3" role="group" aria-labelledby="party-label">
                    <motion.button whileTap={{ scale: 0.9 }} type="button" onClick={() => setParty((n) => Math.max(1, n - 1))} aria-disabled={party <= 1} aria-label={c.fewer} className={cn("size-12 cursor-pointer rounded-card border-[1.5px] text-[22px] aria-disabled:opacity-40", t.stepper)}>−</motion.button>
                    <output aria-live="polite" className="min-w-7 overflow-hidden text-center text-xl font-bold">
                      <motion.span key={party} className="inline-block" initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: "spring", stiffness: 500, damping: 30 }}>
                        {formatNumber(party, lang)}
                      </motion.span>
                    </output>
                    <motion.button whileTap={{ scale: 0.9 }} type="button" onClick={() => setParty((n) => Math.min(10, n + 1))} aria-disabled={party >= 10} aria-label={c.more} className={cn("size-12 cursor-pointer rounded-card border-[1.5px] text-[22px] aria-disabled:opacity-40", t.stepper)}>+</motion.button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div>
            <label htmlFor="rsvp-msg" className={cn("text-[13px] font-semibold", t.label)}>{c.msg}</label>
            <textarea
              id="rsvp-msg"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={c.msgPh}
              rows={3}
              maxLength={500}
              className={cn(t.input, "min-h-[72px] resize-none px-3 py-2.5 text-[15px]")}
            />
          </div>
          {sendError && (
            <p role="alert" className={cn("rounded-card px-3 py-2 text-[13px]", t.alert)}>
              {sendError === "busy" ? c.rsvpBusy : c.sendFailed}
            </p>
          )}
          <Button type="submit" variant={navy ? "gold" : "primary"} fullWidth disabled={sending} className="min-h-[52px]">{sending ? c.sending : c.send}</Button>
        </form>
      )}
    </BottomSheet>
  );
}

function GiftSheet({ open, onClose, invitation: inv, navy = false, QrFrame }: { open: boolean; onClose: () => void; invitation: Invitation; navy?: boolean; QrFrame?: React.ComponentType }) {
  const c = useContent(guestContent);
  const t = navy ? SHEET_NAVY : SHEET_LIGHT;
  return (
    <BottomSheet dialogOnDesktop open={open} onClose={onClose} title={c.giftTitle} closeLabel={c.close} tone={navy ? "navy" : "light"}>
      <div className="flex flex-col items-center gap-2.5">
        {QrFrame ? (
          // The design frames the QR (e.g. Sapphire Night's gold crests round an ivory card).
          <div className="relative mt-14 mb-14">
            <QrFrame />
            <div className="rounded-[14px] bg-ivory p-3 shadow-[0_0_0_2px_rgba(201,162,75,0.9)]">
              <img src={inv.giftQrUrl!} alt={c.qrAlt} className="w-[230px] rounded-[8px]" />
            </div>
          </div>
        ) : (
          <img
            src={inv.giftQrUrl!}
            alt={c.qrAlt}
            className="w-[250px] rounded-[14px] border border-line shadow-[0_4px_16px_rgba(43,43,43,0.08)]"
          />
        )}
        <p className={cn("text-center text-[13px]", t.muted)}>{c.scan}</p>
        {(inv.giftNoteKm || inv.giftNoteEn) && (
          <div className={cn("w-full rounded-card px-3.5 py-2.5 text-center text-sm", t.note)}>
            {inv.giftNoteKm && <div lang="km">{inv.giftNoteKm}</div>}
            {inv.giftNoteEn && <div lang="en" className={cn("text-[13px]", t.muted)}>{inv.giftNoteEn}</div>}
          </div>
        )}
        <button
          type="button"
          onClick={() => void saveImage(inv.giftQrUrl!, `khqr-${inv.slug}`)}
          className={cn("flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-card px-5 text-[15px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold", t.save)}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="M12 3v12M7 10l5 5 5-5M4 21h16" />
          </svg>
          {c.save}
        </button>
        <p className={cn("text-center text-[11px]", t.muted)}>{c.never}</p>
      </div>
    </BottomSheet>
  );
}
