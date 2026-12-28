"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Motion";
import { Badge, StatusBadge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { DisplayControls } from "@/components/ui/DisplayControls";
import { ChevronRightIcon, ClockIcon, EditIcon, MailIcon, PlusIcon, TrashIcon, UserIcon } from "@/components/ui/Icons";
import { useContent, useLanguage } from "@/lib/i18n";
import { formatNumber, formatNumericDate } from "@/lib/khmer";
import { getRsvpStats, getTemplate, templates } from "@/lib/mock-data";
import { deleteDraft, getRsvps, listInvitations, type Draft, type Session } from "@/lib/store";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { useToast } from "@/components/ui/Toast";
import { cn } from "@/lib/cn";
import { SOFT_BUTTON } from "./RowMenu";
import { dashboardContent, type DashboardContent } from "@/modules/dashboard/content";
import { HostShell } from "./HostShell";
import { ListCards } from "./PageSkeleton";

/** Same limit as the invitations_draft_limit trigger (supabase/migrations/20261228120000_protect_paid_invitations.sql): unpaid drafts only. */
const MAX_DRAFTS = 5;

type Row = Draft & { going: number };

/** Given name for cards ("Sok Dara" -> "Dara"); a dash until the host fills it in. */
const short = (name: string) => name.trim().split(/\s+/).at(-1) || "—";

/** Whole days from today (local time) to a YYYY-MM-DD date; null when unset. */
function daysUntil(date: string): number | null {
  if (!date) return null;
  const [y, m, d] = date.split("-").map(Number);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((new Date(y, m - 1, d).getTime() - today.getTime()) / 86_400_000);
}

export function InvitationList({ session }: { session: Session }) {
  const c = useContent(dashboardContent);
  const [list, setList] = useState<Row[] | null>(null);
  const [deleting, setDeleting] = useState<Row | null>(null);
  const [busy, setBusy] = useState(false);
  const { showToast } = useToast();
  async function confirmDelete() {
    if (!deleting) return;
    setBusy(true);
    const ok = await deleteDraft(deleting.id).catch(() => false);
    setBusy(false);
    if (ok) {
      const id = deleting.id;
      setList((l) => l && l.filter((r) => r.id !== id));
      setDeleting(null);
      showToast(c.deleted);
    } else {
      showToast(c.deleteFailed);
    }
  }
  useEffect(() => {
    let alive = true;
    (async () => {
      const invs = await listInvitations(session.userId).catch(() => []);
      // Attending guests for live invitations, shown on each card.
      const rows = await Promise.all(
        invs.map(async (inv) => ({
          ...inv,
          going: inv.status === "live" ? getRsvpStats(await getRsvps(inv.id).catch(() => [])).totalGuests : 0,
        })),
      );
      if (alive) setList(rows);
    })();
    return () => {
      alive = false;
    };
  }, [session.userId]);
  // Khmer names put the given name last ("Sok Dara" -> "Dara").
  const firstName = session.name?.split(/\s+/).at(-1);
  const atDraftLimit = (list?.filter((inv) => inv.status === "draft" && !inv.paidTier).length ?? 0) >= MAX_DRAFTS;

  return (
    <HostShell session={session} active="list" title={c.myInv} invitations={list ?? undefined}>
      <main className="mx-auto max-w-[1200px] px-4 pt-3 pb-10 lg:px-6 lg:pt-6">
        <Reveal onMount className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-[24px] leading-[1.6] font-bold lg:text-[30px]">{c.myInv}</h1>
            <p className="text-[13px] text-muted lg:text-[15px]">{firstName ? c.hello(firstName) : c.helloNew}</p>
          </div>
          <div className="hidden items-center gap-3 lg:flex">
            <DisplayControls />
            {list && list.length > 0 && (atDraftLimit ? (
              <Button disabled aria-describedby="draft-limit">
                <PlusIcon size={18} />
                {c.newInv}
              </Button>
            ) : (
              <ButtonLink href="/app/new">
                <PlusIcon size={18} />
                {c.newInv}
              </ButtonLink>
            ))}
          </div>
        </Reveal>
        {atDraftLimit && (
          <p id="draft-limit" role="status" className="mt-4 rounded-card bg-ivory px-3.5 py-2.5 text-[13px] leading-[1.6] text-charcoal lg:text-sm">
            {c.draftLimit}
          </p>
        )}

        <div className="mt-5 lg:mt-8">
          {list === null ? (
            <div aria-busy><ListCards /></div>
          ) : list.length === 0 ? (
            <EmptyState />
          ) : (
            <Stagger as="ul" onMount stagger={0.07} className="grid gap-3 md:grid-cols-2 lg:gap-5 xl:grid-cols-3">
              {list.map((inv) => (
                <StaggerItem as="li" key={inv.id}>
                  <InvitationCard inv={inv} c={c} onDelete={() => setDeleting(inv)} />
                </StaggerItem>
              ))}
              {atDraftLimit ? (
                <StaggerItem as="li">
                  <div
                    aria-disabled="true"
                    aria-describedby="draft-limit"
                    className="flex h-full min-h-16 cursor-not-allowed items-center justify-center gap-3 rounded-card border-[1.5px] border-dashed border-gold p-4 font-semibold text-maroon opacity-50 md:min-h-[188px] md:flex-col"
                  >
                    <PlusIcon size={22} />
                    {c.newInv}
                  </div>
                </StaggerItem>
              ) : (
              <StaggerItem as="li" whileTap={{ scale: 0.98 }}>
                <Link
                  href="/app/new"
                  className="group flex h-full min-h-16 items-center justify-center gap-3 rounded-card border-[1.5px] border-dashed border-gold bg-white/60 p-4 font-semibold text-maroon no-underline transition-colors hover:bg-white md:min-h-[188px] md:flex-col"
                >
                  <PlusIcon size={22} />
                  {c.newInv}
                </Link>
              </StaggerItem>
              )}
            </Stagger>
          )}
        </div>
      </main>

      {/* Confirm deleting a draft (replaces the browser's confirm box). */}
      <BottomSheet open={deleting !== null} onClose={() => !busy && setDeleting(null)} label={c.deleteTitle} closeLabel={c.deleteCancel} dialogOnDesktop>
        {deleting && (
          <div className="flex flex-col items-center gap-2 text-center">
            <TrashIcon size={28} className="text-alert" />
            <h2 className="mt-1 text-lg leading-[1.6] font-bold">{c.deleteTitle}</h2>
            <div className="w-full rounded-card bg-ivory px-3 py-2.5">
              <p lang="km" className="text-[15px] leading-[1.7] font-semibold">{short(deleting.groomKm)} &amp; {short(deleting.brideKm)}</p>
              <p lang="en" className="font-serif text-sm text-muted italic">{short(deleting.groomEn)} &amp; {short(deleting.brideEn)}</p>
            </div>
            <p className="text-sm leading-[1.7] text-muted">{c.deleteBody}</p>
            <div className="mt-3 grid w-full grid-cols-2 gap-2.5">
              <button type="button" onClick={() => setDeleting(null)} disabled={busy} className={cn(SOFT_BUTTON, "min-h-12 text-[15px] leading-[1.6]")}>
                {c.deleteCancel}
              </button>
              <button type="button" onClick={confirmDelete} disabled={busy} className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-card bg-alert px-5 text-[15px] leading-[1.6] font-semibold text-white transition-colors hover:bg-alert/90 disabled:opacity-60">
                <TrashIcon size={16} />
                {busy ? c.deleting : c.deleteConfirm}
              </button>
            </div>
          </div>
        )}
      </BottomSheet>
    </HostShell>
  );
}

function InvitationCard({ inv, c, onDelete }: { inv: Row; c: DashboardContent; onDelete: () => void }) {
  const { lang, t } = useLanguage();
  const tpl = getTemplate(inv.templateId) ?? templates[0];
  const live = inv.status === "live";
  // Paid, then taken offline by an admin: its dashboard explains why, and it can't be deleted.
  const offline = !live && !!inv.paidTier;
  const href = live || offline ? `/app/${inv.id}/dashboard` : `/app/${inv.id}/edit`;
  const days = daysUntil(inv.eventDate);
  const countdown =
    days === null ? null : days < 0 ? c.past : days === 0 ? c.today : days === 1 ? c.tomorrow : c.daysLeft(formatNumber(days, lang));

  return (
    <div className="relative h-full">
    <Link
      href={href}
      className="group flex h-full flex-col rounded-card bg-white text-charcoal no-underline shadow-card ring-1 ring-transparent transition-shadow hover:shadow-lift hover:ring-line"
    >
      <div className="flex gap-3.5 p-3.5">
        {/* Mini cover in the template's own palette (data, so inline styles). */}
        <span aria-hidden className="h-[100px] w-[76px] shrink-0 rounded-lg p-1 shadow-sm" style={{ background: tpl.theme.bg }}>
          <span
            lang="en"
            className="flex h-full flex-col items-center justify-center gap-1 rounded-[5px] border text-center"
            style={{ borderColor: tpl.theme.accent, color: tpl.theme.fg }}
          >
            <span className="font-serif text-[15px] leading-none italic">
              {short(inv.groomEn).charAt(0)}&amp;{short(inv.brideEn).charAt(0)}
            </span>
            <span className="h-px w-6" style={{ background: tpl.theme.accent }} />
          </span>
        </span>

        <span className={cn("flex min-w-0 grow flex-col", !live && !offline && "pr-8")}>
          <span className="flex flex-wrap items-center gap-1.5">
            {!offline && <StatusBadge status={inv.status} />}
            {(live || offline) && <StatusBadge status="paid" />}
          </span>
          <span lang="km" className="mt-1.5 block truncate text-[16px] leading-[1.6] font-bold">
            {short(inv.groomKm)} &amp; {short(inv.brideKm)}
          </span>
          <span lang="en" className="block truncate font-serif text-[15px] leading-snug text-ink-soft italic">
            {short(inv.groomEn)} &amp; {short(inv.brideEn)}
          </span>
          <span className="mt-1 block truncate text-xs text-muted">
            {t.eventType[tpl.eventType]} · {inv.eventDate ? formatNumericDate(inv.eventDate, lang) : c.noDate}
          </span>
        </span>
      </div>

      <span className="mt-auto flex min-h-12 items-center justify-between gap-2 border-t border-line px-3.5 py-2 text-[13px]">
        <span className="flex min-w-0 items-center gap-2 text-muted">
          {live ? (
            <>
              <span className="flex items-center gap-1 font-semibold text-jade-ink">
                <UserIcon size={15} />
                {formatNumber(inv.going, lang)} {c.going}
              </span>
              {countdown && (
                <Badge tone={days !== null && days < 0 ? "neutral" : "gold"} className="truncate">
                  <ClockIcon size={12} />
                  {countdown}
                </Badge>
              )}
            </>
          ) : (
            <span className="truncate">{offline ? c.offline : c.notPublished}</span>
          )}
        </span>
        <span className="flex shrink-0 items-center gap-1 font-semibold text-maroon">
          {!live && !offline && <EditIcon size={14} />}
          {live || offline ? c.manage : c.continueEdit}
          <ChevronRightIcon size={16} />
        </span>
      </span>
    </Link>
    {/* Unpaid drafts only: paid invitations can't be deleted. Outside the link so it isn't a button inside an <a>. */}
    {!live && !offline && (
      <button
        type="button"
        onClick={onDelete}
        aria-label={`${c.deleteDraft}: ${short(inv.groomEn)} & ${short(inv.brideEn)}`}
        title={c.deleteDraft}
        className="absolute top-2 right-2 flex size-11 cursor-pointer items-center justify-center rounded-full text-muted transition-colors hover:bg-alert-soft hover:text-alert focus-visible:outline-2 focus-visible:outline-gold"
      >
        <TrashIcon size={18} />
      </button>
    )}
    </div>
  );
}

function EmptyState() {
  const c = useContent(dashboardContent).empty;
  return (
    <Stagger onMount stagger={0.08} className="mx-auto mt-6 flex max-w-[460px] flex-col items-center gap-2.5 rounded-card bg-white px-6 py-10 text-center shadow-card lg:mt-10 lg:py-14">
      <StaggerItem className="text-maroon">
        <MailIcon size={48} strokeWidth={1.3} />
      </StaggerItem>
      <StaggerItem as="h2" className="mt-3 text-lg leading-[1.6] font-bold">{c.title}</StaggerItem>
      <StaggerItem as="p" className="max-w-[320px] text-sm text-muted">{c.body}</StaggerItem>
      <StaggerItem className="mt-3 w-full sm:w-auto">
        <ButtonLink href="/app/new" fullWidth className="sm:w-auto">
          <PlusIcon size={18} />
          {c.cta}
        </ButtonLink>
      </StaggerItem>
    </Stagger>
  );
}
