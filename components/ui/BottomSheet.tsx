"use client";

import { motion, useAnimate } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { useEffect, useId, useRef } from "react";
import { cn } from "@/lib/cn";
import { useCloseOnHide } from "./use-close-on-hide";

type BottomSheetProps = {
  open: boolean;
  onClose: () => void;
  title?: React.ReactNode;
  /** Accessible name when there's no visible title. */
  label?: string;
  /** Accessible label for the close button, in the page's language. */
  closeLabel?: string;
  children: React.ReactNode;
  className?: string;
  /**
   * From tablet width (`sm`, 640 px) up, show a centred modal that fades in, instead of a
   * sheet sliding up from the bottom. Phones always get the sheet. Used for host forms.
   */
  dialogOnDesktop?: boolean;
  /**
   * Panel colours. "light" (default) is the app's white sheet. "navy" is for dark
   * invitation templates (Sapphire Night): navy panel, gold title and close button.
   */
  tone?: "light" | "navy";
  /** Sets `data-design` on the panel, so an invitation design's own stylesheet can restyle the sheet. */
  design?: string;
  /** Drawn first inside the panel, behind the content (an invitation design's ornaments). */
  decor?: React.ReactNode;
  /** Replaces the close button's cross. */
  closeIcon?: React.ReactNode;
};

/** Must match Tailwind's `sm` breakpoint used in the classes below. */
const MODAL_QUERY = "(min-width: 640px)";

/**
 * Modal sheet that slides up from the bottom. Built on <dialog> so focus
 * trapping, Escape-to-close and the top layer come from the browser.
 * The panel springs in, and slides back down before the dialog closes.
 */
export function BottomSheet({
  open, onClose, title, label, closeLabel = "Close", children, className, dialogOnDesktop = false, tone = "light", design, decor, closeIcon,
}: BottomSheetProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const [panel, animate] = useAnimate<HTMLDivElement>();
  const reduced = useReducedMotion();
  // dialog.close() fires "close" later, as a task. Only report closes while we still think we're open,
  // so switching from one sheet to another doesn't close the new one.
  const openRef = useRef(open);
  useEffect(() => {
    openRef.current = open;
  }, [open]);
  const titleId = useId();
  const navyPanel = tone === "navy" && dialogOnDesktop;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || !panel.current) return;
    // Centred modal from tablet width up (when asked for); a sheet from the bottom on phones.
    const modal = dialogOnDesktop && window.matchMedia(MODAL_QUERY).matches;
    if (open && !dialog.open) {
      dialog.showModal();
      if (reduced) animate(panel.current, { y: "0%", opacity: 1, scale: 1 }, { duration: 0 });
      else if (modal) animate(panel.current, { y: "0%", opacity: [0, 1], scale: [0.96, 1] }, { duration: 0.2, ease: [0.2, 0, 0, 1] });
      else animate(panel.current, { y: ["100%", "0%"], opacity: 1, scale: 1 }, { type: "spring", stiffness: 380, damping: 36 });
    }
    if (!open && dialog.open) {
      const out = modal ? { opacity: 0, scale: 0.96 } : { y: "100%" };
      animate(panel.current, out, { duration: reduced ? 0 : modal ? 0.15 : 0.22, ease: [0.4, 0, 1, 1] }).then(() => {
        // Re-opened while closing: keep it open.
        if (!openRef.current) dialog.close();
      });
    }
  }, [open, animate, panel, reduced, dialogOnDesktop]);
  useCloseOnHide(ref);

  return (
    <dialog
      ref={ref}
      aria-labelledby={title ? titleId : undefined}
      aria-label={title ? undefined : label}
      onCancel={(e) => {
        // Escape: let the panel slide away first (the effect above closes the dialog).
        e.preventDefault();
        onClose();
      }}
      onClose={() => {
        if (openRef.current) onClose();
      }}
      onClick={(e) => {
        // Click on the backdrop (the dialog itself, outside the panel) closes it.
        if (e.target === e.currentTarget) onClose();
      }}
      className={cn(
        "m-0 mt-auto w-full max-w-none overflow-hidden bg-transparent p-0 backdrop:bg-scrim backdrop:animate-fade-in",
        // Modal: centred with side margins from `sm`. Sheet: pinned to the bottom, 480 px wide from `sm`.
        dialogOnDesktop ? "sm:m-auto sm:max-w-130 sm:px-4" : "sm:mx-auto sm:max-w-[480px]",
      )}
    >
      <motion.div
        ref={panel}
        style={{ y: "100%" }}
        data-design={design}
        className={cn(
          "relative max-h-[90dvh] overflow-y-auto rounded-t-[22px] px-5 pt-3 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-sheet",
          dialogOnDesktop && "sm:max-h-[85dvh] sm:rounded-[22px] sm:px-6 sm:pt-5 sm:pb-6",
          tone === "navy" ? "border-t-2 border-gold bg-[var(--chrome-bg,#0E1F3A)] text-[#F6EBD0]" : "bg-white",
          navyPanel && "max-h-[94dvh] overscroll-contain border border-[#d9b874]/70 bg-linear-to-b from-[#172f52] to-[#0b1c35] px-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:max-h-[calc(100dvh-3rem)] sm:py-4",
          className,
        )}
      >
        {decor}
        {/* Grab handle: sheets only. */}
        <div aria-hidden data-sheet-handle className={cn("mx-auto mb-3 h-1 w-10 rounded-full", tone === "navy" ? "bg-gold/60" : "bg-line-strong", dialogOnDesktop && "sm:hidden")} />
        <div className={cn("mb-3 flex items-center justify-between gap-3", navyPanel && "relative mb-2 min-h-11 justify-center")}>
          {title ? (
            <h2 id={titleId} className={navyPanel ? "px-11 text-center font-serif text-2xl text-[#ffe1a2] [&:lang(km)]:font-moul [&:lang(km)]:text-[17px] [&:lang(km)]:leading-loose" : tone === "navy" ? "font-moul text-[17px] leading-[1.9] text-gold-light" : "text-lg font-bold"}>
              {title}
            </h2>
          ) : (
            <span />
          )}
          <motion.button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            data-sheet-close
            whileTap={{ scale: 0.9, rotate: -90 }}
            className={cn("flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full", tone === "navy" ? "border border-gold/50 bg-[var(--chrome-panel,#16305A)] text-gold-light" : "bg-sand-light text-charcoal", navyPanel && "absolute right-0 border-transparent bg-transparent hover:bg-white/10")}
          >
            {closeIcon ?? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            )}
          </motion.button>
        </div>
        {children}
      </motion.div>
    </dialog>
  );
}
