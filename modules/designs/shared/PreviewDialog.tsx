"use client";

import { useEffect, useRef } from "react";
import { CloseIcon } from "@/components/ui/Icons";
import { useCloseOnHide } from "@/components/ui/use-close-on-hide";
import { useSmoothScrollIn } from "@/components/motion/useSmoothScrollIn";
import { getTemplate, templates, type Invitation, type Photo } from "@/lib/mock-data";
import { InvitationCover } from "./InvitationCover";

/**
 * Full-screen invitation preview for hosts (editor and pay screens).
 * `body`: the whole invitation (cover included), scrolled inside the dialog; without it, the cover only.
 * Passed in because components/ can't import the guest module that renders it.
 * `footer`: pinned under the invitation (e.g. a "Use this template" button).
 */
export function PreviewDialog({
  open, onClose, invitation, photos, label, closeLabel, body, footer,
}: { open: boolean; onClose: () => void; invitation: Invitation; photos: Photo[]; label: string; closeLabel: string; body?: React.ReactNode; footer?: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  useCloseOnHide(ref);
  // The invitation scrolls smoothly, as on the guest page, and the page behind stays still.
  const { ref: scrollRef } = useSmoothScrollIn();
  const { bg, accent } = (getTemplate(invitation.templateId) ?? templates[0]).theme;

  return (
    <dialog ref={ref} onClose={onClose} aria-label={label} className="m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-scrim">
      {open && (
        <div className="relative mx-auto flex h-full max-w-[480px] flex-col animate-sheet-up">
          {body ? (
            <div
              ref={scrollRef}
              className="min-h-0 grow overflow-y-auto overscroll-contain [container-type:size] [scrollbar-width:thin]"
              style={{ backgroundColor: bg, scrollbarColor: `${accent} transparent` }}
            >
              {body}
            </div>
          ) : (
            <div className="min-h-0 grow"><InvitationCover invitation={invitation} photos={photos} /></div>
          )}
          {footer && <div className="border-t border-line bg-white px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))]">{footer}</div>}
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="absolute top-3 left-3 flex size-11 cursor-pointer items-center justify-center rounded-full bg-charcoal/60 text-white"
          >
            <CloseIcon />
          </button>
        </div>
      )}
    </dialog>
  );
}
