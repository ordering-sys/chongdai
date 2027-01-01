"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EASE } from "@/components/motion/Motion";
import { ButtonLink } from "@/components/ui/Button";
import { DisplayControls } from "@/components/ui/DisplayControls";
import { Logo } from "@/components/ui/Header";
import { ChevronRightIcon, CloseIcon, GridIcon, MenuIcon, PlusIcon, UserIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";
import { useContent, useLanguage } from "@/lib/i18n";
import { useSession } from "@/modules/auth/components/RequireSession";
import { landingContent } from "@/modules/landing/content";
import { useStartHref } from "@/modules/landing/hooks/useStartHref";
import { marketingContent } from "@/modules/marketing/content";
import { localPath, PAGE_PATHS, type MarketingPage } from "@/modules/marketing/lib/paths";

type SubItem = { href: string; title: string; sub: string; current: boolean };
/** A section of the home page, or a menu of other pages. */
type NavItem = { label: string } & ({ section: string; items?: undefined } | { items: SubItem[]; section?: undefined });

const SECTIONS = ["how", "pricing", "faq"] as const;

const NAV_LINK = "group relative flex min-h-11 items-center px-1.5 text-sm leading-[1.6] font-medium whitespace-nowrap no-underline transition-colors xl:px-3.5";
const MOBILE_LINK = "flex min-h-12 items-center text-[15px] leading-[1.6] font-medium no-underline transition-colors active:bg-sand";

/**
 * The navbar of the home page and the other public pages. `path`: this page's Khmer address, and `home`: the
 * home page's address, both left out on the home page itself, where section links glide instead.
 */
export function SiteHeader({ path, home = "" }: { path?: string; home?: string }) {
  const c = useContent(landingContent);
  const { t, lang } = useLanguage();
  const m = useContent(marketingContent).nav;
  // Signed-in hosts see "Dashboard" (→ /app) instead of "Sign in". While the session is
  // still loading, the slot stays invisible (but keeps its size) so the label doesn't flicker.
  const { loading, session } = useSession();
  const start = useStartHref();
  const account = session
    ? { href: "/app", label: c.dashboard, Icon: GridIcon }
    : { href: "/signin", label: t.common.signIn, Icon: UserIcon };
  const page = (key: MarketingPage): SubItem => ({
    href: localPath(lang, PAGE_PATHS[key]),
    ...m.pages[key],
    current: path === PAGE_PATHS[key] || !!path?.startsWith(`${PAGE_PATHS[key]}/`),
  });
  const nav: NavItem[] = [
    { label: c.nav.templates, items: [page("templates"), page("engagement")] },
    { label: c.nav.how, section: "how" },
    { label: c.nav.pricing, section: "pricing" },
    { label: m.guides, items: [page("wording"), page("gifts")] },
    { label: c.nav.faq, section: "faq" },
  ];
  const [open, setOpen] = useState(false);
  const active = useActiveSection(SECTIONS);

  // Close the mobile menu on Escape and when the screen grows to desktop.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 64rem)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-30 mx-auto max-w-[1240px] px-3 pt-3 lg:px-5">
      <div className="relative z-10 glass-pane glass-pane-bar flex min-h-[72px] items-center justify-between gap-3 rounded-[18px] py-1.5 pr-2.5 pl-3 lg:grid lg:grid-cols-[auto_1fr_auto] lg:gap-2 lg:pl-4 xl:gap-6">
        <Logo className="shrink-0" />

        <nav aria-label={c.nav.label} className="hidden items-center justify-self-center lg:flex xl:gap-1">
          {nav.map((item) => {
            if (item.items) return <NavMenu key={item.label} label={item.label} items={item.items} />;
            const on = active === item.section;
            return (
              <a key={item.label} href={`${home}#${item.section}`} aria-current={on ? "location" : undefined} className={cn(NAV_LINK, on ? "text-heading" : "text-body hover:text-heading")}>
                {item.label}
                <Underline on={on} />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center justify-end gap-1.5 xl:gap-2.5">
          <DisplayControls />
          <span aria-hidden className="hidden h-6 w-px bg-line xl:block" />
          {/* Icon-only between lg and xl, where the full label would squeeze the nav. */}
          <Link
            href={account.href}
            aria-label={account.label}
            title={account.label}
            aria-hidden={loading || undefined}
            tabIndex={loading ? -1 : undefined}
            className={cn(
              "group hidden min-h-11 min-w-11 items-center justify-center gap-2 rounded-xl px-2.5 text-sm font-semibold whitespace-nowrap text-heading no-underline transition-[color,background-color,opacity] duration-150 hover:bg-sand-light sm:flex xl:px-3",
              loading && "invisible opacity-0",
            )}
          >
            <account.Icon size={18} strokeWidth={2} />
            <span className="lg:hidden xl:inline">{account.label}</span>
          </Link>
          {/* max-lg:hidden, not hidden: the button's own inline-flex would win over a plain hidden. */}
          <ButtonLink data-guide="create" href={start} size="sm" className="group whitespace-nowrap max-lg:hidden">
            <span className="flex size-5 items-center justify-center rounded-full bg-footer/20 max-xl:hidden">
              <PlusIcon size={13} strokeWidth={2.6} />
            </span>
            {c.create}
          </ButtonLink>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="landing-menu"
            aria-label={open ? t.common.close : c.nav.menu}
            onClick={() => setOpen((v) => !v)}
            className="flex size-11 cursor-pointer items-center justify-center rounded-xl text-heading transition-colors hover:bg-sand active:bg-sand lg:hidden"
          >
            {open ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
          </button>
        </div>
      </div>


      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="scrim"
              aria-hidden
              onClick={() => setOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: EASE }}
              className="fixed inset-0 h-dvh touch-none bg-scrim lg:hidden"
            />
            <motion.div
              key="panel"
              id="landing-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: EASE }}
              className="absolute inset-x-3 top-full z-10 mt-2 max-h-[calc(100dvh-7rem)] overflow-y-auto overscroll-contain rounded-[18px] bg-raised px-4 pt-2 pb-5 shadow-lift lg:hidden"
            >
              <ul aria-label={c.nav.label} className="flex flex-col">
                {nav.map((item) =>
                  item.items ? (
                    <li key={item.label} className="border-b border-line py-2">
                      <p className="pt-1 text-[13px] leading-[1.6] font-semibold text-gold-deep">{item.label}</p>
                      <ul>
                        {item.items.map((sub) => (
                          <li key={sub.href}>
                            <Link
                              href={sub.href}
                              onClick={() => setOpen(false)}
                              aria-current={sub.current ? "page" : undefined}
                              className={cn(MOBILE_LINK, "pl-3", sub.current ? "text-heading" : "text-body")}
                            >
                              {sub.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </li>
                  ) : (
                    <li key={item.label}>
                      <a
                        href={`${home}#${item.section}`}
                        onClick={() => setOpen(false)}
                        aria-current={active === item.section ? "location" : undefined}
                        className={cn(MOBILE_LINK, "border-b border-line", active === item.section ? "text-heading" : "text-body")}
                      >
                        {item.label}
                      </a>
                    </li>
                  ),
                )}
              </ul>
              <div className="mt-4 flex flex-col gap-2.5">
                <ButtonLink href={start} fullWidth onClick={() => setOpen(false)}>
                  <PlusIcon size={16} strokeWidth={2.4} />
                  {c.create}
                </ButtonLink>
                {!loading && (
                  <ButtonLink href={account.href} variant="outline" fullWidth className="sm:hidden" onClick={() => setOpen(false)}>
                    <account.Icon size={16} />
                    {account.label}
                  </ButtonLink>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

/** Id of the section currently under the header, for the nav highlight. */
function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join(",");
  useEffect(() => {
    const els = key.split(",").map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    if (!els.length) return;
    const visible = new Map<string, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) visible.set(e.target.id, e.isIntersecting);
        setActive(els.find((el) => visible.get(el.id))?.id ?? null);
      },
      // A band just below the sticky header.
      { rootMargin: "-80px 0px -55% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [key]);
  return active;
}

function Underline({ on }: { on: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        "absolute inset-x-1.5 bottom-1.5 h-0.5 origin-center rounded-full bg-gold transition-transform duration-150 xl:inset-x-3.5",
        on ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
      )}
    />
  );
}

/** A navbar item that opens a list of pages: on hover with a mouse, or by a click, a tap or the keyboard. */
function NavMenu({ label, items }: { label: string; items: SubItem[] }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const openedAt = useRef(0);
  const id = useId();
  const on = items.some((item) => item.current);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      if (root.current?.contains(document.activeElement)) button.current?.focus();
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={root}
      className="relative"
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        if (!open) openedAt.current = e.timeStamp;
        setOpen(true);
      }}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      onBlur={(e) => !root.current?.contains(e.relatedTarget) && setOpen(false)}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        // A click just after hovering opened the menu means "open", so it must not close it again.
        onClick={(e) => setOpen((v) => !v || e.timeStamp - openedAt.current < 400)}
        className={cn(NAV_LINK, "cursor-pointer gap-1 rounded-lg focus-visible:outline-2 focus-visible:outline-gold", on || open ? "text-heading" : "text-body")}
      >
        {label}
        <ChevronRightIcon size={13} strokeWidth={2.4} className={cn("transition-transform duration-200", open ? "-rotate-90" : "rotate-90")} />
        <Underline on={on} />
      </button>
      {/* Always in the page, so search engines find the links; `invisible` keeps them from being tabbed into while closed. */}
      <div
        id={id}
        className={cn(
          "absolute top-full left-0 z-20 w-[300px] pt-2 transition-[opacity,translate,visibility] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1.5 opacity-0",
        )}
      >
        <ul className="rounded-card bg-raised p-1.5 shadow-lift">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={item.current ? "page" : undefined}
                className={cn("block rounded-lg px-3 py-2.5 no-underline transition-colors hover:bg-sand-light focus-visible:outline-2 focus-visible:outline-gold", item.current && "bg-sand-light")}
              >
                <span className="block text-[15px] leading-[1.6] font-semibold text-heading">{item.title}</span>
                <span className="block text-[13px] leading-[1.6] text-muted">{item.sub}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
