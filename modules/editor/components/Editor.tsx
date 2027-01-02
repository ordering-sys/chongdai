"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EASE } from "@/components/motion/Motion";
import { Button, ButtonLink } from "@/components/ui/Button";
import { BackIcon, CheckIcon, ChevronRightIcon, ExpandIcon, EyeIcon, LockIcon } from "@/components/ui/Icons";
import { MissingDetails } from "@/modules/payments/components/MissingDetails";
import { DETAIL_STEP, draftCheckable, missingDetails } from "@/modules/payments/lib/invitation-checks";
import { stepStatuses } from "@/modules/editor/lib/step-status";
import { DisplayControls } from "@/components/ui/DisplayControls";
import { PhoneFrame } from "@/components/invitation/PhoneFrame";
import { useSmoothScrollIn } from "@/components/motion/useSmoothScrollIn";
import { InvitationBody } from "@/modules/guest/components/InvitationBody";
import { DevicePreview, DeviceSwitch, type Device } from "@/modules/designs/shared/DevicePreview";
import type { PreviewTarget } from "@/modules/designs/shared/preview-message";
import { PreviewDialog } from "@/modules/designs/shared/PreviewDialog";
import { cn } from "@/lib/cn";
import { formOfTemplate, oneName } from "@/lib/event-names";
import { useContent, useLanguage } from "@/lib/i18n";
import { formatNumber } from "@/lib/khmer";
import { PLANS, getTemplate, templates } from "@/lib/mock-data";
import type { Draft } from "@/lib/store";
import { editorContent } from "@/modules/editor/content";
import { BirthdaySection } from "@/modules/event-forms/birthday/BirthdaySection";
import { birthdayContent } from "@/modules/event-forms/birthday/content";
import {
  CoupleSection, DateSection, GiftSection, MusicSection, PhotosSection, ScheduleSection, VenueSection,
  type SectionProps,
} from "./Sections";
import { useDraft, type SaveStatus } from "@/modules/editor/hooks/useDraft";

const SECTIONS: React.ComponentType<SectionProps>[] = [
  CoupleSection, DateSection, VenueSection, ScheduleSection, PhotosSection, MusicSection, GiftSection,
];

/** Where the side preview scrolls for each step (Couple, Date, Venue, Schedule, Photos, Music, Gift). Music: the cover. */
const PREVIEW_TARGET: PreviewTarget[] = ["card", "card", "venue", "schedule", "gallery", null, "end"];
/** The invitation is laid out for a 390 px phone; the frame's screen is 280 px wide. */
const PREVIEW_ZOOM = 280 / 390;

const BACK = "/app";
const payHref = (id: string) => `/app/${id}/pay`;
const dashHref = (id: string) => `/app/${id}/dashboard`;

export function Editor({ initial, initialStep = 0 }: { initial: Draft; initialStep?: number }) {
  const c = useContent(editorContent);
  const { lang } = useLanguage();
  const { draft, update, status, flush } = useDraft(initial);
  const [step, setStep] = useState(() => Math.min(Math.max(0, Math.trunc(initialStep)), SECTIONS.length - 1));
  // 1 = moving forward, -1 = back: sets which way the section slides.
  const [direction, setDirection] = useState(1);
  const [previewOpen, setPreviewOpen] = useState(false);
  // The screen the invitation is previewed on, beside the form and in the large view.
  const [device, setDevice] = useState<Device>("phone");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  const template = getTemplate(draft.templateId) ?? templates[0];

  // Side preview (xl): smooth scrolling that keeps the page still while the pointer is over it,
  // and a glide to the part the current step edits.
  const { ref: previewRef, box: previewBox, scrollTo: scrollPreview } = useSmoothScrollIn(template.id);
  useEffect(() => {
    const box = previewBox.current;
    if (!box?.clientHeight) return;
    const target = PREVIEW_TARGET[step];
    let top = 0;
    if (target === "end") top = box.scrollHeight;
    else if (target) {
      const el = box.querySelector(`[data-preview-section="${target}"]`);
      // Leave the section heading clear of the phone's camera cutout.
      if (el) {
        const bounds = box.getBoundingClientRect();
        const scale = bounds.height / box.clientHeight;
        top = (el.getBoundingClientRect().top - bounds.top) / scale + box.scrollTop - 40;
      }
    }
    scrollPreview(top);
  }, [step, template.id, device, previewBox, scrollPreview]);

  // Open the full-screen preview at the section being edited.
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
  // The first step asks for the names, so it depends on the kind of event.
  const birthday = useContent(birthdayContent);
  const isBirthday = formOfTemplate(template.id) === "birthday";
  const Section = isBirthday && step === 0 ? BirthdaySection : SECTIONS[step];
  const sections = isBirthday ? [birthday.step, ...c.sections.slice(1)] : c.sections;
  const hint = isBirthday && step === 0 ? birthday.hint : c.hints[step];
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
  const title = oneName(draft)?.[lang] ?? (groom || bride ? `${given(groom) || "—"} & ${given(bride) || "—"}` : "");

  return (
    <div className="glass-shell glass-vivid flex min-h-dvh flex-col">
      {/* Two separate glass bars that stay on top together: the navbar, then the step progress. */}
      <header className="sticky top-0 z-20 flex flex-col gap-2 lg:top-3 lg:mx-auto lg:mt-3 lg:w-[calc(100%-3rem)] lg:max-w-[1232px] lg:gap-2.5">
        {/* Above the step bar, so its language menu opens over it. */}
        <div className="glass-bar relative z-10 flex items-center gap-1.5 border-b border-line px-3 py-2 lg:gap-3 lg:rounded-3xl lg:border-0 lg:px-5">
          <Link href={BACK} aria-label={c.backToDashboard} className="flex size-11 shrink-0 items-center justify-center rounded-full text-charcoal hover:bg-sand">
            <BackIcon size={22} />
          </Link>
          <div className="min-w-0 grow">
            <div className={cn("truncate text-[15px] leading-[1.6] font-bold lg:text-base", !title && "text-muted")}>{title || c.untitled}</div>
            <div className="flex min-w-0 items-center gap-1.5 text-xs leading-[1.6]">
              <SaveIndicator status={status} />
              {!isLive && <span aria-hidden className="hidden text-muted sm:inline">·</span>}
              {!isLive && (
                <Link href={`/app/new?from=${draft.id}&back=edit`} className="hidden shrink-0 font-semibold text-maroon underline-offset-2 hover:underline sm:inline">
                  {c.changeTemplate}
                </Link>
              )}
            </div>
          </div>
          <DisplayControls />
          <Button variant="secondary" size="sm" aria-label={c.preview} className="min-h-11 px-3 text-[13px] xl:hidden" onClick={() => setPreviewOpen(true)}>
            <EyeIcon size={16} />
            <span className="max-sm:hidden">{c.preview}</span>
          </Button>
          <ButtonLink
            href={doneHref}
            onClick={tryPublish}
            size="sm"
            variant={step === last ? "secondary" : undefined}
            aria-disabled={!ready || undefined}
            title={ready ? undefined : blockedLabel}
            className="max-lg:hidden"
          >
            {!ready && <LockIcon size={15} />}
            {isLive ? c.done : c.publish}
            {!ready && <span className="sr-only">. {blockedLabel}</span>}
          </ButtonLink>
        </div>

        {/* Desktop: the seven steps in a row, joined by a line that turns green behind finished ones */}
        <nav aria-label={c.sectionsLabel} className="glass-bar hidden rounded-full p-1.5 lg:block">
          <ol className="flex items-center">
            {sections.map((label, i) => {
              const need = missingByStep.has(i);
              const done = statuses[i].state === "complete";
              const current = i === step;
              return (
                <li key={label} className={cn("flex min-w-0 items-center", i < last && "grow")}>
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    aria-current={current ? "step" : undefined}
                    className={cn("flex min-h-11 min-w-0 cursor-pointer items-center gap-2 rounded-full pr-4 pl-2.5 text-left transition-colors", current ? "glass-tile" : "hover:bg-sand-light")}
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                        current ? "bg-maroon text-white" : done ? "bg-jade text-white" : "border-[1.5px] border-line-strong text-muted",
                      )}
                    >
                      {done ? <CheckIcon size={12} /> : formatNumber(i + 1, lang)}
                    </span>
                    <span className={cn("truncate text-[13px] leading-[1.6]", current ? "font-bold text-maroon" : "font-medium text-charcoal")}>{label}</span>
                    {(need || done) && <span className="sr-only">. {need ? c.incomplete.stepMissing : c.stepDone}</span>}
                  </button>
                  {i < last && <span aria-hidden className={cn("mx-1 h-0.5 min-w-2 grow rounded-full", done ? "bg-jade" : "bg-line-strong")} />}
                </li>
              );
            })}
          </ol>
        </nav>

        {/* Mobile: step count, one segment per step (tap to jump), and what's left */}
        <div className="glass-bar mx-3 flex items-center gap-2.5 rounded-full pr-2 pl-4 lg:hidden">
          <span className="shrink-0 text-xs font-semibold text-maroon">{stepLabel}</span>
          <nav aria-label={c.sectionsLabel} className="grid min-w-0 grow grid-cols-7 gap-1">
            {sections.map((label, i) => {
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
                  <span aria-hidden className={cn("h-1.5 w-full rounded-full", current ? "bg-maroon" : done ? "bg-jade" : "bg-line-strong")} />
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
      </header>

      <div className="mx-auto flex w-full max-w-[1280px] grow gap-10 px-4 pt-5 pb-28 lg:px-6 lg:pt-7 lg:pb-32">
        <main className="flex min-w-0 grow flex-col">
          <div className="mb-4 lg:mb-6">
            {/* unslop-anything-ignore focus-removed -- focused by code on step change, not by Tab */}
            <h1 ref={headingRef} tabIndex={-1} className="text-xl leading-[1.6] font-bold outline-none lg:text-[28px]">
              {sections[step]}
            </h1>
            <p className="mt-0.5 text-[13px] leading-[1.7] text-muted lg:text-[15px]">{hint}</p>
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
                // The padding leaves room for the card's shadow while the height animates.
                className="-mx-4 overflow-hidden px-4 pt-px pb-5"
              >
                <MissingDetails
                  missing={missing}
                  title={c.incomplete.title}
                  body={c.incomplete.body}
                  onPick={(m) => goTo(DETAIL_STEP[m])}
                  onClose={() => setShowMissing(false)}
                  closeLabel={c.incomplete.close}
                  className="rounded-3xl bg-white p-4 shadow-card lg:p-5"
                />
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
            <div ref={saveErrorRef} role="alert" className="mt-3 flex flex-col gap-2.5 rounded-card border border-alert/25 bg-alert-soft p-3.5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[13px] leading-[1.7] text-alert">{c.saveFailed}</p>
              <Button variant="secondary" size="sm" className="shrink-0" onClick={() => void flush()}>
                {c.saveRetry}
              </Button>
            </div>
          )}
        </main>

        {/* Desktop live preview */}
        <aside aria-label={c.livePreview} className={cn("sticky top-40 hidden h-[calc(100dvh-18rem)] shrink-0 flex-col items-center gap-3 self-start xl:flex", device === "phone" ? "w-[300px]" : "w-[420px]")}>
          <div className="flex items-center gap-2">
            <DeviceSwitch device={device} onChange={setDevice} className="glass-tile" />
            <button type="button" onClick={() => setPreviewOpen(true)} aria-label={c.enlarge} title={c.enlarge} className="glass-tile flex size-[52px] cursor-pointer items-center justify-center rounded-full text-charcoal hover:text-maroon">
              <ExpandIcon size={18} />
            </button>
          </div>
          {device !== "phone" ? (
            <DevicePreview key={device} device={device} invitation={previewDraft} photos={shownPhotos} url={`/i/${draft.slug}`} target={PREVIEW_TARGET[step]} label={c.livePreview} className="min-h-0 w-full flex-1" />
          ) : (
          <PhoneFrame className="min-h-0 flex-1">
            {/* The box scrolls smoothly with the wheel or trackpad (Lenis); the page stays
                still meanwhile. Only the invitation inside is inert, so its buttons and links can't be used
                (an inert scroller would pass the wheel to the page). */}
            <div
              ref={previewRef}
              aria-hidden
              className="light-surface h-full overflow-x-hidden overflow-y-auto overscroll-contain bg-white [container-type:size] [scrollbar-width:none]"
            >
              <div inert style={{ zoom: PREVIEW_ZOOM, width: 390, "--sn-zoom": PREVIEW_ZOOM } as React.CSSProperties}>
                <InvitationBody invitation={previewDraft} photos={shownPhotos} template={template} url={`/i/${draft.slug}`} />
              </div>
            </div>
          </PhoneFrame>
          )}
          {PREVIEW_TARGET[step] === "end" && draft.giftQrUrl && <p className="max-w-[300px] text-center text-xs leading-[1.7] text-muted">{c.giftPreviewNote}</p>}
        </aside>
      </div>

      {/* Step navigation: one bar along the bottom on every screen size */}
      <div className="fixed inset-x-0 bottom-0 glass-bar z-10 border-t border-line lg:inset-x-6 lg:bottom-3 lg:mx-auto lg:max-w-[1232px] lg:rounded-3xl lg:border-0">
        <div className="mx-auto flex max-w-[1280px] items-center gap-2.5 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:gap-4 lg:px-3">
          <Button variant="secondary" className="flex-1 lg:flex-none" onClick={() => goTo(step - 1)} disabled={step === 0}>
            <BackIcon size={16} />
            {c.back}
          </Button>
          <p className="hidden grow text-center text-[13px] leading-[1.6] text-muted lg:block">
            {!isLive && (
              <>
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
              <span className="hidden lg:inline">{c.nextTo(sections[step + 1])}</span>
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

      <PreviewDialog open={previewOpen} onClose={() => setPreviewOpen(false)} invitation={previewDraft} photos={shownPhotos} label={c.livePreview} closeLabel={c.closePreview} devices={{ device, onChange: setDevice, url: `/i/${draft.slug}`, target: PREVIEW_TARGET[step] }} body={<div ref={dialogBody}><InvitationBody invitation={previewDraft} photos={shownPhotos} template={template} url={`/i/${draft.slug}`} /></div>} />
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
      <div aria-hidden className={cn("flex items-center gap-1 text-xs", status === "error" ? "text-alert" : status === "saving" ? "text-muted" : "text-jade-ink")}>
        {status === "saved" && <CheckIcon size={12} />}
        {status === "saving" ? c.saving : status === "saved" ? c.saved : c.saveFailedShort}
      </div>
      {/* Screen readers hear only "saved" or the error, not every keystroke. */}
      <span role="status" className="sr-only">{status === "saving" ? "" : status === "saved" ? c.saved : c.saveFailedShort}</span>
    </>
  );
}
