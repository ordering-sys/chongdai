"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { EASE, Reveal, SPRING, Stagger, StaggerItem, fadeUp } from "@/components/motion/Motion";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Header";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { Badge } from "@/components/ui/Badge";
import {
  ArrowUpIcon, CheckIcon, ChevronRightIcon, ClockIcon, CloseIcon, FacebookIcon, GiftIcon, GridIcon, MailIcon, MenuIcon, PhoneIcon, PinIcon, PlusIcon, MessengerIcon, SendIcon, TelegramIcon, UserIcon,
} from "@/components/ui/Icons";
import { PhoneMock } from "@/modules/landing/components/PhoneMock";
import { TemplateThumb } from "@/modules/designs/shared/TemplateThumb";
import { cn } from "@/lib/cn";
import { COMPANY, isPlaceholder } from "@/lib/company";
import { useContent, useLanguage } from "@/lib/i18n";
import { formatNumber } from "@/lib/khmer";
import { sampleInvitation, templates, type Template } from "@/lib/mock-data";
import { PreviewDialog } from "@/modules/designs/shared/PreviewDialog";
import { SampleBody } from "./SampleBody";
import { landingContent } from "@/modules/landing/content";
import { useSession } from "@/modules/auth/components/RequireSession";
import { useStartHref } from "@/modules/landing/hooks/useStartHref";
import { EnvelopeMock } from "./EnvelopeMock";
import { HowItWorks } from "./HowItWorks";
import { usePlanPrices } from "@/modules/plans/PlanPricesProvider";
import { oneDesignEach } from "@/modules/templates/lib/one-design-each";

const SAMPLE_INVITE = "/i/dara-sophea";

export function Landing() {
  return (
    <>
      <LandingHeader />
      <main id="top">
        <Hero />
        <HowItWorks />
        <Templates />
        <ForGuests />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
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
    ["#how", c.nav.how],
    ["#templates", c.nav.templates],
    ["#pricing", c.nav.pricing],
    ["#faq", c.nav.faq],
  ] as const;
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(8);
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

  const solid = scrolled || open;
  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: EASE }}
      className={cn(
        "sticky top-0 z-30 border-b border-line transition-[background-color,box-shadow] duration-300",
        solid ? "bg-white/90 shadow-[0_4px_16px_-8px_rgba(43,43,43,0.12)] backdrop-blur-md" : "bg-white",
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-[1200px] items-center justify-between gap-3 px-4 transition-[padding] duration-300 lg:grid lg:grid-cols-[auto_1fr_auto] lg:gap-4 lg:px-6 xl:gap-6",
          scrolled ? "py-2" : "py-3 lg:py-4",
        )}
      >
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
                  on ? "text-maroon" : "text-charcoal hover:text-maroon",
                )}
              >
                {label}
                <span
                  aria-hidden
                  className={cn(
                    "absolute inset-x-2.5 bottom-1.5 h-0.5 xl:inset-x-3.5 origin-center rounded-full bg-gold transition-transform duration-300",
                    on ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                  )}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center justify-end gap-1.5 lg:gap-2.5">
          <LanguageToggle flags />
          <span aria-hidden className="hidden h-6 w-px bg-line lg:block" />
          {/* Icon-only between lg and xl, where the full label would squeeze the nav. */}
          <Link
            href={account.href}
            aria-label={account.label}
            title={account.label}
            aria-hidden={loading || undefined}
            tabIndex={loading ? -1 : undefined}
            className={cn(
              "group hidden min-h-11 min-w-11 items-center justify-center gap-2 rounded-xl px-2.5 text-sm font-semibold whitespace-nowrap text-maroon no-underline transition-colors hover:bg-sand-light hover:text-maroon-dark sm:flex xl:px-3",
              loading && "invisible",
            )}
          >
            <account.Icon size={18} strokeWidth={2} />
            <span className="lg:hidden xl:inline">{account.label}</span>
          </Link>
          <ButtonLink href={start} size="sm" className="group hidden whitespace-nowrap lg:inline-flex">
            <span className="flex size-5 items-center justify-center rounded-full bg-white/20">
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
            className="flex size-11 cursor-pointer items-center justify-center rounded-xl text-maroon transition-colors hover:bg-sand lg:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? "close" : "menu"}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="flex"
              >
                {open ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
              </motion.span>
            </AnimatePresence>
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
              className="fixed inset-x-0 top-full bottom-0 h-dvh bg-scrim lg:hidden"
            />
            <motion.div
              key="panel"
              id="landing-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: EASE }}
              className="absolute inset-x-0 top-full border-b border-line bg-white px-4 pt-2 pb-5 lg:hidden"
            >
              <Stagger as="ul" onMount stagger={0.05} aria-label={c.nav.label} className="flex flex-col">
                {nav.map(([href, label]) => {
                  const on = active === href.slice(1);
                  return (
                    <StaggerItem as="li" key={href}>
                      <a
                        href={href}
                        onClick={() => setOpen(false)}
                        aria-current={on ? "location" : undefined}
                        className={cn(
                          "flex min-h-12 items-center justify-between border-b border-line text-[15px] leading-[1.6] font-medium no-underline",
                          on ? "text-maroon" : "text-charcoal",
                        )}
                      >
                        {label}
                      </a>
                    </StaggerItem>
                  );
                })}
              </Stagger>
              <div className="mt-4 flex flex-col gap-2.5">
                <ButtonLink href={start} fullWidth onClick={() => setOpen(false)}>
                  <PlusIcon size={16} strokeWidth={2.4} />
                  {c.create}
                </ButtonLink>
                {!loading && (
                  <ButtonLink href={account.href} variant="secondary" fullWidth className="sm:hidden" onClick={() => setOpen(false)}>
                    <account.Icon size={16} />
                    {account.label}
                  </ButtonLink>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function useScrolled(threshold: number) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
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

/** A soft, still colour glow for section backgrounds. Decorative only. */
function Glow({ className }: { className?: string }) {
  return <div aria-hidden className={cn("pointer-events-none absolute rounded-full blur-3xl", className)} />;
}

/** A short gold rule that draws itself in under a section title. */
function GoldRule({ center = false, className }: { center?: boolean; className?: string }) {
  return (
    <motion.div
      aria-hidden
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "0px 0px -40px 0px" }}
      transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
      className={cn(
        "mt-2 h-[3px] w-12 rounded-full bg-linear-to-r from-gold to-gold-light",
        center ? "mx-auto origin-center" : "origin-left",
        className,
      )}
    />
  );
}

/**
 * Slow, endless bob and sway for the hero's background logos, starting after their fade-in.
 * drift (1 or -1) mirrors the sway so the two logos move out of step. Still when the
 * device asks for reduced motion.
 */
function FloatingMark({ drift, delay, children }: { drift: 1 | -1; delay: number; children: React.ReactNode }) {
  const reduce = useReducedMotion();
  if (reduce) return <>{children}</>;
  return (
    <motion.div
      animate={{ y: [0, -12, 0, 6, 0], x: [0, 4 * drift, 0, -3 * drift, 0], rotate: [0, 5 * drift, 0, -4 * drift, 0] }}
      transition={{ duration: 7 + (drift > 0 ? 1.5 : 0), ease: "easeInOut", repeat: Infinity, delay }}
    >
      {children}
    </motion.div>
  );
}

function Hero() {
  const start = useStartHref();
  const c = useContent(landingContent).hero;
  const create = useContent(landingContent).create;
  const { lang } = useLanguage();

  return (
    <div className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[url('/landing/hero-bg.svg')] bg-cover bg-position-[70%_center] opacity-70 lg:bg-center lg:opacity-100"
      />

      <section className="relative mx-auto flex max-w-[1200px] flex-col items-center gap-6 px-5 pt-7 pb-2 lg:flex-row lg:gap-8 lg:px-6 lg:py-[72px]">
        <Stagger onMount stagger={0.12} delay={0.1} className="relative isolate min-w-0 text-center lg:flex-[1_1_480px] lg:text-left">
          {/* Telegram and Messenger marks behind the text: where hosts send the invitation. */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute -top-10 -left-10 -z-10 lg:-top-20 lg:-left-24"
            initial={{ opacity: 0, scale: 0.8, rotate: -12 }}
            animate={{ opacity: 0.3, scale: 1, rotate: -12 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.6 }}
          >
            <FloatingMark drift={-1} delay={1.5}>
              <TelegramIcon className="size-20 lg:size-32" />
            </FloatingMark>
          </motion.div>
          <motion.div
            aria-hidden
            className="pointer-events-none absolute -right-4 -bottom-6 -z-10 lg:right-0 lg:-bottom-16"
            initial={{ opacity: 0, scale: 0.8, rotate: 10 }}
            animate={{ opacity: 0.3, scale: 1, rotate: 10 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.75 }}
          >
            <FloatingMark drift={1} delay={2.2}>
              <MessengerIcon className="size-[72px] lg:size-28" />
            </FloatingMark>
          </motion.div>
          <StaggerItem
            as="h1"
            className={cn(
              "mb-2 font-normal text-balance text-maroon lg:mb-3.5",
              // Khmer keeps the tall line height so stacked vowels and subscripts don't clip;
              // English Playfair reads better set tight and larger.
              lang === "km"
                ? "font-moul text-[26px] leading-[1.7] lg:text-[40px] lg:leading-[1.6]"
                : "font-serif text-[30px] leading-[1.2] font-bold tracking-[-0.01em] lg:text-[54px] lg:leading-[1.15]",
            )}
          >
            {c.title}
          </StaggerItem>
          <StaggerItem as="p" className="mb-5 text-[15px] text-ink-soft lg:mb-7 lg:max-w-[540px] lg:text-lg">{c.sub}</StaggerItem>
          <StaggerItem className="flex flex-col gap-2.5 lg:flex-row lg:gap-3">
            <ButtonLink href={start} fullWidth className="lg:min-h-[50px] lg:w-auto lg:px-6">{create}</ButtonLink>
            <ButtonLink href={SAMPLE_INVITE} variant="secondary" fullWidth className="lg:hidden">{c.sample}</ButtonLink>
            <ButtonLink href={SAMPLE_INVITE} variant="secondary" className="hidden min-h-[50px] px-6 lg:inline-flex">{c.sample}</ButtonLink>
          </StaggerItem>
          <Stagger as="ul" onMount stagger={0.1} delay={0.75} className="mt-8 hidden flex-wrap gap-6 text-sm text-ink-soft lg:flex">
            {c.trust.map((item) => (
              <StaggerItem as="li" key={item} className="flex items-center gap-2">
                <CheckIcon size={16} className="shrink-0 text-tick" />
                {item}
              </StaggerItem>
            ))}
          </Stagger>
        </Stagger>

        <div className="relative flex justify-center py-6 lg:flex-[1_1_460px] lg:py-0">
          {/* Stage sized to the phone (envelope on desktop), so the halo and glow centre on it. */}
          <div className="relative">

            <motion.div
              className="relative"
              initial={{ opacity: 0, y: 40, rotate: -3 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.25 }}
            >
              <Link href={SAMPLE_INVITE} aria-label={c.sample} className="block transition-transform active:scale-[0.98] lg:hidden">
                <PhoneMock />
              </Link>
              <Link href={SAMPLE_INVITE} aria-label={c.sample} className="hidden rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold lg:block">
                <EnvelopeMock />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}

/** Top offsets of the tilted template columns (desktop), so they sit staggered. */
const COLUMN_OFFSETS = [120, 20, 180];

function Templates() {
  const c = useContent(landingContent).templates;
  const { lang, t } = useLanguage();
  const plan = usePlanPrices();
  const [preview, setPreview] = useState<Template | null>(null);
  const shown = oneDesignEach(templates);
  const start = useStartHref();
  const create = useContent(landingContent).create;
  const cheapest = plan.priceOf(plan.cheapestTier, lang);
  // Desktop field: deal the templates into staggered columns.
  const columns = COLUMN_OFFSETS.map((_, ci) => shown.filter((_, i) => i % COLUMN_OFFSETS.length === ci));

  return (
    <section id="templates" className="scroll-mt-20 py-7 lg:py-[72px]">
      <div className="mx-auto max-w-[1200px] lg:grid lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] lg:items-center lg:gap-12 lg:px-6">
      <Reveal className="mb-3 flex flex-col gap-4 px-5 lg:mb-0 lg:px-0">
        <div>
          <h2
            className={cn(
              "text-lg font-bold text-balance lg:text-maroon",
              // The hero's pairing: Moul for Khmer, Playfair (set tighter) for English.
              lang === "km"
                ? "lg:font-moul lg:text-[40px] lg:leading-[1.6] lg:font-normal"
                : "lg:font-serif lg:text-[48px] lg:leading-[1.15] lg:tracking-[-0.01em]",
            )}
          >
            {c.title}
          </h2>
          <GoldRule className="hidden lg:block" />
          <p className="mt-3 hidden text-lg text-pretty text-ink-soft lg:block">{c.sub.replace("{designs}", formatNumber(shown.length, lang))}</p>
        </div>
        {/* The button keeps to one line; the price tag moves under it, whole, when a longer label needs the room. */}
        <div className="mt-2 hidden flex-wrap items-center gap-x-5 gap-y-3 lg:flex">
          <ButtonLink href={start} className="min-h-[50px] px-6 whitespace-nowrap">{create}</ButtonLink>
          <p className="flex flex-col leading-[1.6]">
            <span className="text-[13px] text-muted">{c.from}</span>
            <span className="text-base font-semibold whitespace-nowrap text-charcoal">
              {cheapest.usd}
              <span className="text-sm font-normal text-ink-soft"> · {cheapest.riel}</span>
            </span>
          </p>
        </div>
      </Reveal>

      {/* Mobile: horizontal scroller. */}
      <Stagger as="ul" className="flex gap-3 overflow-x-auto px-5 pb-2 lg:hidden">
        <AnimatePresence mode="popLayout" initial={false}>
        {shown.map((tpl) => {
          const price = plan.priceOf(tpl.tier, lang);
          return (
            <motion.li
              key={tpl.id}
              layout
              variants={fadeUp}
              exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.2 } }}
              transition={SPRING}
              className="w-[130px] shrink-0 lg:w-auto"
            >
              {/* Opens the template's preview right here: no sign-in needed just to look. */}
              <button
                type="button"
                onClick={() => setPreview(tpl)}
                aria-label={`${c.preview}: ${lang === "km" ? tpl.nameKm : tpl.nameEn} · ${t.tier[tpl.tier]} · ${price.both}`}
                className="group flex w-full cursor-pointer flex-col text-left gap-1.5 text-charcoal no-underline transition-shadow duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold lg:gap-3 lg:rounded-2xl lg:bg-white lg:p-2.5 lg:shadow-card lg:hover:shadow-lift"
              >
                <TemplateThumb template={tpl} size="md" className="h-[180px] shadow-card lg:hidden" />
                <div className="relative hidden overflow-hidden rounded-lg lg:block">
                  {/* Light templates get a faint inner edge so they don't melt into the white card. */}
                  <TemplateThumb template={tpl} size="lg" className="aspect-[4/5] ring-1 ring-charcoal/5 ring-inset" />
                  {/* Hover / focus call to action rising from the bottom of the artwork. */}
                  <span
                    aria-hidden
                    className="absolute inset-x-4 bottom-4 flex translate-y-3 items-center justify-center gap-1.5 rounded-full bg-charcoal/85 py-2.5 text-sm font-semibold text-white opacity-0 backdrop-blur-sm transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
                  >
                    {c.preview}
                    <ChevronRightIcon size={16} />
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 lg:px-1.5 lg:pb-1.5">
                  <div className="min-w-0">
                    <div lang={lang} className="truncate text-[13px] font-semibold lg:text-base">{lang === "km" ? tpl.nameKm : tpl.nameEn}</div>
                    <div className="text-xs text-muted lg:hidden">{t.tier[tpl.tier]}</div>
                    <Badge tone={tpl.tier === "premium" ? "gold" : "neutral"} className="mt-1 hidden text-[11px] lg:inline-flex">
                      {t.tier[tpl.tier]}
                    </Badge>
                  </div>
                  <div className="hidden shrink-0 text-right lg:block">
                    <div className="text-lg leading-tight font-bold text-maroon">{price.usd}</div>
                    <div className="text-xs text-muted">{price.riel}</div>
                  </div>
                </div>
              </button>
            </motion.li>
          );
        })}
        </AnimatePresence>
      </Stagger>

      {/* Desktop: the templates as a tilted field of columns that drift up and down
          (alternating), fading out at every edge instead of ending at a hard border.
          Hover pauses the drift; reduced motion keeps it still. */}
      <Reveal className="group/field relative hidden h-[680px] overflow-hidden mask-[linear-gradient(to_bottom,transparent,black_16%,black_84%,transparent),linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] mask-intersect lg:block">
        {/* Centred in the field and rotated around its own middle, so every column stays in view. */}
        <div className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 -rotate-[10deg] items-start gap-5">
          {columns.map((col, ci) => (
            <div key={ci} className="w-42.5 xl:w-55" style={{ marginTop: COLUMN_OFFSETS[ci] }}>
            <ul
              className={cn(
                "flex flex-col gap-5 pb-5 group-hover/field:[animation-play-state:paused] group-focus-within/field:[animation-play-state:paused]",
                ci % 2 === 0 ? "motion-safe:animate-drift-up" : "motion-safe:animate-drift-down",
              )}
              style={{ animationDuration: `${24 + ci * 4}s` }}
            >
              {/* Two copies of the column so the loop is seamless; the second is hidden from AT and Tab. */}
              <AnimatePresence initial={false}>
                {[...col, ...col].map((tpl, i) => {
                  const price = plan.priceOf(tpl.tier, lang);
                  const copy = i >= col.length;
                  return (
                    <motion.li
                      key={`${tpl.id}-${copy ? "b" : "a"}`}
                      inert={copy}
                      aria-hidden={copy || undefined}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.2 } }}
                      transition={SPRING}
                      className="transition-transform duration-300 hover:-translate-y-1.5"
                    >
        <button
          type="button"
          onClick={() => setPreview(tpl)}
          aria-label={`${c.preview}: ${lang === "km" ? tpl.nameKm : tpl.nameEn} · ${t.tier[tpl.tier]} · ${price.both}`}
          className="group flex w-full cursor-pointer flex-col text-left gap-1.5 text-charcoal no-underline transition-shadow duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold lg:gap-3 lg:rounded-lg"
        >
          <TemplateThumb template={tpl} size="md" className="h-[180px] shadow-card lg:hidden" />
          <div className="relative hidden overflow-hidden rounded-lg shadow-card transition-shadow duration-300 group-hover:shadow-lift lg:block">
            {/* Light templates get a faint inner edge so they don't melt into the white card. */}
            <TemplateThumb template={tpl} size="lg" className="aspect-[4/5] rounded-lg ring-1 ring-charcoal/5 ring-inset" />
            {/* Hover / focus call to action rising from the bottom of the artwork. */}
            <span
              aria-hidden
              className="absolute inset-x-4 bottom-4 flex translate-y-3 items-center justify-center gap-1.5 rounded-full bg-charcoal/85 py-2.5 text-sm font-semibold text-white opacity-0 backdrop-blur-sm transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
            >
              {c.preview}
              <ChevronRightIcon size={16} />
            </span>
          </div>
        </button>
                    </motion.li>
                  );
                })}
              </AnimatePresence>
            </ul>
            </div>
          ))}
        </div>
      </Reveal>
      </div>

      <PreviewDialog
        open={preview !== null}
        onClose={() => setPreview(null)}
        invitation={{ ...sampleInvitation, templateId: preview?.id ?? sampleInvitation.templateId }}
        photos={[]}
        label={preview ? `${c.preview} · ${lang === "km" ? preview.nameKm : preview.nameEn}` : c.preview}
        closeLabel={c.closePreview}
        body={preview && <SampleBody template={preview} />}
        footer={preview && (
          <div className="flex flex-col gap-2 lg:gap-5">
            {/* Phones: one line under the invitation. */}
            <div className="flex justify-between gap-2 text-sm lg:hidden">
              <span className="font-semibold">{lang === "km" ? preview.nameKm : preview.nameEn} · {t.tier[preview.tier]}</span>
              <span className="font-bold whitespace-nowrap">{plan.priceOf(preview.tier, lang).both}</span>
            </div>
            {/* Desktop: a panel beside the phone. */}
            <div className="hidden flex-col gap-4 lg:flex">
              <div>
                <Badge tone={preview.tier === "premium" ? "gold" : "neutral"}>{t.tier[preview.tier]}</Badge>
                <h2 lang={lang} className={cn("mt-2 text-2xl font-bold text-charcoal", lang === "km" && "leading-[1.6]")}>
                  {lang === "km" ? preview.nameKm : preview.nameEn}
                </h2>
              </div>
              <div className="border-y border-line py-4">
                <div className="text-3xl leading-tight font-bold text-maroon">{plan.priceOf(preview.tier, lang).usd}</div>
                <div className="text-sm text-muted">{plan.priceOf(preview.tier, lang).riel}</div>
                <p className="mt-2 text-sm leading-[1.7] text-ink-soft">{c.paidOnce}</p>
              </div>
              <p className="text-sm leading-[1.7] text-muted">{c.scrollHint}</p>
            </div>
            {/* Choosing is where sign-in belongs: /app/new?template= signs in, then creates the draft. */}
            <ButtonLink href={`/app/new?template=${preview.id}`} fullWidth className="min-h-[52px]">{c.use}</ButtonLink>
          </div>
        )}
      />
    </section>
  );
}

const guestIcons = [ClockIcon, MailIcon, PinIcon, GiftIcon];

function ForGuests() {
  const c = useContent(landingContent).guests;
  return (
    <section className="relative overflow-hidden bg-maroon text-ivory">
      <Glow className="-top-32 -left-24 size-[420px] bg-gold/20" />
      <Glow className="-right-24 -bottom-40 size-[460px] bg-maroon-dark" />
      <div className="relative mx-auto flex max-w-[1200px] flex-col gap-6 px-5 py-9 lg:flex-row lg:items-center lg:gap-12 lg:px-6 lg:py-[72px]">
        <Reveal className="min-w-0 flex-[1_1_420px]">
          <div className="text-[13px] font-bold text-gold-light">{c.kicker}</div>
          <h2 className="mt-1.5 text-xl leading-[1.6] font-bold lg:text-[32px]">{c.title}</h2>
          <GoldRule className="mb-4" />
          <p className="mb-5 text-[15px] opacity-90 lg:mb-6 lg:text-base">{c.sub}</p>
          <ButtonLink href={SAMPLE_INVITE} variant="gold" className="min-h-[50px] w-full px-6 lg:w-auto">{c.openSample}</ButtonLink>
        </Reveal>
        <Stagger as="ul" stagger={0.1} delay={0.15} className="grid grid-cols-2 gap-2.5 lg:flex-[1_1_480px] lg:gap-4">
          {c.features.map((f, i) => {
            const Icon = guestIcons[i];
            return (
              <StaggerItem
                as="li"
                key={f.title}
                whileHover={{ backgroundColor: "rgba(255,255,255,0.14)" }}
                className="group rounded-[14px] border border-gold/50 bg-white/8 p-3.5 lg:p-[18px]"
              >
                <Icon size={24} className="text-gold-light" />
                <div className="mt-2 font-bold">{f.title}</div>
                <div className="text-[13px] opacity-85 lg:text-sm">{f.sub}</div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

function Pricing() {
  const start = useStartHref();
  const c = useContent(landingContent).pricing;
  const { lang, t } = useLanguage();
  const plan = usePlanPrices();
  const basic = plan.priceOf("basic", lang);
  const premium = plan.priceOf("premium", lang);
  const contactHref = `mailto:${COMPANY.email}?subject=${encodeURIComponent("Custom invitation")}`;
  return (
    <section id="pricing" className="mx-auto max-w-[1200px] scroll-mt-20 px-5 py-7 lg:px-6 lg:py-[72px]">
      <Reveal className="mb-3.5 text-center lg:mb-8">
        <h2 className="text-lg font-bold lg:text-[32px] lg:leading-[1.6]">{c.title}</h2>
        <GoldRule center className="mb-2" />
        <p className="text-[13px] text-muted lg:text-base">{c.sub}</p>
      </Reveal>
      <Stagger stagger={0.12} className="flex flex-col gap-4 lg:flex-row lg:items-stretch lg:justify-center lg:gap-6">
        {/* Basic */}
        <StaggerItem
          className="flex flex-col rounded-card border border-line bg-white p-5 shadow-card lg:min-w-0 lg:flex-1 lg:rounded-2xl lg:p-8"
        >
          <PlanHeader name={t.tier.basic} tagline={c.basicTagline} price={basic} once={c.once} taglineClass="text-muted" priceClass="text-maroon" />
          <div aria-hidden className="my-5 h-px bg-line" />
          <Checklist items={[c.photos.basic, c.rsvps.basic, ...c.shared, c.online.basic]} tick="jade" />
          <div className="mt-auto pt-6">
            <ButtonLink href={start} variant="secondary" fullWidth>{c.startBasic}</ButtonLink>
          </div>
        </StaggerItem>

        {/* Premium */}
        <StaggerItem
          className="relative flex flex-col overflow-hidden rounded-card bg-maroon p-5 text-ivory shadow-[0_6px_20px_rgba(122,31,43,0.25)] ring-1 ring-gold/40 lg:min-w-0 lg:flex-1 lg:rounded-2xl lg:p-8"
        >
          {/* Soft gold glow in the corner. */}
          <span aria-hidden className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-gold/20 blur-3xl" />
          <div className="absolute top-4 right-4 rounded-full bg-gold px-3 py-1 text-[11px] font-bold text-charcoal lg:top-6 lg:right-6 lg:text-xs">
            {c.popular}
          </div>
          <div className="relative flex grow flex-col">
            <PlanHeader name={t.tier.premium} tagline={c.premiumTagline} price={premium} once={c.once} taglineClass="pr-28 text-ivory/75" priceClass="text-gold-light" />
            <div aria-hidden className="my-5 h-px bg-ivory/15" />
            {/* One summary row instead of repeating Basic's list, then what Premium adds. */}
            <Checklist items={[c.everythingBasic]} tick="soft" strong />
            <p className="mt-5 mb-2.5 text-xs font-semibold text-gold-light">{c.plus}</p>
            <Checklist items={[c.photos.premium, c.rsvps.premium, ...c.extras, c.online.premium]} tick="gold" strong />
            <div className="mt-auto pt-6">
              <ButtonLink href={start} variant="gold" fullWidth>{c.startPremium}</ButtonLink>
            </div>
          </div>
        </StaggerItem>

        {/* Custom: no fixed price, contact us to discuss */}
        <StaggerItem
          className="flex flex-col rounded-card bg-sand-light p-5 ring-1 ring-gold/50 lg:min-w-0 lg:flex-1 lg:rounded-2xl lg:p-8"
        >
          <div>
            <h3 className="text-lg font-bold lg:text-xl">{c.custom.name}</h3>
            <p className="mt-1 text-sm text-muted">{c.custom.tagline}</p>
            <div className="mt-4">
              <span className="block text-[32px] leading-none font-bold text-charcoal lg:text-[40px]">{c.custom.price}</span>
              <span className="mt-2 block text-sm text-muted">{c.custom.priceNote}</span>
            </div>
          </div>
          <div aria-hidden className="my-5 h-px bg-line-strong" />
          <Checklist items={[c.custom.everything]} tick="jade" strong />
          <p className="mt-5 mb-2.5 text-xs font-semibold text-gold-ink">{c.plus}</p>
          <Checklist items={c.custom.items} tick="jade" />
          {!isPlaceholder(COMPANY.email) && (
            <div className="mt-auto pt-6">
              <ButtonLink href={contactHref} variant="secondary" fullWidth>
                <MailIcon size={16} />
                {c.custom.cta}
              </ButtonLink>
            </div>
          )}
        </StaggerItem>
      </Stagger>

      {/* What every plan shares: no subscription, how to pay, free to try. */}
      <Reveal as="ul" className="mt-6 flex flex-col items-center gap-2 text-sm text-ink-soft lg:mt-8 lg:flex-row lg:flex-wrap lg:justify-center lg:gap-x-8">
        {c.trust.map((item) => (
          <li key={item} className="flex items-center gap-2">
            <CheckIcon size={16} className="shrink-0 text-tick" />
            {item}
          </li>
        ))}
      </Reveal>
    </section>
  );
}

function PlanHeader({
  name, tagline, price, once, taglineClass, priceClass,
}: {
  name: string; tagline: string; price: { usd: string; riel: string }; once: string; taglineClass: string; priceClass: string;
}) {
  return (
    <div>
      <h3 className="text-lg font-bold lg:text-xl">{name}</h3>
      <p className={cn("mt-1 text-sm", taglineClass)}>{tagline}</p>
      <div className="mt-4 flex items-end gap-2.5">
        <span className={cn("text-[40px] leading-none font-bold lg:text-[52px]", priceClass)}>{price.usd}</span>
        <span className="pb-1 text-sm leading-tight opacity-80">
          <span className="block font-semibold">{price.riel}</span>
          <span className="block">{once}</span>
        </span>
      </div>
    </div>
  );
}

/** Benefit list with a round tick per line: jade (Basic), soft gold or solid gold (Premium). */
function Checklist({ items, tick, strong }: { items: string[]; tick: "jade" | "soft" | "gold"; strong?: boolean }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {items.map((label) => (
        <li key={label} className={cn("flex items-center gap-2.5 text-sm", strong && "font-semibold")}>
          <span
            aria-hidden
            className={cn(
              "flex size-5 shrink-0 items-center justify-center rounded-full",
              tick === "jade" && "bg-jade-soft text-jade-ink",
              tick === "soft" && "bg-white/15 text-gold-light",
              tick === "gold" && "bg-gold text-charcoal",
            )}
          >
            <CheckIcon size={12} />
          </span>
          {label}
        </li>
      ))}
    </ul>
  );
}

function Faq() {
  const c = useContent(landingContent).faq;
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="mx-auto max-w-[840px] scroll-mt-20 px-5 py-7 lg:px-6 lg:pt-6 lg:pb-[72px]">
      <Reveal className="mb-3 text-center lg:mb-5">
        <h2 className="text-lg font-bold lg:text-[32px] lg:leading-[1.6]">{c.title}</h2>
        <GoldRule center />
      </Reveal>
      <Stagger stagger={0.06} className="flex flex-col gap-2 lg:gap-2.5">
        {c.items.map((item, i) => {
          const isOpen = open === i;
          const id = `faq-${i}`;
          return (
            <StaggerItem key={item.q}>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={id}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className={cn(
                  "flex min-h-12 w-full cursor-pointer items-center justify-between gap-3 rounded-card border bg-white px-4 py-3.5 text-left text-sm font-semibold transition-colors duration-300 lg:min-h-14 lg:px-5 lg:py-4 lg:text-base",
                  isOpen ? "border-gold/60 text-maroon" : "border-transparent hover:border-line-strong",
                )}
              >
                <span>{item.q}</span>
                {/* The plus rotates into an × when open. */}
                <motion.span
                  aria-hidden
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className="text-lg text-maroon lg:text-[22px]"
                >
                  +
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={id}
                    key="answer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pt-2.5 pb-1 text-sm text-ink-soft lg:px-5 lg:text-base">{item.a}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </StaggerItem>
          );
        })}
      </Stagger>
    </section>
  );
}

function FinalCta() {
  const start = useStartHref();
  const c = useContent(landingContent);
  const { lang } = useLanguage();
  return (
    <section className="mx-auto max-w-[1200px] px-5 pt-2 pb-9 lg:px-6 lg:pt-0 lg:pb-[72px]">
      <Reveal variant="popIn" className="relative overflow-hidden rounded-[20px] border border-gold-light bg-gold-soft px-5 py-9 text-center lg:px-8 lg:py-12">
        <Glow className="-top-20 -left-16 size-[280px] bg-white/70" />
        <Glow className="-right-16 -bottom-24 size-[300px] bg-gold-light/40" />
        <div className="relative">
          <h2 className={cn("mb-2 text-xl leading-[1.7] text-maroon lg:text-[26px]", lang === "km" ? "font-moul font-normal" : "font-serif font-bold")}>{c.cta.title}</h2>
          <p className="mb-6 text-ink-soft">{c.cta.sub}</p>
          <ButtonLink href={start} className="min-h-[50px] px-6">{c.create}</ButtonLink>
        </div>
      </Reveal>
    </section>
  );
}

function Footer() {
  const c = useContent(landingContent);
  const { lang } = useLanguage();
  const product = [
    ["#how", c.nav.how],
    ["#templates", c.nav.templates],
    ["#pricing", c.nav.pricing],
    ["#faq", c.nav.faq],
  ] as const;
  // TODO: put the real Telegram and Facebook page links here; "Follow us" stays hidden until one is set.
  const socials = [
    { href: "", label: "Telegram", Icon: SendIcon },
    { href: "", label: "Facebook", Icon: FacebookIcon },
  ].filter((s) => s.href);
  const link = "flex min-h-11 items-center text-footer no-underline transition-colors hover:text-gold-light lg:min-h-9";
  const heading = "mb-2 text-xs font-semibold text-gold";

  return (
    <footer className="relative mt-7 bg-charcoal text-[13px] text-footer lg:mt-0 lg:text-sm">
      {/* Thin gold line along the top edge. */}
      <div aria-hidden className="h-px bg-linear-to-r from-transparent via-gold/60 to-transparent" />
      <div className="mx-auto max-w-[1200px] px-5 pt-8 pb-6 lg:px-6 lg:pt-14 lg:pb-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-[1.6fr_1fr_1fr_1.3fr] lg:gap-10">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <Image
              src="/brand/logo-horizontal-on-dark.svg"
              alt="ចងដៃ Chongdai"
              width={384}
              height={136}
              unoptimized
              className="-ml-1.5 h-auto w-[180px] lg:w-[210px]"
            />
            <p className="mt-2 max-w-[300px] text-footer-muted">{c.hero.badge}</p>
            {socials.length > 0 && (
            <>
            <p className="mt-5 mb-2.5 text-xs font-semibold text-gold">{c.footer.follow}</p>
            <div className="flex gap-2.5">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  title={label}
                  className="flex size-11 items-center justify-center rounded-full bg-white/5 text-footer ring-1 ring-white/10 transition-colors hover:bg-gold hover:text-charcoal"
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
                    <MailIcon size={16} className="shrink-0 text-gold" />
                    {COMPANY.email}
                  </a>
                </li>
              )}
              {!isPlaceholder(COMPANY.phone) && (
                <li>
                  <a href={`tel:${COMPANY.phone}`} lang="en" className={cn(link, "gap-2.5")}>
                    <PhoneIcon size={16} className="shrink-0 text-gold" />
                    {COMPANY.phone}
                  </a>
                </li>
              )}
              <li className="flex min-h-11 items-center gap-2.5 lg:min-h-9">
                <PinIcon size={16} className="shrink-0 text-gold" />
                {lang === "km" ? COMPANY.cityKm : COMPANY.cityEn}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-5 text-xs text-footer-muted lg:mt-12 lg:flex-row lg:items-center lg:justify-between lg:text-[13px]">
          <div lang="en">© 2026 Chongdai{isPlaceholder(COMPANY.name) ? "" : ` · ${COMPANY.name}`}</div>
          <div className="flex items-center justify-between gap-5">
            <span>{c.footer.made}</span>
            <a href="#top" className="flex min-h-11 items-center gap-1.5 font-semibold text-gold-light no-underline transition-colors hover:text-gold">
              {c.footer.top}
              <ArrowUpIcon size={14} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
