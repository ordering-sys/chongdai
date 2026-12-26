"use client";

import { EVENT_TYPE_IDS, eventType } from "@/lib/event-types";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useAnimationFrame, useInView, useMotionValue } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { EASE, Reveal, SPRING } from "@/components/motion/Motion";
import { ButtonLink, Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { CheckIcon, EyeIcon, PauseIcon, PlayIcon, QrIcon } from "@/components/ui/Icons";
import { GiltCheck, MessengerGlyph, TelegramGlyph } from "./GiltIcons";
import { OpeningThumb } from "@/modules/designs/shared/OpeningThumb";
import { useSmoothScrollIn } from "@/components/motion/useSmoothScrollIn";
import { MockQr } from "@/components/invitation/MockQr";
import { SampleBody } from "./SampleBody";
import { PreviewDialog } from "@/modules/designs/shared/PreviewDialog";
import { cn } from "@/lib/cn";
import { useContent, useLanguage } from "@/lib/i18n";
import { formatEnglishDate, formatKhmerDate, formatNumber } from "@/lib/khmer";
import { getRsvpStats, rsvps, sampleInvitation as inv, sampleViewCount, templates, type EventType } from "@/lib/mock-data";
import { landingContent } from "@/modules/landing/content";
import { useStartHref } from "@/modules/landing/hooks/useStartHref";
import { HowItWorksMobile } from "./HowItWorksMobile";
import { usePlanPrices } from "@/modules/plans/PlanPricesProvider";
import { isSameDesign, oneDesignEach } from "@/modules/templates/lib/one-design-each";

/** How long each step stays up during autoplay. */
const AUTOPLAY_MS = 6000;

/**
 * Interactive 4-step walkthrough (from WebHowItWorks.dc.html).
 * Desktop: step list + live panel side by side. Mobile: a simple step list.
 */
export function HowItWorks() {
  const c = useContent(landingContent).how;
  const { lang } = useLanguage();
  const plan = usePlanPrices();
  const [step, setStep] = useState(0);
  const last = c.steps.length - 1;
  const start = useStartHref();
  const basicPrice = plan.priceOf("basic", lang);

  // Autoplay: advance every AUTOPLAY_MS while the section is on screen. Hover or focus
  // pauses it; any click on the walkthrough stops it for good; reduced motion disables it.
  // Observed on the desktop block, which is display:none on mobile, so it never runs there.
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { amount: 0.4 });
  const reduced = useReducedMotion();
  const [auto, setAuto] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const autoplaying = auto && !reduced && step < last;
  const running = autoplaying && inView && !hovered && !focused;
  const progress = useMotionValue(0);

  // Screen-reader text for steps autoplay moves to (user-chosen tabs announce themselves).
  const [announcement, setAnnouncement] = useState("");
  const stepLabel = (i: number) =>
    c.stepOf.replace("{n}", formatNumber(i + 1, lang)).replace("{total}", formatNumber(c.steps.length, lang));

  useAnimationFrame((_, delta) => {
    if (!running) return;
    const next = progress.get() + delta / AUTOPLAY_MS;
    if (next < 1) return progress.set(next);
    progress.set(0);
    const to = Math.min(step + 1, last);
    setStep(to);
    setAnnouncement(`${stepLabel(to)}: ${c.steps[to].title}`);
  });

  /** A user choice: go to that step and stop autoplay. */
  function go(i: number) {
    setAuto(false);
    setStep(i);
  }

  // Horizontal tabs keyboard pattern: Left/Right move (wrapping), Home/End jump; selection follows focus.
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  function onTabKey(e: React.KeyboardEvent) {
    const n = c.steps.length;
    const to =
      e.key === "ArrowRight" ? (step + 1) % n
      : e.key === "ArrowLeft" ? (step - 1 + n) % n
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (to === null) return;
    e.preventDefault();
    go(to);
    tabRefs.current[to]?.focus();
  }

  return (
    <section id="how" className="scroll-mt-20 lg:border-y lg:border-line lg:bg-white">
      <div className="mx-auto max-w-[1200px] px-5 py-7 lg:px-6 lg:py-[72px]">
        <Reveal className="mx-auto mb-4 max-w-[640px] text-center lg:mb-10">
          <div className="hidden text-[13px] font-bold text-gold-deep lg:block">{c.kicker}</div>
          <h2 className="mt-1.5 mb-2 text-lg font-bold lg:text-[32px] lg:leading-[1.6]">{c.title}</h2>
          <p className="hidden text-base text-muted lg:block">{c.sub}</p>
        </Reveal>

        {/* Mobile: accordion with a compact panel per step */}
        <HowItWorksMobile />

        {/* Desktop: stepper with live panel */}
        <p aria-live="polite" className="sr-only">{announcement}</p>
        <Reveal className="hidden lg:block">
          <div
            ref={stageRef}
            className="flex flex-col gap-5"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocus={() => setFocused(true)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
            }}
            // Clicks inside the live panel (e.g. a template preview) also count as taking over;
            // the pause/play button handles its own clicks.
            onPointerDownCapture={(e) => {
              if (!(e.target as HTMLElement).closest("[data-autoplay-toggle]")) setAuto(false);
            }}
          >
            {/* Steps in a row; the active one is a raised card with a progress bar that
                fills during autoplay. */}
              <div role="tablist" aria-label={c.title} aria-orientation="horizontal" onKeyDown={onTabKey} className="grid grid-cols-4 gap-3">
                {c.steps.map((s, i) => {
                  const on = i === step;
                  return (
                    <button
                      key={s.title}
                      ref={(el) => {
                        tabRefs.current[i] = el;
                      }}
                      type="button"
                      role="tab"
                      id={`how-tab-${i}`}
                      aria-selected={on}
                      aria-controls="how-panel"
                      tabIndex={on ? 0 : -1}
                      onClick={() => go(i)}
                      className={cn(
                        "relative flex cursor-pointer flex-col items-stretch gap-3 rounded-card p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
                        !on && "hover:bg-ivory/60",
                      )}
                    >
                      {/* Active card glides between steps. */}
                      {on && (
                        <motion.span
                          layoutId="how-active-step"
                          transition={SPRING}
                          aria-hidden
                          className="absolute inset-0 rounded-card bg-white shadow-lift ring-1 ring-maroon/20"
                        />
                      )}
                      <span className="relative flex items-center gap-3">
                      <span
                        className={cn(
                          "relative z-2 flex size-10 shrink-0 items-center justify-center rounded-full font-bold transition-colors",
                          i < step ? "bg-gold text-maroon-dark" : on ? "bg-maroon text-white" : "bg-sand text-maroon",
                        )}
                      >
                        {i < step ? <CheckIcon size={18} /> : formatNumber(i + 1, lang)}
                        {/* Autoplay countdown: a ring around the active circle that fills clockwise
                            from the top. 48px box, r=23 with a 2px stroke leaves a 2px gap to the circle. */}
                        {on && autoplaying && (
                          <svg aria-hidden viewBox="0 0 48 48" className="pointer-events-none absolute -inset-1 size-12 -rotate-90">
                            <circle cx="24" cy="24" r="23" fill="none" strokeWidth="2" className="stroke-gold-soft" />
                            <motion.circle
                              cx="24"
                              cy="24"
                              r="23"
                              fill="none"
                              strokeWidth="2"
                              strokeLinecap="round"
                              className="stroke-maroon"
                              style={{ pathLength: progress }}
                            />
                          </svg>
                        )}
                      </span>
                        <span className="text-[13px] text-muted">{s.time}</span>
                      </span>
                      <span className={cn("relative text-[17px] leading-[1.7] font-bold", on ? "text-maroon" : "text-charcoal")}>{s.title}</span>
                      {/* Progress: full gold once done, filling maroon while autoplay runs on this step. */}
                      <span aria-hidden className="relative block h-[3px] overflow-hidden rounded-full bg-line-strong">
                        {i < step && <span className="block size-full bg-gold" />}
                        {on && (
                          <motion.span
                            className="block size-full origin-left bg-maroon"
                            style={autoplaying ? { scaleX: progress } : undefined}
                          />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>

            <div
              role="tabpanel"
              tabIndex={0}
              id="how-panel"
              aria-labelledby={`how-tab-${step}`}
              className="flex min-h-176 min-w-0 flex-col gap-[18px] rounded-[20px] bg-white p-8 shadow-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              <div className="flex items-center justify-between gap-3">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="min-w-0"
                  >
                    <div className="text-xl leading-[1.7] font-bold">{c.steps[step].title}</div>
                    <div className="text-sm leading-[1.7] text-ink-soft">{c.steps[step].note}</div>
                  </motion.div>
                </AnimatePresence>
                {/* Visible pause for the autoplay (WCAG 2.2.2); hidden once it can't play. */}
                {!reduced && step < last && (
                  <button
                    type="button"
                    data-autoplay-toggle
                    onClick={() => setAuto((a) => !a)}
                    aria-label={auto ? c.pause : c.play}
                    title={auto ? c.pause : c.play}
                    className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-maroon hover:bg-ivory focus-visible:outline-2 focus-visible:outline-gold"
                  >
                    {auto ? <PauseIcon size={16} /> : <PlayIcon size={16} />}
                  </button>
                )}
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="flex-1"
                >
                  {step === 0 && <PanelTemplates />}
                  {step === 1 && <PanelDetails />}
                  {step === 2 && <PanelPay />}
                  {step === 3 && <PanelShare />}
                </motion.div>
              </AnimatePresence>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
              <div className="flex gap-2.5">
                {step > 0 && <Button variant="secondary" onClick={() => go(step - 1)}>{c.prev}</Button>}
                {step < last ? (
                  <Button onClick={() => go(step + 1)}>{c.next}</Button>
                ) : (
                  <span className="relative inline-flex">
                    <ButtonLink href={start} className="relative">{c.start}</ButtonLink>
                  </span>
                )}
              </div>
              {/* Reassurance under the final CTA: what's free, when you pay, and the entry price. */}
              <AnimatePresence initial={false}>
                {step === last && (
                  <motion.ul
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.3, ease: EASE, delay: 0.15 }}
                    className="flex flex-wrap gap-x-4 gap-y-1.5 text-[13px] text-ink-soft"
                  >
                    {[
                      ...c.reassure,
                      c.fromPrice.replace("{usd}", basicPrice.usd).replace("{riel}", basicPrice.riel),
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-1.5">
                        <GiltCheck size={16} />
                        {item}
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/**
 * Template step: a large preview of the selected template beside a filterable
 * grid (3 columns, 4 from xl). The step has a fixed height, close to the other
 * steps', and the grid scrolls inside it, so the featured preview stays beside it.
 * A click selects; the preview button opens the full-screen preview.
 */
function PanelTemplates() {
  const c = useContent(landingContent);
  const { lang, t } = useLanguage();
  const plan = usePlanPrices();
  const [filter, setFilter] = useState<"all" | EventType>("all");
  const [selectedId, setSelectedId] = useState(templates[0].id);
  const [previewOpen, setPreviewOpen] = useState(false);
  // The grid scrolls in its own box, back at the top when the filter changes.
  const { ref: gridScroll } = useSmoothScrollIn(filter);
  const shown = filter === "all" ? oneDesignEach(templates) : templates.filter((tpl) => tpl.eventType === filter);
  // Changing the filter keeps the design and moves to its version in the list (wedding or engagement).
  const picked = templates.find((tpl) => tpl.id === selectedId) ?? templates[0];
  const selected = shown.find((tpl) => tpl.id === picked.id) ?? shown.find((tpl) => isSameDesign(tpl, picked)) ?? picked;
  const selectedName = lang === "km" ? selected.nameKm : selected.nameEn;
  const selectedPrice = plan.priceOf(selected.tier, lang);
  const filters: ReadonlyArray<readonly ["all" | EventType, string]> = [
    ["all", c.templates.all],
    ...EVENT_TYPE_IDS.map((id) => [id, lang === "km" ? eventType(id).km : eventType(id).en] as const),
  ];

  return (
    <div className="flex h-120 gap-7">
      {/* Featured preview on an ivory stage with a thin gold frame. */}
      <div className="relative flex w-[300px] shrink-0 flex-col items-center justify-center gap-4 overflow-hidden rounded-[20px] bg-ivory p-7 xl:w-[340px]">
        <span aria-hidden className="pointer-events-none absolute inset-3.5 rounded-[14px] border border-gold/40" />
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="relative w-full max-w-37"
          >
            <OpeningThumb template={selected} size="md" sizes="160px" className="aspect-[13/24] rounded-card shadow-lift ring-1 ring-charcoal/5 ring-inset" />
          </motion.div>
        </AnimatePresence>
        <div className="relative flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1">
          <span className={cn("text-[17px] font-bold", lang === "km" && "leading-[1.7]")}>{selectedName}</span>
          <Badge tone={selected.tier === "premium" ? "gold" : "neutral"} className="text-[11px]">{t.tier[selected.tier]}</Badge>
        </div>
        <div className="relative -mt-2 text-sm font-semibold text-maroon">{selectedPrice.both}</div>
        <Button variant="secondary" onClick={() => setPreviewOpen(true)} className="relative">
          <EyeIcon size={16} />
          {c.how.preview}
        </Button>
      </div>

      <div className="flex min-h-0 min-w-0 flex-1 flex-col gap-4">
        <div role="group" aria-label={c.how.filterLabel} className="flex shrink-0 gap-1 self-start rounded-full bg-sand-light p-1">
          {filters.map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={filter === value}
              onClick={() => setFilter(value)}
              className={cn(
                "relative min-h-10 cursor-pointer rounded-full px-4 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-gold",
                filter === value ? "text-maroon" : "text-muted hover:text-charcoal",
              )}
            >
              {filter === value && (
                <motion.span layoutId="how-template-filter" transition={SPRING} aria-hidden className="absolute inset-0 rounded-full bg-white shadow-card" />
              )}
              <span className="relative">{label}</span>
            </button>
          ))}
        </div>

        {/* Padded inside (and pulled back out) so rings, hover lifts and shadows aren't clipped;
            the bottom fades out to show there is more below. */}
        <motion.div
          ref={gridScroll}
          layoutScroll
          className="-mx-2 min-h-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-color:var(--color-line-strong)_transparent] scrollbar-thin mask-[linear-gradient(to_bottom,black_calc(100%-48px),transparent)]"
        >
        <ul className="grid grid-cols-3 gap-3.5 px-2 pt-2 pb-12 xl:grid-cols-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((tpl) => {
              const name = lang === "km" ? tpl.nameKm : tpl.nameEn;
              const on = tpl.id === selected.id;
              return (
                <motion.li
                  key={tpl.id}
                  layout
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.15 } }}
                  transition={{ duration: 0.25, ease: EASE }}
                >
                  <motion.button
                    type="button"
                    onClick={() => setSelectedId(tpl.id)}
                    aria-pressed={on}
                    aria-label={`${name} · ${t.tier[tpl.tier]} · ${plan.priceOf(tpl.tier, lang).both}`}
                    whileTap={{ scale: 0.97 }}
                    className="group flex w-full cursor-pointer flex-col gap-2 rounded-card text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                  >
                    <span className="relative block">
                      <OpeningThumb
                        template={tpl}
                        size="md"
                        className={cn(
                          "aspect-[13/24] rounded-card transition duration-300 group-hover:-translate-y-1",
                          on ? "shadow-lift ring-2 ring-maroon" : "shadow-card group-hover:shadow-lift",
                        )}
                      />
                      {on && (
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={SPRING}
                          aria-hidden
                          className="absolute top-2 right-2 flex size-6 items-center justify-center rounded-full bg-maroon text-white ring-2 ring-white"
                        >
                          <CheckIcon size={13} />
                        </motion.span>
                      )}
                    </span>
                    <span className="flex items-center justify-between gap-1.5 px-0.5">
                      <span className={cn("truncate text-sm font-semibold", lang === "km" && "leading-[1.7]")}>{name}</span>
                      <span aria-hidden className={cn("size-2 shrink-0 rounded-full", tpl.tier === "premium" ? "bg-gold" : "bg-line-strong")} />
                    </span>
                  </motion.button>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
        </motion.div>

        {/* Legend for the tier dots, with both prices. */}
        <div className="flex shrink-0 flex-wrap gap-x-5 gap-y-1 text-[13px] text-muted">
          {(["basic", "premium"] as const).map((tier) => (
            <span key={tier} className="inline-flex items-center gap-1.5">
              <span aria-hidden className={cn("size-2 rounded-full", tier === "premium" ? "bg-gold" : "bg-line-strong")} />
              {t.tier[tier]} {plan.priceOf(tier, lang).both}
            </span>
          ))}
        </div>
      </div>

      <PreviewDialog
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        invitation={{ ...inv, templateId: selected.id }}
        photos={[]}
        body={<SampleBody template={selected} />}
        label={c.how.preview}
        closeLabel={c.how.closePreview}
      />
    </div>
  );
}

function PanelDetails() {
  const c = useContent(landingContent).how;
  return (
    <div className="flex flex-wrap gap-6">
      <div className="flex flex-[1_1_280px] flex-col gap-2.5">
        {c.form.map((r) => (
          <div key={r.label}>
            <div className="text-xs font-semibold text-muted">{r.label}</div>
            <div className="flex min-h-[42px] items-center rounded-[10px] border-[1.5px] border-line-strong px-3 py-2 text-sm">{r.value}</div>
          </div>
        ))}
      </div>
      <div className="h-[360px] w-[200px] shrink-0 self-center rounded-[28px] bg-charcoal p-[7px]">
        <div className="relative flex h-full flex-col items-center justify-center rounded-[22px] bg-maroon p-4 text-center text-ivory">
          <div aria-hidden className="absolute inset-[9px] rounded-[14px] border border-gold" />
          <div lang="km" className="font-moul text-[10px] leading-[1.9] text-gold">សិរីមង្គលអាពាហ៍ពិពាហ៍</div>
          <div lang="en" className="mt-1.5 font-serif text-lg italic">Dara &amp; Sophea</div>
          <div lang="km" className="mt-2 text-[10px] leading-[1.8]">{formatKhmerDate(inv.eventDate)}</div>
          <div lang="en" className="text-[9px] opacity-85">{formatEnglishDate(inv.eventDate)}</div>
          <div lang="en" className="text-[9px] opacity-85">{inv.venueNameEn}</div>
        </div>
      </div>
    </div>
  );
}

function PanelPay() {
  const c = useContent(landingContent).how;
  const { lang } = useLanguage();
  const plan = usePlanPrices();
  return (
    <div className="flex flex-wrap items-center justify-center gap-8">
      <div className="w-[220px] overflow-hidden rounded-[14px] border border-line">
        <div className="bg-khqr p-2 text-center font-extrabold tracking-[0.08em] text-white">KHQR</div>
        <div className="flex items-baseline justify-between gap-2 px-3.5 pt-2">
          <span className="text-[22px] font-bold">{plan.priceOf("basic", lang).usd}.00</span>
          <span className="text-xs text-muted">{plan.priceOf("basic", lang).riel}</span>
        </div>
        <MockQr logo className="px-5 pt-2.5 pb-4" />
      </div>
      <ul className="flex max-w-[300px] flex-col gap-3">
        {c.payPoints.map((p) => (
          <li key={p} className="flex gap-2.5">
            <GiltCheck size={20} className="mt-[3px]" />
            <span>{p}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const SHARE_TARGETS = [
  { label: "Telegram", Glyph: TelegramGlyph },
  { label: "Messenger", Glyph: MessengerGlyph },
  { label: "QR", Glyph: QrIcon },
] as const;

function PanelShare() {
  const c = useContent(landingContent).how;
  const { lang, t } = useLanguage();
  const s = { ...getRsvpStats(rsvps), opened: sampleViewCount };
  const stats = [
    { label: c.stats.opened, value: s.opened, cls: "text-charcoal" },
    { label: c.stats.attending, value: s.attending, cls: "text-jade-ink" },
    { label: c.stats.notAttending, value: s.notAttending, cls: "text-maroon" },
    { label: c.stats.total, value: s.totalGuests, cls: "text-gold-ink" },
  ];
  return (
    <div className="flex flex-wrap gap-6">
      <div className="flex flex-[1_1_260px] flex-col gap-3">
        <div className="rounded-card bg-sand-light px-3.5 py-3 font-semibold">chongdai.com/i/{inv.slug}</div>
        {/* Where the link goes, as maroon pills with each app's mark in gold. */}
        <div className="flex flex-wrap gap-2 text-[13px] font-semibold text-ivory">
          {SHARE_TARGETS.map(({ label, Glyph }) => (
            <span key={label} className="inline-flex items-center gap-1.5 rounded-full bg-maroon py-2 pr-3.5 pl-3">
              <Glyph size={15} className="text-gold-light" />
              {label}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {stats.map((st) => (
            <div key={st.label} className="rounded-card border border-line px-3 py-2.5">
              <div className="text-xs text-muted">{st.label}</div>
              <div className={cn("text-2xl font-bold", st.cls)}>{formatNumber(st.value, lang)}</div>
            </div>
          ))}
        </div>
      </div>
      <ul className="flex-[1_1_280px] overflow-hidden rounded-card border border-line">
        {rsvps.slice(0, 5).map((r) => (
          <li key={r.id} className="flex justify-between gap-2 border-b border-sand px-3.5 py-2.5 text-sm last:border-b-0">
            <span className="font-semibold">{r.guestName}</span>
            <span className={cn("font-bold", r.attending ? "text-jade-ink" : "text-maroon")}>
              {r.attending ? t.rsvp.attending : t.rsvp.notAttending}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
