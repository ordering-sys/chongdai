"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { EASE } from "@/components/motion/Motion";
import { Button } from "@/components/ui/Button";
import { GiftIcon, MailIcon } from "@/components/ui/Icons";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { cn } from "@/lib/cn";
import { useContent } from "@/lib/i18n";
import type { Invitation, Template } from "@/lib/mock-data";
import { addView, markGuestOpened } from "@/lib/store";
import { type InvitedGuest } from "@/modules/guest/lib/greeting";
import { guestContent } from "@/modules/guest/content";
import { OPEN_SHEET_EVENT, type GuestSheet } from "@/modules/guest/lib/open-sheet";
import { SKIP_OPENING_EVENT } from "@/modules/guest/lib/skip-opening";
import { DoorsOpenContext, GuestPageContext } from "./reveal";
import { Doors } from "./opening/Doors";
import { PlainCover } from "./opening/PlainCover";
import { GiftSheet } from "./sheets/GiftSheet";
import { RsvpSheet } from "./sheets/RsvpSheet";
import { sheetScroll } from "./sheets/sheet-theme";
import { useMusic } from "@/modules/guest/hooks/useMusic";
import { useSmoothScroll } from "@/modules/guest/hooks/useSmoothScroll";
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
  useSmoothScroll(doors !== "gone" || sheet !== null, getDesign(template.theme.layout).scroll);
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

  const spec = getDesign(template.theme.layout).doors;
  const sequence = openingAnimation ? spec?.opening : undefined;
  const stopOpening = useRef<() => void>(undefined);
  useEffect(() => () => stopOpening.current?.(), []);
  // Set only while the doors are opening, so a design's "skip" can end it early (skipOpening).
  const finishOpening = useRef<() => void>(undefined);
  useEffect(() => {
    const onSkip = () => finishOpening.current?.();
    window.addEventListener(SKIP_OPENING_EVENT, onSkip);
    return () => window.removeEventListener(SKIP_OPENING_EVENT, onSkip);
  }, []);

  function openDoors() {
    setDoors("opening");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seconds = reduced || !openingAnimation ? 0 : sequence?.total ?? (spec?.hinged ? 2.3 : 1);
    const finish = () => {
      window.clearTimeout(timer);
      finishOpening.current = undefined;
      setDoors("gone");
      // The cover button disappears; move focus to the invitation so it isn't lost.
      requestAnimationFrame(() => document.getElementById("invitation")?.focus());
    };
    const timer = window.setTimeout(finish, seconds * 1000);
    finishOpening.current = finish;
    // Keep both audio starts inside the tap and respect the host's music settings.
    const audible = hasMusic && !inv.musicMutedDefault;
    if (audible) music.play(reduced ? 0 : sequence?.total);
    const stopSound = audible && !reduced ? sequence?.sound?.() : undefined;
    stopOpening.current = () => {
      window.clearTimeout(timer);
      stopSound?.();
    };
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
  const controlsVisible = sequence ? doors === "gone" : opened;
  // Same object between renders, so showing or hiding the controls mid-scroll doesn't redraw the page's form.
  const page = useMemo(() => ({ demo, rsvpsOpen }), [demo, rsvpsOpen]);
  // The design's own look for the action bar and both sheets (manifest `chrome`).
  const chrome = getDesign(template.theme.layout).chrome;
  // A design can keep the floating controls on screen while scrolling (`chrome.pinnedControls`).
  const hideControls = scrollingDown && !chrome?.pinnedControls;
  const navy = chrome?.tone === "navy";
  const sheetLook = chrome?.sheet && { design: template.theme.layout, ...chrome.sheet };

  return (
    <DoorsOpenContext.Provider value={opened}>
    {/* Wide screens: the template's own colour around the column, so the invitation sits on its paper
        (a soft tint of the accent for white templates). Phones never see it. */}
    <div
      className="min-h-dvh"
      style={{
        background: template.theme.bg.toUpperCase() === "#FFFFFF" ? `${template.theme.accent}14` : template.theme.bg,
        // A dark design's own colours for the bar and both sheets (read as --chrome-* by them).
        ...Object.fromEntries(Object.entries(chrome?.palette ?? {}).map(([k, v]) => [`--chrome-${k}`, v])),
        ...{ "--sheet-scroll": sheetScroll(template.theme, navy) },
      }}
    >
    {chrome?.Backdrop && (
      <div aria-hidden className="pointer-events-none fixed inset-0 select-none">
        <chrome.Backdrop />
      </div>
    )}
    <div
      className={cn("guest-one-lang relative mx-auto min-h-dvh max-w-[480px] ring-1", !chrome?.outline && "ring-line", navy ? "bg-[var(--chrome-bg,#0E1F3A)]" : "bg-white")}
      style={chrome?.outline ? ({ "--tw-ring-color": chrome.outline } as React.CSSProperties) : undefined}
    >
      {/* unslop-anything-ignore focus-removed -- focused by code when the doors open, not by Tab */}
      <main id="invitation" tabIndex={-1} className="outline-none" inert={doors !== "gone"}><GuestPageContext.Provider value={page}>{children}</GuestPageContext.Provider></main>

      {/* Sample invitation: a pill back to the landing page (top-left, opposite the controls). */}
      {demo && (
        <motion.a
          href="/"
          className="fixed top-3 left-[max(0.75rem,calc(50vw-240px+0.75rem))] z-20 flex min-h-11 items-center gap-2 rounded-full bg-charcoal/70 py-1.5 pr-3.5 pl-1.5 text-[13px] font-semibold text-white no-underline backdrop-blur-sm"
          inert={doors !== "gone" || hideControls}
          initial={false}
          animate={controlsVisible && !hideControls ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }}
          transition={{ duration: 0.25, ease: EASE, delay: opened && doors === "opening" ? 0.8 : 0 }}
        >
          <span className="rounded-full bg-gold px-2 py-0.5 text-[11px] font-bold text-charcoal">{c.sample}</span>
          {c.sampleCta}
        </motion.a>
      )}

      {/* Top-right controls */}
      <motion.div
        data-guest-controls={template.theme.layout}
        className="fixed top-3 right-[max(0.75rem,calc(50vw-240px+0.75rem))] z-20 flex items-center gap-2"
        inert={doors !== "gone" || hideControls}
        initial={false}
        animate={controlsVisible && !hideControls ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }}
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
            {chrome?.MusicIcon ? (
              <chrome.MusicIcon playing={playing} />
            ) : playing ? (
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

      {/* Sticky action bar: slides up right after the doors open. A design with its own bar (`chrome.Bar`) draws all of it. */}
      <motion.div
        className={cn(
          "fixed inset-x-0 bottom-0 z-20 mx-auto max-w-[480px] select-none",
          chrome?.Bar
            ? ""
            : cn("flex gap-2.5 border-t px-4 pt-3 pb-[max(1.125rem,env(safe-area-inset-bottom))]", navy ? "border-gold bg-[var(--chrome-bg,#0E1F3A)]" : "border-line bg-white"),
        )}
        inert={doors !== "gone"}
        initial={false}
        animate={{ y: controlsVisible ? "0%" : "110%" }}
        transition={{ type: "spring", stiffness: 260, damping: 30, delay: opened && !sequence ? 0.3 : 0 }}
      >
        {chrome?.Bar ? (
          <chrome.Bar invitation={inv} onRsvp={() => setSheet("rsvp")} onGift={hasGift ? () => setSheet("gift") : undefined} />
        ) : (
          <>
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
                className="flex min-h-[52px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-card border-[1.5px] border-gold bg-[var(--chrome-panel,#16305A)] px-4 text-[15px] font-semibold text-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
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
          </>
        )}
      </motion.div>

      <RsvpSheet open={sheet === "rsvp"} onClose={() => setSheet((s) => (s === "rsvp" ? null : s))} invitation={inv} demo={demo} rsvpsOpen={rsvpsOpen} guest={guest} onGift={hasGift ? () => setSheet("gift") : undefined} navy={navy} look={sheetLook} />
      {hasGift && <GiftSheet open={sheet === "gift"} onClose={() => setSheet((s) => (s === "gift" ? null : s))} invitation={inv} navy={navy} QrFrame={chrome?.GiftQrFrame} look={sheetLook} />}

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
