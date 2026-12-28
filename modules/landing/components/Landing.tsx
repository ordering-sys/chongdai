"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EASE } from "@/components/motion/Motion";
import { ButtonLink } from "@/components/ui/Button";
import { Logo, LogoImage } from "@/components/ui/Header";
import { useTheme } from "@/components/ui/useTheme";
import { DisplayControls } from "@/components/ui/DisplayControls";
import {
  ArrowUpIcon, CloseIcon, FacebookIcon, GridIcon, MailIcon, MenuIcon, PhoneIcon, PinIcon, PlusIcon, SendIcon, UserIcon,
} from "@/components/ui/Icons";
import { cn } from "@/lib/cn";
import { COMPANY, isPlaceholder } from "@/lib/company";
import { useContent, useLanguage } from "@/lib/i18n";
import type { Template } from "@/lib/mock-data";
import { useAnchorScroll } from "@/modules/landing/hooks/useAnchorScroll";
import { landingContent } from "@/modules/landing/content";
import type { HomeTemplate } from "@/modules/landing/lib/home-designs";
import { ChatWidget } from "@/modules/assistant/components/ChatWidget";
import { useSession } from "@/modules/auth/components/RequireSession";
import { useStartHref } from "@/modules/landing/hooks/useStartHref";
import { Faq } from "./Faq";
import { FinalCta } from "./FinalCta";
import { ForGuests } from "./ForGuests";
import { Hero, WorksWith } from "./Hero";
import { HowItWorks } from "./HowItWorks";
import { Pricing } from "./Pricing";
import { TemplatePreview } from "./TemplatePreview";
import { TemplateShowcase } from "./TemplateShowcase";

export function Landing({ homeTemplates }: { homeTemplates: HomeTemplate[] | null }) {
  const [preview, setPreview] = useState<Template | null>(null);
  const onClick = useAnchorScroll();
  const { dark } = useTheme();
  // The status bar takes the colour at the top of the page, in both modes.
  useEffect(() => {
    const color = getComputedStyle(document.body).getPropertyValue("--color-hero").trim();
    if (color) document.querySelector('meta[name="theme-color"]')?.setAttribute("content", color);
  }, [dark]);
  return (
    <>
      {/* Quick taps never zoom the page, and a long press on a button doesn't select its label. */}
      <div id="top" onClick={onClick} className="bg-page text-body [&_:is(a,button)]:touch-manipulation [&_button]:select-none">
        <LandingHeader />
        <main>
          <Hero />
          <WorksWith />
          <TemplateShowcase home={homeTemplates} onPreview={setPreview} />
          <HowItWorks />
          <ForGuests />
          <Pricing />
          <Faq />
          <FinalCta />
        </main>
        <Footer />
        <ChatWidget />
      </div>
      {/* The invitation inside keeps its own colours in dark mode (`.light-surface`). */}
      <TemplatePreview template={preview} onClose={() => setPreview(null)} />
    </>
  );
}

function LandingHeader() {
  const c = useContent(landingContent);
  const { t } = useLanguage();
  // Signed-in hosts see "Dashboard" (→ /app) instead of "Sign in". While the session is
  // still loading, the slot stays invisible (but keeps its size) so the label doesn't flicker.
  const { loading, session } = useSession();
  const start = useStartHref();
  const account = session
    ? { href: "/app", label: c.dashboard, Icon: GridIcon }
    : { href: "/signin", label: t.common.signIn, Icon: UserIcon };
  const nav = [
    ["#templates", c.nav.templates],
    ["#how", c.nav.how],
    ["#pricing", c.nav.pricing],
    ["#faq", c.nav.faq],
  ] as const;
  const [open, setOpen] = useState(false);
  const active = useActiveSection(nav.map(([href]) => href.slice(1)));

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
      <div className="relative z-10 glass-pane glass-pane-bar flex min-h-[72px] items-center justify-between gap-3 rounded-[18px] py-1.5 pr-2.5 pl-3 lg:grid lg:grid-cols-[auto_1fr_auto] lg:gap-4 lg:pl-4 xl:gap-6">
        <Logo />

        <nav aria-label={c.nav.label} className="hidden items-center justify-self-center lg:flex xl:gap-1">
          {nav.map(([href, label]) => {
            const on = active === href.slice(1);
            return (
              <a
                key={href}
                href={href}
                aria-current={on ? "location" : undefined}
                className={cn(
                  "group relative flex min-h-11 items-center px-2.5 text-sm leading-[1.6] font-medium whitespace-nowrap no-underline transition-colors xl:px-3.5",
                  on ? "text-heading" : "text-body hover:text-heading",
                )}
              >
                {label}
                <span
                  aria-hidden
                  className={cn(
                    "absolute inset-x-2.5 bottom-1.5 h-0.5 xl:inset-x-3.5 origin-center rounded-full bg-gold transition-transform duration-150",
                    on ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                  )}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center justify-end gap-1.5 lg:gap-2.5">
          <DisplayControls />
          <span aria-hidden className="hidden h-6 w-px bg-line lg:block" />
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
          <ButtonLink href={start} size="sm" className="group whitespace-nowrap max-lg:hidden">
            <span className="flex size-5 items-center justify-center rounded-full bg-footer/20">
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
                {nav.map(([href, label]) => {
                  const on = active === href.slice(1);
                  return (
                    <li key={href}>
                      <a
                        href={href}
                        onClick={() => setOpen(false)}
                        aria-current={on ? "location" : undefined}
                        className={cn(
                          "flex min-h-12 items-center justify-between border-b border-line text-[15px] leading-[1.6] font-medium no-underline transition-colors active:bg-sand",
                          on ? "text-heading" : "text-body",
                        )}
                      >
                        {label}
                      </a>
                    </li>
                  );
                })}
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

function Footer() {
  const c = useContent(landingContent);
  const { lang, setLang } = useLanguage();
  const product = [
    ["#templates", c.nav.templates],
    ["#how", c.nav.how],
    ["#pricing", c.nav.pricing],
    ["#faq", c.nav.faq],
  ] as const;
  // "Follow us" stays hidden until a link is set in lib/company.ts.
  const socials = [
    { href: COMPANY.telegram, label: "Telegram", Icon: SendIcon },
    { href: COMPANY.facebook, label: "Facebook", Icon: FacebookIcon },
  ].filter((s) => !isPlaceholder(s.href));
  const link = "flex min-h-11 items-center text-body no-underline transition-colors hover:text-gold-deep active:text-gold-deep lg:min-h-9";
  const heading = "mb-2 text-[13px] font-semibold text-gold-deep";

  return (
    <footer className="glass-light glass-light-end text-sm text-body">
      <div className="mx-auto max-w-[1240px] px-3 pb-3 lg:px-5 lg:pb-6">
        <div className="glass-pane glass-pane-flat rounded-[28px] px-5 pt-8 pb-3 lg:px-12 lg:pt-12 lg:pb-5">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-[1.6fr_1fr_1fr_1.3fr] lg:gap-10">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <div role="img" aria-label="ចងដៃ Chongdai">
              <LogoImage className="-ml-1.5 h-auto w-[180px] lg:w-[210px]" />
            </div>
            <p className="mt-2 max-w-[300px]">{c.hero.badge}</p>
            {socials.length > 0 && (
            <>
            <p className="mt-5 mb-2.5 text-xs font-semibold text-gold-deep">{c.footer.follow}</p>
            <div className="flex gap-2.5">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  title={label}
                  className="flex size-11 items-center justify-center rounded-full bg-raised text-heading ring-1 ring-line-strong transition-colors hover:bg-gold hover:text-wine"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
            </>
            )}
          </div>

          {/* Product links */}
          <nav aria-label={c.footer.product}>
            <p className={heading}>{c.footer.product}</p>
            <ul>
              {product.map(([href, label]) => (
                <li key={href}><a href={href} className={link}>{label}</a></li>
              ))}
            </ul>
          </nav>

          {/* Legal links */}
          <nav aria-label={c.legal.label}>
            <p className={heading}>{c.legal.label}</p>
            <ul>
              <li><Link href="/privacy" className={link}>{c.legal.privacy}</Link></li>
              <li><Link href="/terms" className={link}>{c.legal.terms}</Link></li>
            </ul>
          </nav>

          {/* Contact (company details live in lib/company.ts) */}
          <div className="col-span-2 lg:col-span-1">
            <p className={heading}>{c.footer.contact}</p>
            <ul className="flex flex-col">
              {/* Placeholders in lib/company.ts stay hidden until real details are filled in. */}
              {!isPlaceholder(COMPANY.email) && (
                <li>
                  <a href={`mailto:${COMPANY.email}`} lang="en" className={cn(link, "gap-2.5")}>
                    <MailIcon size={16} className="shrink-0 text-gold-ink" />
                    {COMPANY.email}
                  </a>
                </li>
              )}
              {!isPlaceholder(COMPANY.phone) && (
                <li>
                  <a href={`tel:${COMPANY.phone}`} lang="en" className={cn(link, "gap-2.5")}>
                    <PhoneIcon size={16} className="shrink-0 text-gold-ink" />
                    {COMPANY.phone}
                  </a>
                </li>
              )}
              <li className="flex min-h-11 items-center gap-2.5 lg:min-h-9">
                <PinIcon size={16} className="shrink-0 text-gold-ink" />
                {lang === "km" ? COMPANY.cityKm : COMPANY.cityEn}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col gap-3 border-t border-heading/15 pt-4 text-[13px] text-ink-soft lg:mt-8 lg:flex-row lg:items-center lg:justify-between">
          <div lang="en">© 2026 Chongdai{isPlaceholder(COMPANY.name) ? "" : ` · ${COMPANY.name}`}</div>
          {/* Room for the help chat button, which sits over this corner until the page is wider than the footer. */}
          <div className="flex items-center justify-between gap-5 pr-16 min-[1400px]:pr-0">
            <span>{c.footer.made}</span>
            {/* A real link, so search engines find the other language too. */}
            {lang === "km" ? (
              <Link href="/en" lang="en" hrefLang="en" className="flex min-h-11 items-center text-body underline underline-offset-4">English</Link>
            ) : (
              <Link href="/" lang="km" hrefLang="km" onClick={() => setLang("km")} className="flex min-h-11 items-center text-body underline underline-offset-4">ខ្មែរ</Link>
            )}
            <a href="#top" className="flex min-h-11 items-center gap-1.5 font-semibold text-gold-deep no-underline transition-colors hover:text-heading">
              {c.footer.top}
              <ArrowUpIcon size={14} />
            </a>
          </div>
        </div>
        </div>
      </div>
    </footer>
  );
}
