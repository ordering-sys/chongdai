"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { ChevronRightIcon, GiftIcon, LockIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";
import { useContent, useLanguage } from "@/lib/i18n";
import { formatEnglishDate, formatKhmerDate, formatNumber } from "@/lib/khmer";
import { listGiftEntries, type Draft, type GiftEntry } from "@/lib/store";
import { dashboardContent } from "@/modules/dashboard/content";
import { formatKhr, formatUsdCents, giftTotals, type GiftLedgerAccess } from "@/modules/dashboard/lib/gift-ledger";
import { LoadFailed } from "./LoadFailed";
import { useGiftTotalsHidden } from "@/modules/dashboard/hooks/useGiftTotalsHidden";
import { MaskedAmount, TotalsToggle } from "./GiftTotals";
import { LoadingBlock } from "@/components/ui/Spinner";

/**
 * The dashboard's "Gifts" tab: a closed gift book with its totals and a link to open it
 * (/app/[id]/gifts). Basic hosts see the feature locked, with the upgrade button.
 */
/**
 * Summary of the gift book. `card`: a standalone card (the empty slot beside the numbers on the
 * Premium desktop dashboard), with a quiet Open button since the Gifts tab has the strong one.
 */
export function GiftLedger({ invitation: inv, access, card = false }: { invitation: Draft; access: GiftLedgerAccess; card?: boolean }) {
  const c = useContent(dashboardContent).detail.gifts;
  const { lang, t } = useLanguage();
  const fmt = (n: number) => formatNumber(n, lang);
  const [entries, setEntries] = useState<GiftEntry[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [reload, setReload] = useState(0);
  const [totalsHidden, setTotalsHidden] = useGiftTotalsHidden();

  useEffect(() => {
    if (!access.enabled) return;
    let alive = true;
    listGiftEntries(inv.id).then(
      (list) => {
        if (!alive) return;
        setEntries(list);
        setFailed(false);
      },
      () => alive && setFailed(true),
    );
    return () => {
      alive = false;
    };
  }, [inv.id, access.enabled, reload]);

  const totals = useMemo(() => giftTotals(entries ?? []), [entries]);
  const href = `/app/${inv.id}/gifts`;
  const fmtDate = (d: string) => (lang === "km" ? formatKhmerDate(d) : formatEnglishDate(d));

  if (!access.enabled && !access.canUpgrade) return null;

  if (!access.enabled && card) {
    // Basic: the same card, locked, with what the book does and the way to get it.
    return (
      <section aria-labelledby="gift-card-title" className="flex flex-col overflow-hidden rounded-card bg-white shadow-card">
        <div className="flex items-start gap-4 px-4 py-3.5 lg:px-5">
          <BookCover locked small />
          <div className="min-w-0">
            <h2 id="gift-card-title" className="flex flex-wrap items-center gap-2 text-base leading-[1.6] font-bold">
              {c.book.title}
              <Badge tone="gold">{t.tier.premium}</Badge>
            </h2>
            <p className="mt-0.5 text-[13px] leading-[1.7] text-muted">{c.sub}</p>
          </div>
        </div>
        <Link
          href={`/app/${inv.id}/pay`}
          className="mt-auto flex min-h-12 items-center justify-between gap-2 border-t border-line px-4 text-sm leading-[1.6] font-semibold text-maroon no-underline transition-colors hover:bg-ivory lg:px-5"
        >
          {c.upgrade}
          <ChevronRightIcon size={16} />
        </Link>
      </section>
    );
  }

  if (!access.enabled) {
    return (
      <div className="flex flex-col items-center gap-2 border-t border-line px-6 py-8 text-center">
        <BookCover locked />
        <h3 className="mt-2 flex items-center gap-2 text-base leading-[1.6] font-bold">
          {c.title}
          <Badge tone="gold">{t.tier.premium}</Badge>
        </h3>
        <p className="max-w-90 text-sm leading-[1.7] text-muted">{c.sub}</p>
        <p className="text-xs text-muted">{c.premiumOnly}</p>
        <ButtonLink href={`/app/${inv.id}/pay`} className="mt-2 leading-[1.6]">{c.upgrade}</ButtonLink>
      </div>
    );
  }

  const count = entries?.length ?? 0;

  if (card) {
    // Dashboard card: title and the totals toggle on top, the book beside its totals, and the whole
    // foot as one quiet link into the book.
    return (
      <section aria-labelledby="gift-card-title" className="flex flex-col overflow-hidden rounded-card bg-white shadow-card">
        <div className="flex items-center justify-between gap-3 px-4 pt-3.5 lg:px-5">
          <div className="min-w-0">
            <h2 id="gift-card-title" className="text-base leading-[1.6] font-bold">{c.book.title}</h2>
            {entries !== null && !failed && (
              <p className="text-xs leading-[1.7] text-muted">{count === 0 ? c.book.openHint : c.count(fmt(count))}</p>
            )}
          </div>
          {count > 0 && <TotalsToggle hidden={totalsHidden} onToggle={setTotalsHidden} className="-mr-2 shrink-0" />}
        </div>

        <div className="flex items-center gap-4 px-4 py-3.5 lg:px-5">
          <Link href={href} aria-label={c.book.open} className="shrink-0 rounded-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">
            <BookCover small />
          </Link>
          {failed ? (
            <LoadFailed
              message={c.loadFailed}
              retry={c.retry}
              onRetry={() => {
                setFailed(false);
                setReload((n) => n + 1);
              }}
              className="grow px-0 py-1 sm:items-start sm:text-left"
            />
          ) : entries === null ? (
            <LoadingBlock className="h-14 grow" />
          ) : (
            <dl className="grid min-w-0 grow grid-cols-3 divide-x divide-line">
              {(
                [
                  [c.totals.khr, <MaskedAmount key="khr" hidden={totalsHidden}>{formatKhr(totals.khr, lang)}</MaskedAmount>, "text-gold-ink"],
                  [c.totals.usd, <MaskedAmount key="usd" hidden={totalsHidden}>{formatUsdCents(totals.usdCents, lang)}</MaskedAmount>, "text-jade-ink"],
                  [c.totals.givers, fmt(totals.givers), "text-charcoal"],
                ] as const
              ).map(([label, value, tone], i) => (
                <div key={label} className={cn("min-w-0", i > 0 && "pl-3", i < 2 && "pr-3")}>
                  <dt className="line-clamp-2 text-xs leading-[1.6] font-semibold text-muted">{label}</dt>
                  <dd className={cn("truncate text-xl leading-[1.5] font-bold tabular-nums", tone)}>{value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        <Link
          href={href}
          className="mt-auto flex min-h-12 items-center justify-between gap-2 border-t border-line px-4 text-sm leading-[1.6] font-semibold text-maroon no-underline transition-colors hover:bg-ivory lg:px-5"
        >
          <span className="flex items-center gap-2">
            <GiftIcon size={16} />
            {c.book.open}
          </span>
          <ChevronRightIcon size={16} />
        </Link>
      </section>
    );
  }

  return (
    <div className={card ? "overflow-hidden rounded-card bg-white shadow-card" : "border-t border-line"}>
      {access.readOnly && access.purgeOn && (
        <p role="status" className="flex items-start gap-2 border-b border-line bg-alert-soft/60 px-3.5 py-2.5 text-[13px] leading-[1.7] text-alert lg:px-5">
          <LockIcon size={15} className="mt-1 shrink-0" />
          {c.readOnly(fmtDate(access.purgeOn))}
        </p>
      )}
      <div className="flex flex-col gap-4 px-3.5 py-4 sm:flex-row sm:items-center lg:px-5 lg:py-5">
        <Link href={href} aria-label={c.book.open} className="mx-auto shrink-0 rounded-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:mx-0">
          <BookCover />
        </Link>

        <div className="flex min-w-0 grow flex-col gap-3">
          {failed ? (
            <LoadFailed
              message={c.loadFailed}
              retry={c.retry}
              onRetry={() => {
                setFailed(false);
                setReload((n) => n + 1);
              }}
              className="px-0 py-2 sm:items-start sm:text-left"
            />
          ) : entries === null ? (
            <LoadingBlock className="h-16" />
          ) : count === 0 ? (
            <div className="text-center sm:text-left">
              <h3 className="text-base leading-[1.6] font-bold">{c.emptyTitle}</h3>
              <p className="text-sm leading-[1.7] text-muted">{c.book.openHint}</p>
            </div>
          ) : (
            <>
              <dl className="grid grid-cols-3 gap-2 rounded-card bg-ivory p-3">
                <div className="min-w-0">
                  <dt className="truncate text-[11.5px] font-semibold text-muted">{c.totals.khr}</dt>
                  <dd className="truncate text-base leading-[1.6] font-bold text-gold-ink lg:text-xl">
                    <MaskedAmount hidden={totalsHidden}>{formatKhr(totals.khr, lang)}</MaskedAmount>
                  </dd>
                </div>
                <div className="min-w-0">
                  <dt className="truncate text-[11.5px] font-semibold text-muted">{c.totals.usd}</dt>
                  <dd className="truncate text-base leading-[1.6] font-bold text-jade-ink lg:text-xl">
                    <MaskedAmount hidden={totalsHidden}>{formatUsdCents(totals.usdCents, lang)}</MaskedAmount>
                  </dd>
                </div>
                <div className="min-w-0">
                  <dt className="truncate text-[11.5px] font-semibold text-muted">{c.totals.givers}</dt>
                  <dd className="truncate text-base leading-[1.6] font-bold text-charcoal lg:text-xl">{fmt(totals.givers)}</dd>
                </div>
              </dl>
              <div className="flex flex-wrap items-center justify-between gap-x-3">
                <p className="text-xs leading-[1.7] text-muted">
                  {c.count(fmt(count))}
                  {totals.items > 0 && <> · {c.totals.items(fmt(totals.items))}</>} · {c.totalsNote}
                </p>
                <TotalsToggle hidden={totalsHidden} onToggle={setTotalsHidden} className="-mr-2" />
              </div>
            </>
          )}
          <ButtonLink href={href} variant={card ? "secondary" : "primary"} className="leading-[1.6] sm:self-start">
            <GiftIcon size={17} />
            {c.book.open}
            <ChevronRightIcon size={16} />
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}

/** A small closed gift book: maroon cover, gold frame, title in Moul. */
function BookCover({ locked = false, small = false }: { locked?: boolean; small?: boolean }) {
  return (
    <span aria-hidden className={cn("relative flex shrink-0 flex-col items-center justify-center gap-1 rounded-r-lg rounded-l-sm bg-maroon night:bg-band px-2 text-center shadow-lift", small ? "h-24 w-[72px]" : "h-32 w-24")}>
      {/* Spine */}
      <span className="absolute inset-y-0 left-0 w-2 rounded-l-sm bg-linear-to-r from-charcoal/30 to-transparent" />
      <span className="absolute inset-1.5 left-3 rounded-[5px] border border-gold/70" />
      <span lang="km" className={cn("relative font-moul leading-[1.9] text-gold-light", small ? "pl-1 text-[9.5px]" : "text-[11px]")}>សៀវភៅ<br />ចំណងដៃ</span>
      <span className="relative h-px w-8 bg-gold/70" />
      {locked ? <LockIcon size={14} className="relative text-gold-light" /> : <GiftIcon size={14} className="relative text-gold-light" />}
    </span>
  );
}
