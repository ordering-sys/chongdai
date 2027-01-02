"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "motion/react";
import { CountUp, EASE, Reveal, Stagger, StaggerItem } from "@/components/motion/Motion";
import { ShareBar } from "@/modules/share/components/ShareBar";
import { Badge, StatusBadge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { CheckIcon, ChevronRightIcon, ClockIcon, CloseIcon, DownloadIcon, EditIcon, EyeIcon, HeartIcon, LockIcon, MailIcon, NavGuestsIcon, PinIcon } from "@/components/ui/Icons";
import { Lotus } from "@/components/invitation/Lotus";
import { DisplayControls } from "@/components/ui/DisplayControls";
import { useToast } from "@/components/ui/Toast";
import { cn } from "@/lib/cn";
import { oneName } from "@/lib/event-names";
import { useContent, useLanguage } from "@/lib/i18n";
import { shareMessage } from "@/modules/guest/lib/greeting";
import { formatEnglishDate, formatKhmerDate, formatNumber, formatNumericDate, formatShortDate, toKhmerNumerals } from "@/lib/khmer";
import { buildRsvpReportHtml, type ReportInfo } from "@/modules/dashboard/lib/rsvp-export";
import { buildRsvpXlsx } from "@/modules/dashboard/lib/rsvp-xlsx";
import { PLANS, getRsvpStats, getTemplate, templates, type Rsvp } from "@/lib/mock-data";
import { getRsvps, getViewCount, type Draft, type Session } from "@/lib/store";
import { GiftLedger } from "./GiftLedger";
import { GuestList } from "./GuestList";
import { HostShell } from "./HostShell";
import type { DashboardView } from "./HostSidebar";
import { LoadFailed } from "./LoadFailed";
import { dashboardContent } from "@/modules/dashboard/content";
import { retentionState } from "@/modules/retention/lib/policy";
import { giftLedgerAccess } from "@/modules/dashboard/lib/gift-ledger";
import { inputClass } from "@/components/ui/field";
import { LoadingBlock } from "@/components/ui/Spinner";
import { usePlanPrices } from "@/modules/plans/PlanPricesProvider";

type Filter = "all" | "yes" | "no";
type SortKey = "name" | "status" | "people" | "date";
type Tab = "replies" | "guests";

/** Replies shown on the overview; the Guest replies view shows them all. */
const OVERVIEW_REPLIES = 5;

export function InvitationDashboard({ invitation: inv, session }: { invitation: Draft; session: Session }) {
  const c = useContent(dashboardContent).detail;
  const { lang, t } = useLanguage();
  const plan = usePlanPrices();
  const { showToast } = useToast();
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const exportMenu = useRef<HTMLDetailsElement>(null);

  const [all, setAll] = useState<Rsvp[] | null>(null);
  const [opened, setOpened] = useState(0);
  // A failed load is shown as an error with a retry, never as "no replies yet".
  const [failed, setFailed] = useState(false);
  const [reload, setReload] = useState(0);
  useEffect(() => {
    let alive = true;
    Promise.all([getRsvps(inv.id), getViewCount(inv.id)]).then(
      ([list, views]) => {
        if (!alive) return;
        setAll([...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
        setOpened(views);
        setFailed(false);
      },
      () => alive && setFailed(true),
    );
    return () => {
      alive = false;
    };
  }, [inv.id, reload]);
  const retryLoad = () => {
    setFailed(false);
    setReload((n) => n + 1);
  };

  // The export menu (<details>) closes on Escape and on a click outside it.
  useEffect(() => {
    const close = (e: Event) => {
      const menu = exportMenu.current;
      if (!menu?.open) return;
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !menu.contains(e.target as Node)) {
        menu.open = false;
        if (e instanceof KeyboardEvent) menu.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", close);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", close);
    };
  }, []);
  const stats = { ...getRsvpStats(all ?? []), opened };

  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return (all ?? []).filter((r) => (filter === "all" || (filter === "yes") === r.attending) && (!needle || r.guestName.toLowerCase().includes(needle)));
  }, [all, q, filter]);

  // Desktop table sort (header buttons). Default: newest first, as the list arrives.
  const [sort, setSort] = useState<{ key: SortKey; dir: "asc" | "desc" }>({ key: "date", dir: "desc" });
  const sortedRows = useMemo(() => {
    const value = (r: Rsvp): string | number =>
      sort.key === "name" ? r.guestName.toLowerCase()
      : sort.key === "status" ? (r.attending ? 0 : 1)
      : sort.key === "people" ? (r.attending ? r.partySize : -1)
      : r.createdAt;
    const out = [...rows].sort((a, b) => (value(a) < value(b) ? -1 : value(a) > value(b) ? 1 : 0));
    return sort.dir === "asc" ? out : out.reverse();
  }, [rows, sort]);
  function sortBy(key: SortKey) {
    setSort((s) => (s.key === key ? { key, dir: s.dir === "asc" ? "desc" : "asc" } : { key, dir: key === "date" ? "desc" : "asc" }));
  }

  const tpl = getTemplate(inv.templateId) ?? templates[0];
  const short = (s: string) => s.split(" ").at(-1) || s;
  const one = oneName(inv);
  const names = one ? one.en : `${short(inv.groomEn)} & ${short(inv.brideEn)}`;
  const namesKm = one ? one.km : `${short(inv.groomKm)} & ${short(inv.brideKm)}`;
  const venue = lang === "km" ? inv.venueNameKm || inv.venueNameEn : inv.venueNameEn || inv.venueNameKm;
  const live = inv.status === "live";
  const retention = retentionState(inv);
  // Guest list download is a Premium benefit (PLANS.*.guestListDownload).
  const canDownload = !!inv.paidTier && PLANS[inv.paidTier].guestListDownload;
  // RSVP limit (Basic): counts every RSVP form, attending or not.
  const rsvpMax = live && inv.paidTier ? PLANS[inv.paidTier].maxRsvps : null;
  const rsvpUsed = all?.length ?? 0;
  const rsvpFull = rsvpMax !== null && rsvpUsed >= rsvpMax;
  const rsvpNear = rsvpMax !== null && !rsvpFull && rsvpUsed >= rsvpMax * 0.8;
  const upgradePrice = plan.upgradeOf(lang);
  // "Invited by name" tab: Premium uses it; Basic sees it with a lock and an upgrade button.
  const guestsEnabled = !!inv.paidTier && PLANS[inv.paidTier].personalLinks && retention.kind === "online";
  const guestsCanUpgrade = inv.paidTier === "basic" && retention.kind === "online";
  const showGuestTab = live && (guestsEnabled || guestsCanUpgrade);
  // Gift book (/app/[id]/gifts): a summary card on the overview, not a tab. Premium reads it until
  // the content is purged and edits it while online.
  const gifts = giftLedgerAccess(inv);
  const tabs: Tab[] = ["replies"];
  if (showGuestTab) tabs.push("guests");
  // Sidebar sections. The overview holds everything; "replies" and "guests" show one list on its own.
  const asked = useSearchParams().get("view");
  const [viewState, setView] = useState<DashboardView>(asked === "replies" || asked === "guests" ? asked : "overview");
  const view: DashboardView = (viewState === "guests" && !showGuestTab) || (viewState === "replies" && !live) ? "overview" : viewState;
  const overview = view === "overview";
  // Phones also get tabs on the list card; from `lg` the sidebar does that job.
  const [tabState, setTab] = useState<Tab>(asked === "guests" ? "guests" : "replies");
  const tab: Tab = tabs.includes(tabState) ? tabState : "replies";
  function showView(next: DashboardView) {
    setView(next);
    setTab(next === "guests" ? "guests" : "replies");
    window.history.replaceState(null, "", `/app/${inv.id}/dashboard${next === "overview" ? "" : `?view=${next}`}`);
    window.scrollTo({ top: 0 });
  }
  /** Tabs keep the overview in place; inside a single-list view they switch the view. */
  function pickTab(next: Tab) {
    if (overview) setTab(next);
    else showView(next);
  }
  const shownRows = overview ? sortedRows.slice(0, OVERVIEW_REPLIES) : sortedRows;
  const shownCards = overview ? rows.slice(0, OVERVIEW_REPLIES) : rows;
  const fmtDate = (d: string) => (lang === "km" ? formatKhmerDate(d) : formatEnglishDate(d));
  const chip = "flex items-center gap-1.5 glass-tile rounded-full px-3 py-1 leading-[1.6]";

  /** What the host sees right now (filter + search) is what gets exported. */
  function reportInfo(): ReportInfo {
    const r = c.report;
    const now = new Date();
    const pad = (n: number) => String(n).padStart(2, "0");
    const time = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
    const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
    return {
      fileBase: `rsvp-${inv.slug}`,
      namesKm,
      namesEn: names,
      eventDate: inv.eventDate ? (lang === "km" ? formatKhmerDate(inv.eventDate) : formatEnglishDate(inv.eventDate)) : "",
      venue,
      filter: (filters.find(([v]) => v === filter)?.[1] ?? c.all) + (q.trim() ? ` · “${q.trim()}”` : ""),
      exportedAt: `${formatNumericDate(today, lang)} ${lang === "km" ? toKhmerNumerals(time) : time}`,
      stats: getRsvpStats(rows),
      rows,
      labels: {
        ...r,
        attending: t.rsvp.attending,
        notAttending: t.rsvp.notAttending,
        totalGuests: c.stats.total,
        cols: { no: r.no, ...c.cols },
        brand: "Chongdai",
      },
    };
  }

  async function exportXlsx() {
    const info = reportInfo();
    const file = `${info.fileBase}.xlsx`;
    try {
      const data = await buildRsvpXlsx(info);
      const href = URL.createObjectURL(new Blob([data], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }));
      Object.assign(document.createElement("a"), { href, download: file }).click();
      setTimeout(() => URL.revokeObjectURL(href), 1000);
      showToast(c.csvDone(file));
    } catch {
      showToast(c.export.failed);
    }
  }

  /** Prints the report from a hidden iframe; the print dialog's "Save as PDF" makes the file. */
  function exportPdf() {
    const doc = buildRsvpReportHtml(reportInfo(), {
      lang,
      number: (n) => formatNumber(n, lang),
      date: (d) => formatNumericDate(d, lang),
    });
    const frame = document.createElement("iframe");
    frame.setAttribute("aria-hidden", "true");
    frame.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden";
    frame.srcdoc = doc;
    frame.onload = async () => {
      const win = frame.contentWindow;
      if (!win) return;
      // Wait for the Khmer webfonts, or the PDF falls back to a system font.
      await Promise.all([
        win.document.fonts.load("16px 'Kantumruy Pro'"),
        win.document.fonts.load("16px Moul"),
        win.document.fonts.ready,
      ]).catch(() => {});
      const cleanup = () => setTimeout(() => frame.remove(), 500);
      win.addEventListener("afterprint", cleanup, { once: true });
      setTimeout(() => frame.isConnected && frame.remove(), 120_000);
      win.focus();
      win.print();
    };
    document.body.appendChild(frame);
    showToast(c.export.pdfToast);
  }

  function runExport(kind: "xlsx" | "pdf", menu: HTMLDetailsElement | null) {
    if (menu) menu.open = false;
    if (kind === "xlsx") exportXlsx();
    else exportPdf();
  }

  const replies = stats.attending + stats.notAttending;
  const pct = (n: number, of: number) => (of > 0 ? Math.min(100, Math.round((n / of) * 100)) : 0);
  const fmt = (n: number) => formatNumber(n, lang);
  const replyRate = pct(replies, stats.opened);
  const yesPct = pct(stats.attending, replies);
  const noPct = pct(stats.notAttending, replies);
  // pct: null means the tile has no bar (a total has nothing to be a share of).
  const tiles: { label: string; value: number; cls: string; bar: string; pct: number | null; sub: string; Icon: typeof EyeIcon }[] = [
    { label: c.stats.opened, value: stats.opened, cls: "text-charcoal", bar: "bg-body", pct: replyRate, sub: c.sub.replyRate(fmt(replyRate)), Icon: EyeIcon },
    { label: c.stats.attending, value: stats.attending, cls: "text-jade-ink", bar: "bg-jade", pct: yesPct, sub: c.sub.ofReplies(fmt(yesPct)), Icon: CheckIcon },
    { label: c.stats.notAttending, value: stats.notAttending, cls: "text-alert", bar: "bg-alert", pct: noPct, sub: c.sub.ofReplies(fmt(noPct)), Icon: CloseIcon },
    { label: c.stats.total, value: stats.totalGuests, cls: "text-gold-ink", bar: "bg-gold", pct: null, sub: c.sub.companions, Icon: NavGuestsIcon },
  ];

  /** Tabs follow the ARIA pattern: arrow keys, Home and End move between them; only the active one is in the Tab order. */
  function onTabKey(e: React.KeyboardEvent<HTMLDivElement>) {
    const i = tabs.indexOf(tab);
    const next =
      e.key === "ArrowRight" ? (i + 1) % tabs.length
      : e.key === "ArrowLeft" ? (i - 1 + tabs.length) % tabs.length
      : e.key === "Home" ? 0
      : e.key === "End" ? tabs.length - 1
      : -1;
    if (next < 0) return;
    e.preventDefault();
    pickTab(tabs[next]);
    document.getElementById(`tab-${tabs[next]}`)?.focus();
  }
  const filters: [Filter, string, number][] = [
    ["all", c.all, replies],
    ["yes", t.rsvp.attending, stats.attending],
    ["no", t.rsvp.notAttending, stats.notAttending],
  ];

  return (
    <HostShell
      session={session}
      active={view}
      invitation={inv}
      replyCount={all?.length}
      onView={showView}
      title={lang === "km" ? <span lang="km">{namesKm}</span> : <span lang="en">{names}</span>}
    >
      <main className="mx-auto flex max-w-[1200px] flex-col gap-3.5 px-4 pt-3.5 pb-10 lg:gap-5 lg:px-6 lg:pt-4">
        <DisplayControls className="hidden self-end lg:flex" />
        <Reveal onMount className="overflow-hidden rounded-3xl bg-white shadow-card">
          {/* Thin band in the template's colours ties the card to the invitation's look. */}
          <div aria-hidden className="h-1.5" style={{ background: `linear-gradient(90deg, ${tpl.theme.accent}, ${tpl.theme.bg === "#FFFFFF" ? tpl.theme.fg : tpl.theme.bg})` }} />
          <div className="flex items-center gap-4 p-4 lg:gap-6 lg:px-6 lg:py-5">
            {/* Mini cover in the template's own palette (data, so inline styles). */}
            <span
              aria-hidden
              className="h-27 w-20 shrink-0 rounded-lg p-1 shadow-card ring-1 ring-line lg:h-33 lg:w-24.5"
              style={{ background: tpl.theme.bg }}
            >
              <span
                lang="en"
                className="flex h-full flex-col items-center justify-center gap-1.5 rounded-[5px] border"
                style={{ borderColor: tpl.theme.accent, color: tpl.theme.fg }}
              >
                <Lotus size={20} color={tpl.theme.accent} strokeWidth={1.3} />
                <span className="font-serif text-lg leading-none italic lg:text-xl">
                  {one ? short(one.en).charAt(0) : <>{short(inv.groomEn).charAt(0)}&amp;{short(inv.brideEn).charAt(0)}</>}
                </span>
                <span className="h-px w-7" style={{ background: tpl.theme.accent }} />
              </span>
            </span>

            <div className="min-w-0 grow">
              <div className="flex flex-wrap items-center gap-1.5">
                <StatusBadge status={inv.status} />
                {live && <StatusBadge status="paid" />}
                <span className="hidden text-xs text-muted sm:inline">· {lang === "km" ? tpl.nameKm : tpl.nameEn}</span>
              </div>
              <h1 lang="km" className="mt-1 truncate text-xl leading-[1.6] font-bold text-charcoal lg:text-[30px]">{namesKm}</h1>
              {names !== namesKm && (
                <p lang="en" className="-mt-0.5 truncate font-serif text-base leading-snug text-gold-deep italic lg:text-xl">{names}</p>
              )}
              <ul className="mt-2.5 flex flex-wrap gap-1.5 text-xs text-ink-soft lg:mt-3 lg:gap-2 lg:text-[13px]">
                <li className={chip}>
                  <HeartIcon size={14} className="text-gold-deep" />
                  {t.eventType[tpl.eventType]}
                </li>
                {inv.eventDate && (
                  <li className={chip}>
                    <ClockIcon size={14} className="text-gold-deep" />
                    <span lang={lang}>{lang === "km" ? formatKhmerDate(inv.eventDate) : formatEnglishDate(inv.eventDate)}</span>
                  </li>
                )}
                {venue && (
                  <li className={cn(chip, "min-w-0 max-w-full")}>
                    <PinIcon size={14} className="shrink-0 text-gold-deep" />
                    <span lang={lang} className="truncate">{venue}</span>
                  </li>
                )}
              </ul>
            </div>
            {/* Phones: an icon button in the card (label for screen readers); desktop shows the label. */}
            <div className="flex shrink-0 flex-col items-end gap-3 self-start">
            <ButtonLink href={`/app/${inv.id}/edit`} variant="secondary" size="sm" aria-label={c.edit} title={c.edit} className="min-h-11 min-w-11 px-2.5 lg:px-3">
              <EditIcon size={16} />
              <span aria-hidden className="hidden xl:inline">{c.edit}</span>
            </ButtonLink>
            </div>
          </div>
        </Reveal>

        {/* Desktop: the four numbers in one row, then sharing beside the gift book (and the reply limit on Basic).
            Phones keep a single column with sharing first. */}
        {overview && (
        <div className="grid gap-3.5 lg:gap-5 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <Reveal onMount delay={0.08} className={cn("relative z-10 min-w-0", !failed && "lg:row-start-2", (failed || !(gifts.enabled || gifts.canUpgrade)) && "xl:col-span-2")}>
          {retention.kind === "online" ? (
            <>
              <ShareBar
                slug={inv.slug}
                title={names}
                message={shareMessage(inv, tpl.eventType)}
                layout="wide"
                className="h-full"
                note={
                  <>
                    <ClockIcon size={14} className="shrink-0 text-gold-deep" />
                    {c.retention.online(fmtDate(retention.until))}
                  </>
                }
              />
            </>
          ) : retention.kind === "ended" || retention.kind === "purged" || retention.kind === "offline" ? (
            <div role="status" className="rounded-3xl bg-white p-4 shadow-card lg:px-5">
              <p className="text-sm leading-[1.7] text-charcoal">
                {retention.kind === "ended"
                  ? c.retention.ended(fmtDate(retention.purgeOn), canDownload)
                  : retention.kind === "offline"
                    ? c.retention.offline(fmtDate(retention.purgeOn))
                    : c.retention.purged}
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-3 rounded-3xl bg-white p-4 shadow-card lg:flex-row lg:items-center lg:justify-between lg:px-5">
              <div className="flex flex-col gap-1">
                <p className="text-sm text-muted">{c.draftNote}</p>
                <p className="text-xs leading-[1.7] text-muted">{c.retention.draft(fmtDate(retention.deleteOn))}</p>
              </div>
              <ButtonLink href={`/app/${inv.id}/pay`} className="lg:shrink-0">{c.publishCta}</ButtonLink>
            </div>
          )}
        </Reveal>

        {/* Numbers only when they are real: hidden while the replies failed to load. */}
        {!failed && (
        <Stagger as="ul" onMount delay={0.15} stagger={0.07} className="grid grid-cols-2 gap-2.5 lg:row-start-1 lg:grid-cols-4 lg:gap-4 xl:col-span-2">
          {tiles.map((s) => (
            <StaggerItem as="li" key={s.label} className="flex flex-col rounded-3xl bg-white p-4 shadow-card lg:p-5">
              <div className="flex items-start justify-between gap-2">
                <span className="line-clamp-2 min-w-0 text-xs leading-[1.7] font-semibold text-muted lg:text-[13px]">{s.label}</span>
                <span aria-hidden className={cn("glass-tile flex size-9 shrink-0 items-center justify-center rounded-xl lg:size-10", s.cls)}>
                  <s.Icon size={18} />
                </span>
              </div>
              <CountUp
                value={s.value}
                format={(n) => formatNumber(n, lang)}
                className={cn("block text-[30px] leading-[1.3] font-bold tracking-tight lg:text-[38px]", s.cls)}
              />
              <div className="mt-auto pt-2">
                {s.pct !== null && (
                  <div aria-hidden className="h-1.5 overflow-hidden rounded-full bg-sand-light">
                    <motion.div
                      className={cn("h-full rounded-full", s.bar)}
                      initial={{ width: 0 }}
                      animate={{ width: `${s.pct}%` }}
                      transition={{ duration: 0.9, ease: EASE, delay: 0.3 }}
                    />
                  </div>
                )}
                <p className="mt-1.5 truncate text-[11.5px] text-muted lg:text-xs">{s.sub}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        )}

        {rsvpMax !== null && retention.kind === "online" && !failed && (
          <Reveal onMount delay={0.2} className="rounded-3xl bg-white p-4 shadow-card lg:px-5 xl:col-span-2">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <p className="text-sm font-semibold text-charcoal">{c.rsvpLimit.used(fmt(rsvpUsed), fmt(rsvpMax))}</p>
              <p className="text-xs text-muted">{c.rsvpLimit.coming(fmt(stats.totalGuests))}</p>
            </div>
            <div
              role="meter"
              aria-valuemin={0}
              aria-valuemax={rsvpMax}
              aria-valuenow={rsvpUsed}
              aria-label={c.rsvpLimit.used(fmt(rsvpUsed), fmt(rsvpMax))}
              className="mt-2 h-2 overflow-hidden rounded-full bg-sand-light"
            >
              <div
                className={cn("h-full rounded-full", rsvpFull ? "bg-alert" : rsvpNear ? "bg-gold" : "bg-jade")}
                style={{ width: `${Math.min(100, (rsvpUsed / rsvpMax) * 100)}%` }}
              />
            </div>
            <p className={cn("mt-2 text-xs leading-[1.7]", rsvpFull ? "font-semibold text-alert" : "text-muted")}>
              {rsvpFull ? c.rsvpLimit.full : rsvpNear ? c.rsvpLimit.near : c.rsvpLimit.hint}
            </p>
            <ButtonLink href={`/app/${inv.id}/pay`} variant={rsvpNear || rsvpFull ? "primary" : "secondary"} size="sm" className="mt-3">
              {c.rsvpLimit.upgrade(`${upgradePrice.usd} · ${upgradePrice.riel}`)}
            </ButtonLink>
          </Reveal>
        )}

        {/* Gift book card. Premium: fills the slot the reply limit takes on Basic. Basic: locked, under the limit. */}
        {(gifts.enabled || gifts.canUpgrade) && !failed && (
          <Reveal onMount delay={0.2} className="min-w-0 lg:row-start-3 xl:col-start-2 xl:row-start-2">
            <GiftLedger invitation={inv} access={gifts} card />
          </Reveal>
        )}

        </div>
        )}

        {/* The guest list doesn't clip, so its row menus (⋯) can open past the card's bottom edge. */}
        <Reveal
          as="section"
          onMount
          delay={0.25}
          aria-labelledby="rsvp-title"
          className={cn("rounded-3xl bg-white shadow-card", tab === "replies" && "overflow-hidden")}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 px-3.5 py-3 lg:px-5 lg:py-4">
            {tabs.length > 1 && (
              // Phones: the two lists share one card. From `lg` the sidebar switches between them.
              <div role="tablist" aria-label={c.rsvps} onKeyDown={onTabKey} className="flex max-w-full lg:hidden min-w-0 gap-1 overflow-x-auto rounded-2xl bg-sand p-1">
                {tabs.map((key) => {
                  const on = tab === key;
                  const locked = (key === "guests" && !guestsEnabled);
                  return (
                    <button
                      key={key}
                      id={`tab-${key}`}
                      type="button"
                      role="tab"
                      aria-selected={on}
                      aria-controls={`panel-${key}`}
                      tabIndex={on ? 0 : -1}
                      onClick={() => pickTab(key)}
                      className={cn(
                        "flex min-h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-xl px-2.5 text-sm leading-[1.6] font-semibold whitespace-nowrap transition-colors sm:px-3",
                        on ? "bg-white text-charcoal shadow-card" : "text-muted hover:text-charcoal",
                      )}
                    >
                      <span>{key === "replies" ? c.rsvps : c.guests.tab}</span>
                      {key === "replies" && (
                        <span className="rounded-full bg-maroon px-1.5 text-[11px] leading-[1.7] text-white">{fmt(all?.length ?? 0)}</span>
                      )}
                      {locked && <LockIcon size={13} className="text-gold-deep" />}
                    </button>
                  );
                })}
              </div>
            )}
            <div className={cn(tabs.length > 1 && "max-lg:hidden")}>
              <h2 id="rsvp-title" className="flex items-center gap-2 text-base leading-[1.6] font-bold lg:text-lg">
                {tab === "guests" ? c.guests.title : c.rsvps}
                {tab === "replies" && (
                  <span className="rounded-full bg-maroon px-2 text-xs leading-[1.7] font-semibold text-white">{fmt(all?.length ?? 0)}</span>
                )}
              </h2>
              {tab === "replies" && <p className="hidden text-xs text-muted sm:block">{c.rsvpsHint}</p>}
            </div>
            {tab !== "replies" ? null : !canDownload ? (
              <span
                aria-disabled
                title={c.export.premiumOnly}
                className="flex min-h-11 shrink-0 items-center gap-1.5 rounded-card border-[1.5px] border-line px-3.5 text-sm font-semibold text-maroon"
              >
                <span className="flex items-center gap-1.5 opacity-45">
                  <DownloadIcon size={16} />
                  {c.export.button}
                </span>
                <Badge tone="gold">{t.tier.premium}</Badge>
                <span className="sr-only">{c.export.premiumOnly}</span>
              </span>
            ) : rows.length === 0 ? (
              <span aria-disabled className="flex min-h-11 shrink-0 items-center gap-1.5 rounded-card border-[1.5px] border-line px-3.5 text-sm font-semibold text-maroon opacity-45">
                <DownloadIcon size={16} />
                {c.export.button}
              </span>
            ) : (
              <details ref={exportMenu} className="group relative shrink-0">
                <summary className="flex min-h-11 cursor-pointer list-none items-center gap-1.5 rounded-card border-[1.5px] border-line px-3.5 text-sm font-semibold text-maroon transition-colors hover:border-line-strong hover:bg-sand-light group-open:border-line-strong group-open:bg-sand-light [&::-webkit-details-marker]:hidden">
                  <DownloadIcon size={16} />
                  {c.export.button}
                  <ChevronRightIcon size={14} className="rotate-90 transition-transform group-open:-rotate-90" />
                </summary>
                <div className="absolute right-0 z-20 mt-1.5 w-64 rounded-card bg-white p-1.5 shadow-lift ring-1 ring-line">
                  {([
                    ["xlsx", c.export.xlsx, c.export.xlsxHint],
                    ["pdf", c.export.pdf, c.export.pdfHint],
                  ] as const).map(([kind, label, hint]) => (
                    <button
                      key={kind}
                      type="button"
                      onClick={() => runExport(kind, exportMenu.current)}
                      className="flex min-h-12 w-full cursor-pointer items-center gap-3 rounded-lg px-2.5 py-2 text-left hover:bg-sand-light"
                    >
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold text-charcoal">{label}</span>
                        <span className="block truncate text-xs text-muted">{hint}</span>
                      </span>
                    </button>
                  ))}
                </div>
              </details>
            )}
          </div>

          {tab === "guests" ? (
            <div id="panel-guests" role="tabpanel" aria-labelledby="tab-guests">
              <GuestList invitation={inv} rsvps={all ?? []} enabled={guestsEnabled} canUpgrade={guestsCanUpgrade} embedded />
            </div>
          ) : (
          <div id="panel-replies" role={tabs.length > 1 ? "tabpanel" : undefined} aria-labelledby={tabs.length > 1 ? "tab-replies" : undefined}>
          <div className="flex flex-col gap-2.5 border-y border-line bg-sand-light/60 px-3.5 py-3 lg:flex-row lg:items-center lg:justify-between lg:px-5">
            <div className="relative w-full lg:w-80">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted">
                <circle cx="11" cy="11" r="7" />
                <path d="M21 21l-4.3-4.3" />
              </svg>
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={c.search}
                aria-label={c.searchLabel}
                className={cn(inputClass, "glass-field min-h-11 pr-3 pl-10 text-[15px]")}
              />
            </div>
            {/* Segmented control: one pill track, the active option lifts out in white. */}
            <div role="group" aria-label={c.rsvps} className="flex rounded-2xl bg-sand p-1">
              {filters.map(([value, label, count]) => {
                const on = filter === value;
                return (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setFilter(value)}
                    className={cn(
                      "flex min-h-10 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-3.5 text-[13px] font-semibold whitespace-nowrap transition-colors lg:flex-none",
                      on ? "bg-white text-charcoal shadow-card" : "text-muted hover:text-charcoal",
                    )}
                  >
                    {label}
                    <span className={cn("rounded-full px-1.5 text-[11px] leading-[1.6]", on ? "bg-maroon text-white" : "bg-white/70 text-muted")}>
                      {fmt(count)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {failed ? (
            <LoadFailed message={c.loadFailed} retry={c.retry} onRetry={retryLoad} />
          ) : all === null ? (
            <LoadingBlock className="h-40" />
          ) : all.length === 0 ? (
            <div className="flex flex-col items-center px-6 py-10 text-center lg:py-14">
              <MailIcon size={34} strokeWidth={1.4} className="text-gold-deep" />
              <h3 className="mt-3 text-base leading-[1.6] font-bold">{c.noRsvpsTitle}</h3>
              <p className="mt-1 max-w-85 text-sm text-muted">{c.noRsvpsBody}</p>
            </div>
          ) : rows.length === 0 ? (
            <p role="status" className="px-4 py-8 text-center text-sm text-muted">{c.noMatch}</p>
          ) : (
            <>
              {/* Mobile: cards */}
              <ul className="flex flex-col lg:hidden">
                {shownCards.map((r) => (
                  <li
                    key={r.id}
                    className="flex gap-3 border-t border-sand px-3.5 py-3 first:border-t-0"
                  >
                    <span aria-hidden className={cn("flex size-9 shrink-0 items-center justify-center rounded-full font-bold", r.attending ? "bg-gold-soft text-gold-ink" : "bg-sand text-muted")}>
                      {r.guestName.charAt(0)}
                    </span>
                    <div className="min-w-0 grow">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate font-semibold">{r.guestName}</span>
                        <span className="shrink-0 text-xs text-muted">{formatShortDate(r.createdAt, lang)}</span>
                      </div>
                      <div className="mt-0.5 flex items-center gap-2 text-xs">
                        <Badge tone={r.attending ? "jade" : "rose"}>{r.attending ? t.rsvp.attending : t.rsvp.notAttending}</Badge>
                        {r.attending && <span className="text-muted">{formatNumber(r.partySize, lang)} {c.people}</span>}
                      </div>
                      {r.message && <p className="mt-1 text-[13px] text-ink-soft">{r.message}</p>}
                    </div>
                  </li>
                ))}
              </ul>

              {/* Desktop: table */}
              <div className="hidden overflow-x-auto lg:block">
                <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="text-xs text-muted">
                      {([
                        ["name", c.cols.name, "pl-3"],
                        ["status", c.cols.status, ""],
                        ["people", c.cols.people, ""],
                      ] as const).map(([key, label, pad]) => (
                        <SortHeader key={key} label={label} active={sort.key === key} dir={sort.dir} onClick={() => sortBy(key)} className={pad} />
                      ))}
                      <th scope="col" className="px-3 py-2.5 font-semibold">{c.cols.message}</th>
                      <SortHeader label={c.cols.date} active={sort.key === "date"} dir={sort.dir} onClick={() => sortBy("date")} className="pr-3" />
                    </tr>
                  </thead>
                  <tbody>
                    {shownRows.map((r) => (
                      <tr key={r.id} className="border-t border-sand">
                        <td className="px-5 py-3 font-semibold">{r.guestName}</td>
                        <td className="px-3 py-3">
                          <Badge tone={r.attending ? "jade" : "rose"}>{r.attending ? t.rsvp.attending : t.rsvp.notAttending}</Badge>
                        </td>
                        <td className="px-3 py-3">{r.attending ? formatNumber(r.partySize, lang) : "—"}</td>
                        <td className="px-3 py-3 text-ink-soft">{r.message ?? ""}</td>
                        <td className="px-5 py-3 whitespace-nowrap text-muted">{formatShortDate(r.createdAt, lang)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {overview && rows.length > OVERVIEW_REPLIES && (
                <button
                  type="button"
                  onClick={() => showView("replies")}
                  className="flex min-h-12 w-full cursor-pointer items-center justify-between gap-2 border-t border-line px-4 text-sm leading-[1.6] font-semibold text-maroon transition-colors hover:bg-sand-light lg:px-5"
                >
                  {c.seeAll(fmt(rows.length))}
                  <ChevronRightIcon size={16} />
                </button>
              )}
            </>
          )}
          </div>
          )}
        </Reveal>
      </main>
    </HostShell>
  );
}

/** A table header that sorts its column; `aria-sort` tells screen readers which one is active. */
function SortHeader({ label, active, dir, onClick, className }: { label: string; active: boolean; dir: "asc" | "desc"; onClick: () => void; className?: string }) {
  return (
    <th scope="col" aria-sort={active ? (dir === "asc" ? "ascending" : "descending") : undefined} className={cn("px-1 py-1 font-semibold", className)}>
      <button
        type="button"
        onClick={onClick}
        className={cn("flex min-h-10 cursor-pointer items-center gap-1 rounded-lg px-2 hover:text-charcoal", active && "text-charcoal")}
      >
        {label}
        <ChevronRightIcon size={13} className={cn("transition-transform", dir === "asc" ? "-rotate-90" : "rotate-90", !active && "opacity-0")} />
      </button>
    </th>
  );
}
