"use client";
/* eslint-disable @next/next/no-img-element -- host-uploaded KHQR image */

import { BottomSheet } from "@/components/ui/BottomSheet";
import { cn } from "@/lib/cn";
import { useContent } from "@/lib/i18n";
import { saveImage } from "@/lib/save-image";
import { guestContent } from "@/modules/guest/content";
import type { Invitation } from "@/lib/mock-data";
import { sheetTheme } from "./sheet-theme";

export function GiftSheet({ open, onClose, invitation: inv, navy = false, QrFrame }: { open: boolean; onClose: () => void; invitation: Invitation; navy?: boolean; QrFrame?: React.ComponentType }) {
  const c = useContent(guestContent);
  const t = sheetTheme(navy);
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
