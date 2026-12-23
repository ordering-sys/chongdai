"use client";
/* eslint-disable @next/next/no-img-element -- host-uploaded KHQR image */

import { BottomSheet } from "@/components/ui/BottomSheet";
import { cn } from "@/lib/cn";
import { useContent } from "@/lib/i18n";
import { saveImage } from "@/lib/save-image";
import { guestContent } from "@/modules/guest/content";
import type { Invitation } from "@/lib/mock-data";
import { CopyQrButton } from "./CopyQrButton";
import { sheetTheme, type SheetLook } from "./sheet-theme";

export function GiftSheet({ open, onClose, invitation: inv, navy = false, QrFrame, look }: { open: boolean; onClose: () => void; invitation: Invitation; navy?: boolean; QrFrame?: React.ComponentType; look?: SheetLook }) {
  const c = useContent(guestContent);
  const t = sheetTheme(navy);
  const details = (
    <>
      <p className={cn("text-center text-[13px]", t.muted)}>{c.scan}</p>
      {(inv.giftNoteKm || inv.giftNoteEn) && (
        <div className={navy ? "text-center text-sm leading-relaxed text-[#f3ddb1]" : cn("w-full rounded-card px-3.5 py-2.5 text-center text-sm", t.note)}>
          {inv.giftNoteKm && <div lang="km">{inv.giftNoteKm}</div>}
          {inv.giftNoteEn && <div lang="en" className={navy ? "font-serif text-base italic" : cn("text-[13px]", t.muted)}>{inv.giftNoteEn}</div>}
        </div>
      )}
      <button
        type="button"
        data-sheet-action
        onClick={() => void saveImage(inv.giftQrUrl!, `khqr-${inv.slug}`)}
        className={cn("flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-card px-5 text-[15px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold", t.save, navy && "mt-1 rounded-full bg-linear-to-br from-[#ffe7ae] to-[#d3a24e]")}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M12 3v12M7 10l5 5 5-5M4 21h16" />
        </svg>
        {c.save}
      </button>
      {look?.copyQr && open && <CopyQrButton url={inv.giftQrUrl!} />}
      <p className={cn("text-center text-[11px]", t.muted)}>{c.never}</p>
    </>
  );
  return (
    <BottomSheet className="sheet-scroll" dialogOnDesktop open={open} onClose={onClose} title={c.giftTitle} closeLabel={c.close} tone={navy ? "navy" : "light"} design={look?.design} decor={look?.Decor && <look.Decor />} closeIcon={look?.CloseIcon && <look.CloseIcon />}>
      <div className={cn("flex flex-col items-center gap-2.5", navy && "gap-2 wrap-anywhere")}>
        {QrFrame ? (
          // The design frames the QR (e.g. Sapphire Night's gold vines round an ivory card).
          <div className="relative my-5 max-w-[calc(100%-2rem)]">
            <QrFrame />
            <div className="rounded-[14px] bg-ivory p-3 shadow-[0_0_0_2px_rgba(201,162,75,0.9)]">
              <img src={inv.giftQrUrl!} alt={c.qrAlt} className="max-h-[clamp(200px,100dvh-418px,320px)] w-[clamp(184px,34dvh,230px)] object-contain" />
            </div>
          </div>
        ) : (
          <img
            src={inv.giftQrUrl!}
            alt={c.qrAlt}
            className="w-[250px] rounded-[14px] border border-line shadow-[0_4px_16px_rgba(43,43,43,0.08)]"
          />
        )}
        {look?.copyQr ? <div data-gift-details>{details}</div> : details}
      </div>
    </BottomSheet>
  );
}
