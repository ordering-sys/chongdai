"use client";

import Link from "next/link";
import { ChevronRightIcon, CloseIcon } from "@/components/ui/Icons";
import { useContent } from "@/lib/i18n";
import type { MissingDetail } from "@/modules/payments/lib/invitation-checks";
import { missingLabels } from "@/modules/payments/lib/missing-labels";

type Props = {
  missing: MissingDetail[];
  title: string;
  body: string;
  /** Where a chip goes: a link to the editor (pay page)… */
  hrefFor?: (detail: MissingDetail) => string;
  /** …or a jump to the step (inside the editor). */
  onPick?: (detail: MissingDetail) => void;
  onClose?: () => void;
  closeLabel?: string;
  className?: string;
};

const chip =
  "glass-tile inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full py-1 pr-3 pl-4 text-left text-[13px] leading-[1.6] font-semibold text-charcoal no-underline transition-colors hover:text-maroon hover:bg-sand";

/** What an invitation still needs before publishing, one short chip per detail that opens the place to fill it in. */
export function MissingDetails({ missing, title, body, hrefFor, onPick, onClose, closeLabel, className }: Props) {
  const labels = useContent(missingLabels);
  return (
    <div className={className}>
      <div className="flex items-start gap-3">
        <span aria-hidden className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-alert text-sm font-bold text-white">!</span>
        <div className="min-w-0 grow">
          <h2 className="text-[15px] leading-[1.7] font-bold text-charcoal">{title}</h2>
          <p className="text-[13px] leading-[1.7] text-muted">{body}</p>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="-m-1.5 flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted transition-colors hover:bg-sand hover:text-charcoal"
          >
            <CloseIcon size={16} />
          </button>
        )}
      </div>
      <ul className="mt-3 flex flex-wrap gap-2">
        {missing.map((m) => {
          const content = (
            <>
              {labels[m]}
              <ChevronRightIcon size={14} className="shrink-0 text-gold-ink" />
            </>
          );
          return (
            <li key={m}>
              {hrefFor ? <Link href={hrefFor(m)} className={chip}>{content}</Link> : <button type="button" onClick={() => onPick?.(m)} className={chip}>{content}</button>}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
