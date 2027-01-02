"use client";

import Image from "next/image";
import Link from "next/link";
import { LogoImage } from "@/components/ui/Header";
import {
  CloseIcon, LockIcon, MailIcon, NavEditIcon, NavGiftIcon, NavGuestsIcon, NavListIcon, NavNewIcon,
  NavOverviewIcon, NavRepliesIcon, SidebarIcon, SignOutIcon, UserIcon,
} from "@/components/ui/Icons";
import { cn } from "@/lib/cn";
import { oneName } from "@/lib/event-names";
import { useContent, useLanguage } from "@/lib/i18n";
import { formatNumber } from "@/lib/khmer";
import { PLANS, getTemplate, templates, type Template } from "@/lib/mock-data";
import { signOut as storeSignOut, type Draft, type Session } from "@/lib/store";
import { dashboardContent } from "@/modules/dashboard/content";
import { giftLedgerAccess } from "@/modules/dashboard/lib/gift-ledger";
import { retentionState } from "@/modules/retention/lib/policy";

/** Sections of the invitation dashboard that the sidebar switches between (`?view=`). */
export type DashboardView = "overview" | "replies" | "guests";
export type HostNavId = "list" | "new" | "gifts" | "profile" | DashboardView;

export type HostSidebarProps = {
  session: Session;
  active?: HostNavId;
  /** The invitation being managed: shows its own section. */
  invitation?: Draft;
  /** On the list page: shortcuts to the host's invitations. */
  invitations?: Draft[];
  replyCount?: number;
  /** On the dashboard itself: switch section without loading the page again. */
  onView?: (view: DashboardView) => void;
  /** Opens the "Contact admin" dialog. */
  onContact: () => void;
  collapsed: boolean;
  onToggle: () => void;
  /** Inside the phone menu: the header button closes it instead of collapsing the sidebar. */
  drawer?: boolean;
  /** Called when a link is followed (closes the phone menu). */
  onNavigate?: () => void;
};

/** How many shortcuts the list page's sidebar shows. */
const MAX_SHORTCUTS = 5;

/** Given name ("Sok Dara" -> "Dara"); empty until the host fills it in. */
const short = (name: string) => name.trim().split(/\s+/).at(-1) ?? "";

export function HostSidebar({
  session, active, invitation: inv, invitations, replyCount, onView, onContact, collapsed, onToggle, drawer = false, onNavigate,
}: HostSidebarProps) {
  const c = useContent(dashboardContent);
  const { lang, t } = useLanguage();
  const n = c.nav;

  const names = (d: Draft) => {
    const one = oneName(d);
    if (one) return one[lang] || n.untitled;
    const pair = lang === "km" ? [d.groomKm, d.brideKm] : [d.groomEn, d.brideEn];
    return pair.some((x) => x.trim()) ? pair.map((x) => short(x) || "—").join(" & ") : n.untitled;
  };

  async function signOut() {
    await storeSignOut();
    // Full reload so no page kept alive by navigation still holds this user's data.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.href = "/";
  }

  const live = inv?.status === "live";
  const online = !!inv && retentionState(inv).kind === "online";
  const guestsEnabled = online && !!inv.paidTier && PLANS[inv.paidTier].personalLinks;
  const guestsLocked = online && inv.paidTier === "basic";
  const gifts = inv && giftLedgerAccess(inv);

  const viewLink = (view: DashboardView) => ({
    href: `/app/${inv?.id}/dashboard${view === "overview" ? "" : `?view=${view}`}`,
    active: active === view,
    onClick: (e: React.MouseEvent) => {
      // Plain clicks switch in place; new-tab clicks keep the browser's behaviour.
      if (onView && !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)) {
        e.preventDefault();
        onView(view);
      }
      onNavigate?.();
    },
  });
  const item = { collapsed, onClick: onNavigate };
  const shortcuts = invitations?.slice(0, MAX_SHORTCUTS) ?? [];

  return (
    <aside className="flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-card">
      <div className={cn("flex shrink-0 items-center justify-between gap-1 px-4 pt-4 pb-3", collapsed && "flex-col px-3")}>
        <Link
          href="/"
          aria-label={`${t.brand.nameKm} ${t.brand.name}`}
          className="flex min-h-11 items-center rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          {collapsed ? (
            <Image src="/brand/app-icon.svg" alt="" width={40} height={40} unoptimized className="size-10 rounded-[10px]" />
          ) : (
            <LogoImage className="h-11 w-auto" />
          )}
        </Link>
        <HeaderButton label={drawer ? n.closeMenu : collapsed ? n.expand : n.collapse} expanded={drawer ? undefined : !collapsed} onClick={onToggle}>
          {drawer ? <CloseIcon size={20} /> : <SidebarIcon size={20} />}
        </HeaderButton>
      </div>

      <nav aria-label={n.label} className={cn("flex min-h-0 grow flex-col overflow-x-hidden overflow-y-auto border-t border-line pt-3 pb-4", collapsed ? "mx-3" : "mx-4")}>
        <ul className="flex flex-col gap-1">
          <NavLink {...item} href="/app" label={c.myInv} icon={<NavListIcon size={21} />} active={active === "list"} />
          <NavLink {...item} href="/app/new" label={c.newInv} icon={<NavNewIcon size={21} />} active={active === "new"} />
        </ul>

        {inv && (
          <>
            <GroupLabel collapsed={collapsed}>{names(inv)}</GroupLabel>
            <ul className="flex flex-col gap-1">
              <NavLink collapsed={collapsed} {...viewLink("overview")} label={n.overview} icon={<NavOverviewIcon size={21} />} />
              {live && (
                <NavLink
                  collapsed={collapsed}
                  {...viewLink("replies")}
                  label={c.detail.rsvps}
                  icon={<NavRepliesIcon size={21} />}
                  badge={replyCount ? formatNumber(replyCount, lang) : undefined}
                />
              )}
              {(guestsEnabled || guestsLocked) && (
                <NavLink collapsed={collapsed} {...viewLink("guests")} label={c.detail.guests.tab} icon={<NavGuestsIcon size={21} />} locked={guestsLocked ? t.tier.premium : undefined} />
              )}
              {gifts && (gifts.enabled || gifts.canUpgrade) && (
                <NavLink {...item} href={`/app/${inv.id}/gifts`} label={c.detail.gifts.book.title} icon={<NavGiftIcon size={21} />} active={active === "gifts"} locked={gifts.enabled ? undefined : t.tier.premium} />
              )}
              <NavLink {...item} href={`/app/${inv.id}/edit`} label={n.edit} icon={<NavEditIcon size={21} />} />
            </ul>
          </>
        )}

        {shortcuts.length > 0 && (
          <>
            <GroupLabel collapsed={collapsed}>{n.open}</GroupLabel>
            <ul className="flex flex-col gap-1">
              {shortcuts.map((d) => {
                const tpl = getTemplate(d.templateId) ?? templates[0];
                return (
                  <NavLink
                    {...item}
                    key={d.id}
                    href={`/app/${d.id}/${d.status === "live" ? "dashboard" : "edit"}`}
                    label={names(d)}
                    sub={`${t.eventType[tpl.eventType]} · ${t.status[d.status]}`}
                    icon={<Swatch theme={tpl.theme} />}
                  />
                );
              })}
            </ul>
          </>
        )}

        <GroupLabel collapsed={collapsed}>{n.account}</GroupLabel>
        <ul className="flex flex-col gap-1">
          <NavLink {...item} href="/app/profile" label={c.profile.title} icon={<UserIcon size={21} strokeWidth={1.7} />} active={active === "profile"} />
          <li>
            <button type="button" onClick={onContact} aria-haspopup="dialog" title={collapsed ? c.contact.title : undefined} className={cn(rowClass(collapsed, false), "cursor-pointer")}>
              <span className="flex w-6 shrink-0 justify-center"><MailIcon size={21} strokeWidth={1.7} /></span>
              <span className={cn(collapsed ? "sr-only" : "min-w-0 grow truncate")}>{c.contact.title}</span>
            </button>
          </li>
        </ul>
      </nav>

      {/* The account, with the way out of it. */}
      <div className={cn("m-3 mt-0 shrink-0 glass-tile rounded-2xl", collapsed ? "flex flex-col items-center gap-1 py-2" : "p-1.5")}>
        <div className={cn("flex items-center gap-3", !collapsed && "px-2 py-2")} title={collapsed ? (session.name ?? session.email) : undefined}>
          <span aria-hidden className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gold text-[15px] font-bold text-charcoal ring-2 ring-gold/30">
            {(session.name || session.email || "?").charAt(0).toUpperCase()}
          </span>
          <div className={cn("min-w-0", collapsed && "sr-only")}>
            {session.name && <p className="truncate text-sm leading-[1.6] font-semibold">{session.name}</p>}
            <p lang="en" className="truncate text-xs leading-[1.6] text-muted">{session.email ?? "Google"}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={signOut}
          title={collapsed ? c.signOut : undefined}
          className={cn(
            "flex min-h-11 cursor-pointer items-center gap-3 rounded-xl text-sm leading-[1.6] font-medium text-ink-soft transition-colors hover:bg-alert-soft hover:text-alert focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-gold",
            collapsed ? "size-11 justify-center" : "w-full px-2",
          )}
        >
          <span className={cn("flex shrink-0 justify-center", !collapsed && "w-10")}><SignOutIcon size={20} /></span>
          <span className={cn(collapsed && "sr-only")}>{c.signOut}</span>
        </button>
      </div>
    </aside>
  );
}

const rowClass = (collapsed: boolean, active: boolean) =>
  cn(
    "relative flex min-h-12 w-full shrink-0 items-center gap-3 rounded-xl text-left text-sm leading-[1.6] no-underline transition-colors",
    "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-gold",
    collapsed ? "justify-center" : "px-3",
    active ? "bg-maroon font-semibold text-white shadow-[0_10px_20px_-12px_rgba(15,40,21,0.8)]" : "font-medium text-charcoal hover:bg-sand",
  );

type NavLinkProps = {
  href: string;
  label: string;
  /** Smaller second line. */
  sub?: string;
  icon: React.ReactNode;
  collapsed: boolean;
  active?: boolean;
  badge?: string;
  /** Plan name to show with a lock: the host's plan doesn't include this yet. */
  locked?: string;
  onClick?: (e: React.MouseEvent) => void;
};

function NavLink({ href, label, sub, icon, collapsed, active = false, badge, locked, onClick }: NavLinkProps) {
  return (
    <li>
      <Link href={href} onClick={onClick} aria-current={active ? "page" : undefined} title={collapsed ? label : undefined} className={rowClass(collapsed, active)}>
        <span className={cn("flex w-6 shrink-0 justify-center", active && "text-gold-light")}>{icon}</span>
        <span className={cn(collapsed ? "sr-only" : "min-w-0 grow")}>
          <span className="block truncate">{label}</span>
          {sub && <span className="block truncate text-xs leading-[1.6] font-normal text-muted">{sub}</span>}
        </span>
        {badge && (
          <span
            className={cn(
              "flex items-center justify-center rounded-full font-semibold",
              active ? "bg-gold-light text-wine" : "bg-maroon text-white",
              collapsed ? "absolute top-0 right-0.5 h-5 min-w-5 px-1 text-[11px]" : "h-6 min-w-7 shrink-0 px-2 text-xs",
            )}
          >
            {badge}
          </span>
        )}
        {locked && (
          <span className={cn(active ? "text-gold-light" : "text-gold-deep", collapsed ? "absolute top-1 right-1" : "shrink-0")}>
            <LockIcon size={14} />
            <span className="sr-only">{locked}</span>
          </span>
        )}
      </Link>
    </li>
  );
}

/** A tiny cover in the invitation's own colours (template data, so inline styles). */
function Swatch({ theme }: { theme: Template["theme"] }) {
  return (
    <span aria-hidden className="flex h-8 w-6 rounded-[5px] p-0.5 shadow-card" style={{ background: theme.bg }}>
      <span className="grow rounded-[3px] border" style={{ borderColor: theme.accent }} />
    </span>
  );
}

function GroupLabel({ collapsed, children }: { collapsed: boolean; children: React.ReactNode }) {
  return collapsed ? (
    <div aria-hidden className="mx-2 my-3 h-px shrink-0 bg-line" />
  ) : (
    <p className="mt-5 mb-1.5 shrink-0 truncate px-3 text-xs leading-[1.7] font-semibold text-muted">{children}</p>
  );
}

function HeaderButton({ label, expanded, onClick, children }: { label: string; expanded?: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      aria-expanded={expanded}
      className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-card text-ink-soft transition-colors hover:bg-sand-light hover:text-charcoal"
    >
      {children}
    </button>
  );
}
