"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, usePresence } from "motion/react";
import { CloseIcon } from "@/components/ui/Icons";
import { useCloseOnHide } from "@/components/ui/use-close-on-hide";
import { cn } from "@/lib/cn";
import { useSmoothScrollIn } from "@/components/motion/useSmoothScrollIn";
import { getTemplate, templates, type Invitation, type Photo } from "@/lib/mock-data";
import { DevicePreview, DeviceSwitch, type Device } from "./DevicePreview";
import { InvitationCover } from "./InvitationCover";
import type { PreviewTarget } from "./preview-message";

/**
 * The preview's moving part: up from the bottom on phones, a short rise on desktop, and out the same way. It stays
 * until its exit has played. CSS rather than `motion`, because drawing an invitation keeps the browser busy, and a
 * script's animation could be over before its first frame shows.
 */
function PreviewPanel({ className, children }: { className: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isPresent, remove] = usePresence();
  // The browser can close the dialog itself; nothing plays in a closed one.
  useEffect(() => {
    if (!isPresent && !ref.current?.getClientRects().length) remove();
  }, [isPresent, remove]);
  return (
    <div
      ref={ref}
      onAnimationEnd={(e) => {
        if (!isPresent && e.target === e.currentTarget) remove();
      }}
      className={cn(className, isPresent ? "animate-sheet-up lg:animate-rise-in" : "animate-sheet-down lg:animate-drop-out")}
    >
      {children}
    </div>
  );
}

/**
 * Invitation preview for hosts (landing, editor and pay screens).
 * Phones: full screen. Desktop (lg): the invitation in a phone at its real size (390 px wide,
 * as tall as the window allows, up to 844 px), so it reads exactly as guests will see it.
 * `body`: the whole invitation (cover included), scrolled inside the dialog; without it, the cover only.
 * Passed in because components/ can't import the guest module that renders it.
 * `footer`: pinned under the invitation on phones, a panel beside the phone on desktop
 * (e.g. the template's name, price and a "Use this template" button).
 * `devices`: adds a phone / tablet / computer switch above the preview on desktop.
 */
export function PreviewDialog({
  open, onClose, invitation, photos, label, closeLabel, body, footer, devices,
}: {
  devices?: { device: Device; onChange: (device: Device) => void; url: string; target: PreviewTarget };
  open: boolean; onClose: () => void; invitation: Invitation; photos: Photo[]; label: string; closeLabel: string; body?: React.ReactNode; footer?: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    // Closing waits for the exit animation (`onExitComplete` below).
    if (open && !d.open) d.showModal();
  }, [open]);
  useCloseOnHide(ref);
  // The invitation scrolls smoothly, as on the guest page, and the page behind stays still.
  const { ref: scrollRef } = useSmoothScrollIn();
  const { bg, accent } = (getTemplate(invitation.templateId) ?? templates[0]).theme;

  return (
    <dialog
      ref={ref}
      data-leaving={!open || undefined}
      onCancel={(e) => {
        // Escape: let the preview leave first.
        e.preventDefault();
        onClose();
      }}
      onClose={() => open && onClose()}
      // A click on the dimmed area around the preview closes it.
      onClick={(e) => e.target === e.currentTarget && onClose()}
      aria-label={label}
      className="m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-0 max-lg:overflow-hidden backdrop:animate-fade-in backdrop:bg-scrim backdrop:transition-opacity backdrop:duration-200 data-leaving:backdrop:opacity-0 lg:backdrop:backdrop-blur-sm lg:open:flex lg:open:flex-col lg:open:items-center lg:open:justify-center lg:open:gap-4"
    >
      {/* While leaving, it keeps showing what was last open, even once the parent has cleared it. */}
      <AnimatePresence onExitComplete={() => ref.current?.close()}>
      {open && (
        <div key="preview" className="contents">
        {devices && <DeviceSwitch device={devices.device} onChange={devices.onChange} className="hidden bg-white shadow-lift in-data-leaving:animate-fade-out lg:flex" />}
        <PreviewPanel className="relative mx-auto flex h-full max-w-[480px] flex-col lg:mx-0 lg:h-auto lg:max-w-none lg:flex-row lg:items-center lg:gap-10">
          {/* Desktop: a phone with a 390 × 844 screen (shorter when the window is). */}
          {devices && devices.device !== "phone" && (
            <DevicePreview
              key={devices.device}
              device={devices.device}
              invitation={invitation}
              photos={photos}
              url={devices.url}
              target={devices.target}
              label={label}
              className="hidden h-[calc(100dvh-7.5rem)] w-[min(1500px,calc(100vw-11rem))] items-center lg:flex"
            />
          )}
          <div className={cn("relative flex min-h-0 grow flex-col lg:w-102.5 lg:grow-0 lg:rounded-[52px] lg:bg-charcoal lg:p-2.5 lg:shadow-[0_32px_80px_-24px_rgba(0,0,0,0.6)] lg:ring-1 lg:ring-white/15", devices ? "lg:h-[min(864px,calc(100dvh-7.5rem))]" : "lg:h-[min(864px,calc(100dvh-3rem))]", devices && devices.device !== "phone" && "lg:hidden")}>
            {body ? (
              <div
                ref={scrollRef}
                className="light-surface min-h-0 grow overflow-y-auto overscroll-contain [container-type:size] [scrollbar-width:thin] lg:scrollbar-none lg:[clip-path:inset(0_round_42px)]"
                style={{ backgroundColor: bg, scrollbarColor: `${accent} transparent` }}
              >
                {body}
              </div>
            ) : (
              <div className="min-h-0 grow lg:overflow-hidden lg:rounded-[42px] lg:[clip-path:inset(0_round_42px)]"><InvitationCover invitation={invitation} photos={photos} /></div>
            )}
            {/* The phone's camera island. */}
            <span aria-hidden className="pointer-events-none absolute top-5 left-1/2 hidden h-6.5 w-24 -translate-x-1/2 rounded-full bg-black lg:block" />
          </div>
          {footer && (
            <div className="border-t border-line bg-white px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] lg:w-85 lg:rounded-2xl lg:border-0 lg:p-6 lg:shadow-lift">
              {footer}
            </div>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="absolute top-3 left-3 z-10 flex size-11 cursor-pointer items-center justify-center rounded-full bg-charcoal/60 text-white transition-colors hover:bg-charcoal/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold lg:top-0 lg:left-full lg:ml-5 lg:bg-white lg:text-charcoal lg:shadow-card lg:hover:bg-ivory"
          >
            <CloseIcon />
          </button>
        </PreviewPanel>
        </div>
      )}
      </AnimatePresence>
    </dialog>
  );
}
