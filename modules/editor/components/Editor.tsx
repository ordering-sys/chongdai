"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EASE } from "@/components/motion/Motion";
import { Button, ButtonLink } from "@/components/ui/Button";
import { BackIcon, CheckIcon, ChevronRightIcon, CloseIcon, EyeIcon, LockIcon } from "@/components/ui/Icons";
import { DETAIL_STEP, draftCheckable, missingDetails } from "@/modules/payments/lib/invitation-checks";
import { stepStatuses } from "@/modules/editor/lib/step-status";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { PhoneFrame } from "@/components/invitation/PhoneFrame";
import { useSmoothScrollIn } from "@/components/motion/useSmoothScrollIn";
import { InvitationBody } from "@/modules/guest/components/InvitationBody";
import { PreviewDialog } from "@/modules/designs/shared/PreviewDialog";
import { cn } from "@/lib/cn";
import { useContent, useLanguage } from "@/lib/i18n";
import { formatNumber } from "@/lib/khmer";
import { PLANS, getTemplate, templates } from "@/lib/mock-data";
import type { Draft } from "@/lib/store";
import { editorContent } from "@/modules/editor/content";
import {
  CoupleSection, DateSection, GiftSection, MusicSection, PhotosSection, ScheduleSection, VenueSection,
  type SectionProps,
} from "./Sections";
import { useDraft, type SaveStatus } from "@/modules/editor/hooks/useDraft";
import { usePlanPrices } from "@/modules/plans/PlanPricesProvider";

const SECTIONS: React.ComponentType<SectionProps>[] = [
  CoupleSection, DateSection, VenueSection, ScheduleSection, PhotosSection, MusicSection, GiftSection,
];

/** Where the side preview scrolls for each step (Couple, Date, Venue, Schedule, Photos, Music, Gift). Music: the cover. */
const PREVIEW_TARGET: ("card" | "venue" | "schedule" | "gallery" | "end" | null)[] = ["card", "card", "venue", "schedule", "gallery", null, "end"];
/** The invitation is laid out for a 390 px phone; the frame's screen is 280 px wide. */
const PREVIEW_ZOOM = 280 / 390;

const BACK = "/app";
const payHref = (id: string) => `/app/${id}/pay`;
const dashHref = (id: string) => `/app/${id}/dashboard`;

export function Editor({ initial, initialStep = 0 }: { initial: Draft; initialStep?: number }) {
  const c = useContent(editorContent);
  const { lang } = useLanguage();
  const plan = usePlanPrices();
  const { draft, update, status, flush } = useDraft(initial);
  const [step, setStep] = useState(() => Math.min(Math.max(0, Math.trunc(initialStep)), SECTIONS.length - 1));
  // 1 = moving forward, -1 = back: sets which way the section slides.
  const [direction, setDirection] = useState(1);
  const [previewOpen, setPreviewOpen] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  const template = getTemplate(draft.templateId) ?? templates[0];

  // Side preview (xl): smooth scrolling that keeps the page still while the pointer is over it,
  // and a glide to the part the current step edits.
  const { ref: previewRef, box: previewBox, scrollTo: scrollPreview } = useSmoothScrollIn(template.id);
  useEffect(() => {
    const box = previewBox.current;
    if (!box) return;
    const target = PREVIEW_TARGET[step];
    let top = 0;
    if (target === "end") top = box.scrollHeight;
    else if (target) {
      const el = box.querySelector(`[data-preview-section="${target}"]`);
      if (el) top = el.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop - 8;
    }
    scrollPreview(top);
  }, [step, template.id, previewBox, scrollPreview]);

  // Full-screen preview (phones and tablets): open at the part the current step edits, not at the top.
  const dialogBody = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!previewOpen) return;
    const target = PREVIEW_TARGET[step];
    if (!target) return;
    const id = requestAnimationFrame(() => {
      const root = dialogBody.current;
      if (!root) return;
      const box = root.parentElement; // PreviewDialog's scrolling container
      if (!box) return;
      if (target === "end") return box.scrollTo({ top: box.scrollHeight });
      const el = root.querySelector(`[data-preview-section="${target}"]`);
      if (el) box.scrollTo({ top: el.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop - 8 });
    });
    return () => cancelAnimationFrame(id);
  }, [previewOpen, step]);
  const price = plan.priceOf(template.tier, lang);
  const Section = SECTIONS[step];
  // Photos over the plan limit (after switching to a Basic template) never reach guests.
  const shownPhotos = draft.photos.slice(0, PLANS[template.tier].maxPhotos);
  const previewDraft = shownPhotos.some((p) => p.id === draft.coverPhotoId) ? draft : { ...draft, coverPhotoId: shownPhotos[0]?.id ?? null };
  const last = SECTIONS.length - 1;
  // Editing a published invitation is free: no pay step, changes are live as soon as they save.
  const isLive = draft.status === "live";
  const doneHref = isLive ? dashHref(draft.id) : payHref(draft.id);
  // Same rules as the pay screen and payment API: every field must be filled before publishing.
  const missing = isLive ? [] : missingDetails(draftCheckable(draft));
  const ready = missing.length === 0;
  // Green tick = the step's fields are filled in, wherever the host is in the flow.
  const statuses = stepStatuses(draft, !isLive);
  // First thing each step still needs (steps with nothing missing aren't in the map).
  const missingByStep = new Map(statuses.flatMap((s, i) => (s.needs.length ? [[i, s.needs[0]] as const] : [])));
  /** The first thing the step still needs, e.g. "Add both names". */
  const needLabel = (i: number) => c.incomplete.labels[statuses[i].needs[0]].action;
  const doneCount = statuses.filter((s) => s.state === "complete").length;
  const [showMissing, setShowMissing] = useState(false);
  const blockedLabel = c.incomplete.blocked(formatNumber(missing.length, lang));

  // Move focus to the new section's heading so screen readers announce it.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step]);

  const router = useRouter();
  const saveErrorRef = useRef<HTMLDivElement>(null);
  /**
   * The next screen reads the saved invitation, so finish saving before navigating.
   * If the save failed, stay here and show the error: leaving would show stale details
   * (or, for a live invitation, let the host think guests see the edit).
   */
  async function leave(e: React.MouseEvent, href: string) {
    e.preventDefault();
    if (await flush()) {
      router.push(href);
      return;
    }
    requestAnimationFrame(() => saveErrorRef.current?.scrollIntoView({ block: "center", behavior: scrollBehavior() }));
  }

  /** Publish buttons stay focusable while blocked, so a click can explain what's missing. */
  function tryPublish(e: React.MouseEvent) {
    if (ready) return leave(e, doneHref);
    e.preventDefault();
    setShowMissing(true);
    window.scrollTo({ top: 0, behavior: scrollBehavior() });
  }

  const goTo = (i: number) => {
    setDirection(i >= step ? 1 : -1);
    setStep(i);
    window.scrollTo({ top: 0 });
  };


  const stepLabel = `${c.step} ${formatNumber(step + 1, lang)} ${c.of} ${formatNumber(SECTIONS.length, lang)}`;
  // Khmer names when the UI is Khmer, else English; given names only, like the rest of the host app.
  const given = (s: string) => s.trim().split(/\s+/).at(-1) ?? "";
  const [groom, bride] = lang === "km"
    ? [draft.groomKm || draft.groomEn, draft.brideKm || draft.brideEn]
    : [draft.groomEn || draft.groomKm, draft.brideEn || draft.brideKm];
  const coupleName = groom || bride ? `${given(groom) || "—"} & ${given(bride) || "—"}` : "";

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-20 border-b border-line bg-white">
        <div className="mx-auto flex max-w-[1280px] items-center gap-1.5 px-3 py-2 lg:gap-3 lg:px-6 lg:py-2.5">
          <Link href={BACK} aria-label={c.backToDashboard} className="flex size-11 shrink-0 items-center justify-center rounded-full text-charcoal hover:bg-sand">
            <BackIcon size={22} />
          </Link>
          <div className="min-w-0 grow">
            <div className={cn("truncate text-[15px] leading-[1.6] font-bold lg:text-base", !coupleName && "text-muted")}>{coupleName || c.untitled}</div>
            <div className="flex min-w-0 items-center gap-1.5 text-xs leading-[1.6]">
              <SaveIndicator status={status} />
              {/* The template in use, with a way to change it (drafts only). */}
              <span aria-hidden className="hidden text-muted sm:inline">·</span>
              <span className="hidden min-w-0 truncate text-muted sm:inline">
                {c.template}: {lang === "km" ? template.nameKm : template.nameEn}
              </span>
              {!isLive && (
                <Link href={`/app/new?from=${draft.id}&back=edit`} className="hidden shrink-0 font-semibold text-maroon underline-offset-2 hover:underline sm:inline">
                  {c.changeTemplate}
                </Link>
              )}
            </div>
          </div>
          <LanguageToggle flags className="h-11 shrink-0 rounded-card" />
          {/* The side preview only fits from xl; below that the button opens it full-screen. */}
          <Button variant="secondary" size="sm" className="min-h-11 px-3 text-[13px] xl:hidden" onClick={() => setPreviewOpen(true)}>
            <EyeIcon size={16} />
            {c.preview}
          </Button>
          <ButtonLink
            href={doneHref}
            onClick={tryPublish}
            size="sm"
            variant={step === last ? "secondary" : undefined}
            aria-disabled={!ready || undefined}
            title={ready ? undefined : blockedLabel}
            className="hidden lg:inline-flex"
          >
            {!ready && <LockIcon size={15} />}
            {isLive ? c.done : (
              <>
                {c.publish} · {price.usd} <span className="font-normal opacity-85">({price.riel})</span>
              </>
            )}
            {!ready && <span className="sr-only">. {blockedLabel}</span>}
          </ButtonLink>
        </div>

        {/* Desktop: the seven steps across the top */}
        <nav aria-label={c.sectionsLabel} className="mx-auto hidden max-w-[1280px] px-6 pt-1 pb-3 lg:block">
          <ol className="grid grid-cols-7 gap-2">
            {c.sections.map((label, i) => {
              const need = missingByStep.has(i);
              const done = statuses[i].state === "complete";
              const current = i === step;
              return (
                <li key={label} className="min-w-0">
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    aria-current={current ? "step" : undefined}
                    className="group flex w-full cursor-pointer flex-col gap-2 rounded-[10px] pt-1 pb-1.5 text-left"
                  >
                    <span aria-hidden className={cn("h-1 rounded-full transition-colors", current ? "bg-maroon" : done ? "bg-jade" : need ? "bg-alert/30" : "bg-line")} />
                    <span className="flex min-w-0 items-center gap-2">
                      <span
                        aria-hidden
                        className={cn(
                          "flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                          current
                            ? "bg-maroon text-white"
                            : need
                              ? "border-[1.5px] border-alert/40 bg-alert-soft text-alert"
                              : done
                                ? "bg-jade text-white"
                                : "border-[1.5px] border-line-strong bg-white text-muted",
                        )}
                      >
                        {done ? <CheckIcon size={12} /> : need && !current ? "!" : formatNumber(i + 1, lang)}
                      </span>
                      <span className="flex min-w-0 flex-col">
                        <span className={cn("truncate text-[13px] leading-[1.6] font-semibold group-hover:underline", current ? "text-maroon" : "text-charcoal")}>{label}</span>
                        {need ? (
                          <span className="truncate text-[11px] leading-[1.6] font-medium text-alert">
                            <span className="sr-only">{c.incomplete.stepMissing}: </span>
                            {needLabel(i)}
                          </span>
                        ) : done ? (
                          <span className="truncate text-[11px] leading-[1.6] text-jade-ink">{c.stepDone}</span>
                        ) : null}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>

        {/* Mobile: step count, one segment per step (tap to jump), and what's left */}
        <div className="flex items-center gap-2.5 px-4 pb-1 lg:hidden">
          <span className="shrink-0 text-xs font-semibold text-maroon">{stepLabel}</span>
          <nav aria-label={c.sectionsLabel} className="grid min-w-0 grow grid-cols-7 gap-1">
            {c.sections.map((label, i) => {
              const need = missingByStep.has(i);
              const done = statuses[i].state === "complete";
              const current = i === step;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-current={current ? "step" : undefined}
                  aria-label={`${label}${need ? `. ${c.incomplete.stepMissing}` : done ? `. ${c.stepDone}` : ""}`}
                  className="flex h-11 cursor-pointer items-center"
                >
                  <span aria-hidden className={cn("h-1.5 w-full rounded-full", current ? "bg-maroon" : done ? "bg-jade" : need ? "bg-alert/30" : "bg-line")} />
                </button>
              );
            })}
          </nav>
          {!isLive && !ready && (
            <button
              type="button"
              onClick={() => goTo(DETAIL_STEP[missing[0]])}
              className="flex min-h-8 shrink-0 cursor-pointer items-center rounded-full bg-alert-soft px-2.5 text-[11px] font-semibold text-alert"
            >
              {c.toDo(formatNumber(missingByStep.size, lang))}
            </button>
          )}
        </div>
        {/* Mobile: what the current step still needs */}
        {missingByStep.has(step) && (
          <div role="status" className="flex items-center gap-2 border-t border-alert/15 bg-alert-soft px-4 py-2 text-xs font-semibold text-alert lg:hidden">
            <span aria-hidden className="flex size-5 shrink-0 items-center justify-center rounded-full bg-alert text-[11px] font-bold text-white">!</span>
            <span className="leading-[1.6]">{needLabel(step)}</span>
          </div>
        )}
      </header>

      <div className="mx-auto flex w-full max-w-[1280px] grow gap-10 px-4 pt-5 pb-28 lg:px-6 lg:pt-8">
        <main className="flex min-w-0 grow flex-col">
          <div className="mb-4 lg:mb-6">
            <div className="text-[13px] leading-[1.6] font-semibold text-maroon">{stepLabel}</div>
            {/* unslop-anything-ignore focus-removed -- focused by code on step change, not by Tab */}
            <h1 ref={headingRef} tabIndex={-1} className="mt-0.5 text-xl leading-[1.6] font-bold outline-none lg:text-[30px]">
              {c.sections[step]}
            </h1>
            <p className="mt-0.5 text-[13px] leading-[1.7] text-muted lg:text-[15px]">{c.hints[step]}</p>
          </div>

          {/* Shown after a blocked Publish click; disappears once everything is filled in. */}
          <AnimatePresence initial={false}>
            {showMissing && !ready && (
              <motion.div
                key="missing"
                role="alert"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="overflow-hidden"
              >
                <div className="mb-4 rounded-card border border-maroon/25 bg-rose-soft p-4">
                  <div className="flex items-start gap-3">
                    <div className="min-w-0 grow">
                      <h2 className="text-sm leading-[1.6] font-bold text-maroon">{c.incomplete.title}</h2>
                      <p className="text-[13px] text-ink-soft">{c.incomplete.body}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowMissing(false)}
                      aria-label={c.incomplete.close}
                      className="-m-1.5 flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-maroon hover:bg-white/60"
                    >
                      <CloseIcon size={16} />
                    </button>
                  </div>
                  <ul className="mt-2.5 flex flex-col gap-1.5">
                    {missing.map((m) => (
                      <li key={m} className="flex items-center justify-between gap-3 rounded-[10px] bg-white px-3 py-1">
                        <span className="flex min-w-0 items-center gap-2 text-sm">
                          <span className="leading-[1.7]">{c.incomplete.labels[m].item}</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => goTo(DETAIL_STEP[m])}
                          className="flex min-h-11 shrink-0 cursor-pointer items-center gap-1 text-sm font-semibold text-maroon hover:underline"
                        >
                          {c.incomplete.fix}
                          <ChevronRightIcon size={14} />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="min-h-[24rem] lg:min-h-[30rem]">
            <motion.div
              key={step}
              custom={direction}
              variants={{
                enter: (d: number) => ({ opacity: 0, x: d * 28 }),
                center: { opacity: 1, x: 0 },
              }}
              initial="enter"
              animate="center"
              transition={{ duration: 0.18, ease: EASE }}
            >
              <Section draft={draft} update={update} tier={template.tier} />
            </motion.div>
          </div>
          {status === "error" && (
            <div ref={saveErrorRef} role="alert" className="mt-3 flex flex-col gap-2.5 rounded-card border border-maroon/25 bg-rose-soft p-3.5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[13px] leading-[1.7] text-maroon">{c.saveFailed}</p>
              <Button variant="secondary" size="sm" className="shrink-0" onClick={() => void flush()}>
                {c.saveRetry}
              </Button>
            </div>
          )}
        </main>

        {/* Desktop live preview */}
        <aside aria-label={c.livePreview} className="sticky top-40 hidden max-h-[calc(100dvh-14rem)] shrink-0 flex-col items-center gap-3 self-start overflow-y-auto xl:flex">
          <div className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink-soft shadow-card">
            {c.livePreview}
          </div>
          <PhoneFrame className="h-[min(600px,calc(100dvh-18rem))]">
            {/* The box scrolls smoothly with the wheel or trackpad (Lenis), or by its thin scrollbar; the page stays
                still meanwhile. Only the invitation inside is inert, so its buttons and links can't be used
                (an inert scroller would pass the wheel to the page). */}
            <div
              ref={previewRef}
              aria-hidden
              className="h-full overflow-x-hidden overflow-y-auto overscroll-contain bg-white [container-type:size] [scrollbar-color:color-mix(in_srgb,var(--color-maroon)_35%,transparent)_transparent] [scrollbar-width:thin]"
            >
              <div inert style={{ zoom: PREVIEW_ZOOM, width: 390, "--sn-zoom": PREVIEW_ZOOM } as React.CSSProperties}>
                <InvitationBody invitation={previewDraft} photos={shownPhotos} template={template} url={`/i/${draft.slug}`} />
              </div>
            </div>
          </PhoneFrame>
          {PREVIEW_TARGET[step] === "end" && <p className="max-w-[300px] text-center text-xs leading-[1.7] text-muted">{c.giftPreviewNote}</p>}
        </aside>
      </div>

      {/* Step navigation: one bar along the bottom on every screen size */}
      <div className="fixed inset-x-0 bottom-0 z-10 border-t border-line bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1280px] items-center gap-2.5 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:gap-4 lg:px-6">
          <Button variant="secondary" className="flex-1 lg:flex-none" onClick={() => goTo(step - 1)} disabled={step === 0}>
            <BackIcon size={16} />
            {c.back}
          </Button>
          <p className="hidden grow text-center text-[13px] leading-[1.6] text-muted lg:block">
            {c.progress(formatNumber(doneCount, lang), formatNumber(SECTIONS.length, lang))}
            {!isLive && (
              <>
                {" · "}
                {ready ? (
                  <span className="text-jade-ink">{c.incomplete.allSet}</span>
                ) : (
                  <button type="button" onClick={() => goTo(DETAIL_STEP[missing[0]])} className="cursor-pointer font-semibold text-alert hover:underline">
                    {c.incomplete.attention(formatNumber(missingByStep.size, lang))}
                  </button>
                )}
              </>
            )}
          </p>
          {step < last ? (
            <Button className="flex-[2] lg:flex-none" onClick={() => goTo(step + 1)}>
              <span className="lg:hidden">{c.next}</span>
              <span className="hidden lg:inline">{c.nextTo(c.sections[step + 1])}</span>
              <ChevronRightIcon size={16} />
            </Button>
          ) : (
            <ButtonLink
              href={doneHref}
              onClick={tryPublish}
              aria-disabled={!ready || undefined}
              title={ready ? undefined : blockedLabel}
              className="flex-[2] lg:flex-none"
            >
              {!ready && <LockIcon size={15} />}
              {isLive ? c.done : c.toPay}
              {ready && <ChevronRightIcon size={16} />}
              {!ready && <span className="sr-only">. {blockedLabel}</span>}
            </ButtonLink>
          )}
        </div>
      </div>

      <PreviewDialog open={previewOpen} onClose={() => setPreviewOpen(false)} invitation={previewDraft} photos={shownPhotos} label={c.livePreview} closeLabel={c.closePreview} body={<div ref={dialogBody}><InvitationBody invitation={previewDraft} photos={shownPhotos} template={template} url={`/i/${draft.slug}`} /></div>} />
    </div>
  );
}

/** Smooth scrolling, unless the person asked for reduced motion (the CSS rule doesn't reach JS scrolling). */
function scrollBehavior(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}

function SaveIndicator({ status }: { status: SaveStatus }) {
  const c = useContent(editorContent);
  return (
    <>
      <div aria-hidden className={cn("flex items-center gap-1 text-xs", status === "error" ? "text-maroon" : status === "saving" ? "text-muted" : "text-jade-ink")}>
        {status === "saved" && <CheckIcon size={12} />}
        {status === "saving" ? c.saving : status === "saved" ? c.saved : c.saveFailedShort}
      </div>
      {/* Screen readers hear only "saved" or the error, not every keystroke. */}
      <span role="status" className="sr-only">{status === "saving" ? "" : status === "saved" ? c.saved : c.saveFailedShort}</span>
    </>
  );
}
