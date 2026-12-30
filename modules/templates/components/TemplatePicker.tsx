"use client";

import { EVENT_TYPES, eventType } from "@/lib/event-types";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { SPRING } from "@/components/motion/Motion";
import { useSmoothScrollIn } from "@/components/motion/useSmoothScrollIn";
import { TierBadge } from "@/components/ui/Badge";
import { BackIcon, ChevronRightIcon, CloseIcon } from "@/components/ui/Icons";
import { InvitationBody } from "@/modules/guest/components/InvitationBody";
import { useCloseOnHide } from "@/components/ui/use-close-on-hide";
import { DisplayControls } from "@/components/ui/DisplayControls";
import { LoadingBlock } from "@/components/ui/Spinner";
import { Lotus } from "@/components/invitation/Lotus";
import { OpeningThumb } from "@/modules/designs/shared/OpeningThumb";
import { isSameDesign, oneDesignEach } from "@/modules/templates/lib/one-design-each";
import { cn } from "@/lib/cn";
import { useContent, useLanguage } from "@/lib/i18n";
import Link from "next/link";
import { sampleInvitation as sample, samplePhotos, templates, type Template } from "@/lib/mock-data";
import { changeTemplate, createDraft, getDraft, listPickableTemplateIds, type Session } from "@/lib/store";
import { HostShell } from "@/modules/dashboard/components/HostShell";
import { usePlanPrices } from "@/modules/plans/PlanPricesProvider";

type Draft = NonNullable<Awaited<ReturnType<typeof getDraft>>>;

const content = {
  en: { device: "Preview on", phone: "Phone", tablet: "Tablet", desktop: "Computer", title: "Pick a template", subtitle: "Tap a design to preview it with sample details. You can change it before you publish.", count: (n: number) => `${n} templates`, all: "All", eventType: "Event type", prevTemplate: "Previous template", nextTemplate: "Next template", preview: "Preview", sample: "Sample details", yours: "Your details", use: "Use this template", closePreview: "Close preview", creating: "Creating…", unavailable: "That design is no longer available. Please pick another one.", failed: "Couldn't create the invitation. Check your connection and try again.", slow: "This is taking longer than usual. Check your connection and try again.", cantChange: "This invitation can't change template any more. Your details are unchanged.", backToIt: "Back to the invitation", draftLimit: "You can keep up to 5 drafts. Delete or publish one to start a new invitation." },
  km: { device: "មើលលើ", phone: "ទូរសព្ទ", tablet: "ថេប្លេត", desktop: "កុំព្យូទ័រ", title: "ជ្រើសរើសគំរូ", subtitle: "ចុចលើគំរូ ដើម្បីមើលជាមុនជាមួយព័ត៌មានគំរូ។ អ្នកអាចប្ដូរបានមុនពេលបោះពុម្ព។", count: (n: number) => `គំរូ ${n}`, all: "ទាំងអស់", eventType: "ប្រភេទកម្មវិធី", prevTemplate: "គំរូមុន", nextTemplate: "គំរូបន្ទាប់", preview: "មើលជាមុន", sample: "ព័ត៌មានគំរូ", yours: "ព័ត៌មានរបស់អ្នក", use: "ប្រើគំរូនេះ", closePreview: "បិទការមើលជាមុន", creating: "កំពុងបង្កើត…", unavailable: "គំរូនេះមិនអាចជ្រើសបានទៀតទេ។ សូមជ្រើសគំរូផ្សេង។", failed: "មិនអាចបង្កើតលិខិតអញ្ជើញបានទេ។ សូមពិនិត្យអ៊ីនធឺណិត ហើយព្យាយាមម្ដងទៀត។", slow: "ចំណាយពេលយូរជាងធម្មតា។ សូមពិនិត្យអ៊ីនធឺណិត ហើយព្យាយាមម្ដងទៀត។", cantChange: "លិខិតអញ្ជើញនេះមិនអាចប្ដូរគំរូបានទៀតទេ។ ព័ត៌មានរបស់អ្នកនៅដដែល។", backToIt: "ត្រឡប់ទៅលិខិតអញ្ជើញវិញ", draftLimit: "អ្នកអាចរក្សាទុកសេចក្ដីព្រាងបានត្រឹម ៥ ប៉ុណ្ណោះ។ សូមលុប ឬបោះពុម្ពមួយ ដើម្បីបង្កើតលិខិតអញ្ជើញថ្មី។" },
};

/**
 * The templates hosts may pick: ours, without the ones staff hid. Undefined while loading; all of
 * them when the list can't be read. Hidden ones keep working for the invitations already using them.
 */
function usePickableTemplates(): Template[] | undefined {
  const [open, setOpen] = useState<Template[]>();
  useEffect(() => {
    let gone = false;
    listPickableTemplateIds().catch(() => null).then((ids) => {
      if (!gone) setOpen(ids ? templates.filter((tpl) => ids.includes(tpl.id)) : templates);
    });
    return () => { gone = true; };
  }, []);
  return open;
}

export function TemplatePicker({ session }: { session: Session }) {
  const c = useContent(content);
  const { lang, t } = useLanguage();
  const plan = usePlanPrices();
  const [filter, setFilter] = useState<"all" | keyof typeof EVENT_TYPES>("all");
  const pickable = usePickableTemplates();
  const variantsOf = (design: Template) => (pickable ?? []).filter((tpl) => isSameDesign(tpl, design));

  // ?template=<id> (from the landing page): create the draft straight away and open the
  // editor, skipping the picker. Not when switching template for an existing draft (?from=).
  const router = useRouter();
  const params = useSearchParams();
  // ?preview=<id> (a template card on the landing page): open that template's preview first.
  const [asked, setSelected] = useState<Template | null>(() => templates.find((tpl) => tpl.id === params.get("preview")) ?? null);
  const selected = asked && pickable?.includes(asked) ? asked : null;
  const linked = params.get("from") ? undefined : templates.find((tpl) => tpl.id === params.get("template"));
  const autoTemplate = linked && pickable?.includes(linked) ? linked : undefined;
  // A link to a design staff have hidden since: say so, and show the others.
  const unavailable = !!pickable && [asked, linked].some((tpl) => tpl && !pickable.includes(tpl));
  const [autoFailed, setAutoFailed] = useState<false | "failed" | "slow" | "draftLimit">(false);
  const autoStarted = useRef(false);
  useEffect(() => {
    if (!autoTemplate || autoStarted.current) return;
    autoStarted.current = true; // once only, even when effects run twice in dev
    // A hung request shouldn't leave the host on "Creating…" with no way out.
    const slow = setTimeout(() => setAutoFailed((f) => f || "slow"), 10_000);
    createDraft(autoTemplate.id).finally(() => clearTimeout(slow)).then(
      // replace: Back from the editor shouldn't land here and create another draft.
      (draft) => router.replace(`/app/${draft.id}/edit`),
      (err) => {
        console.error("Couldn't create invitation:", err);
        setAutoFailed(err instanceof Error && err.message === "draft_limit" ? "draftLimit" : "failed");
      },
    );
  }, [autoTemplate, router]);

  if (linked && (!pickable || autoTemplate) && !autoFailed) {
    return (
      <main className="flex min-h-dvh flex-col items-center justify-center gap-3 px-6 text-center">
        <span className="motion-safe:animate-pulse">
          <Lotus size={44} color="var(--color-gold)" strokeWidth={1.2} />
        </span>
        <p role="status" className="font-semibold">{c.creating}</p>
        <p className="text-sm text-muted">{lang === "km" ? linked.nameKm : linked.nameEn}</p>
      </main>
    );
  }
  const shown = filter === "all" ? oneDesignEach(pickable ?? []) : (pickable ?? []).filter((tpl) => tpl.eventType === filter);
  const filters: ReadonlyArray<readonly ["all" | keyof typeof EVENT_TYPES, string]> = [
    ["all", c.all],
    ...(Object.keys(EVENT_TYPES) as Array<keyof typeof EVENT_TYPES>).map((id) => [id, eventType(id)[lang]] as const),
  ];
  const comingSoon = lang === "km" ? "ឆាប់ៗនេះ" : "Coming Soon";

  return (
    <HostShell session={session} active={params.get("from") ? undefined : "new"} title={c.title}>
      <main className="flex min-h-[calc(100dvh-61px)] w-full flex-col px-4 py-4 lg:min-h-dvh lg:px-[clamp(1.5rem,3vw,4rem)]">
        <DisplayControls className="hidden lg:ml-auto lg:flex lg:w-fit" />
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <div className="max-lg:hidden">
            <h2 className="text-[30px] leading-[1.6] font-bold">{c.title}</h2>
            <p className="max-w-[560px] text-[15px] leading-[1.7] text-muted">{c.subtitle}</p>
          </div>
          <p className="w-full text-[13px] leading-[1.7] text-muted lg:hidden">{c.subtitle}</p>
          <div role="group" aria-label={c.eventType} className="flex w-full min-w-0 items-center gap-2 overflow-x-auto py-1 lg:flex-wrap lg:overflow-visible">
            {filters.map(([value, label]) => (
              <button
                key={value}
                type="button"
                aria-pressed={filter === value}
                onClick={() => setFilter(value)}
                className={cn(
                  "relative min-h-11 cursor-pointer rounded-full border-[1.5px] px-4 text-sm leading-[1.6] font-semibold whitespace-nowrap transition-colors",
                  filter === value ? "border-charcoal text-white night:border-maroon" : "border-line-strong bg-white text-charcoal hover:bg-sand-light",
                )}
              >
                {filter === value && (
                  <motion.span layoutId="picker-filter" transition={SPRING} aria-hidden className="absolute -inset-[1.5px] rounded-full bg-charcoal night:bg-maroon" />
                )}
                <span className="relative">{label}</span>
              </button>
            ))}
          </div>
        </div>
        {pickable && (filter !== "all" && shown.length === 0 ? (
          <div role="status" className="flex grow flex-col items-center justify-center gap-2 py-10 text-center">
            <p className="text-sm text-muted">{eventType(filter)[lang]}</p>
            <h3 className="text-2xl leading-relaxed font-bold">{comingSoon}</h3>
          </div>
        ) : (
          <p className="mt-4 text-[13px] text-muted lg:mt-6">{c.count(shown.length)}</p>
        ))}
      {!pickable && <LoadingBlock className="h-64" />}

      {unavailable && <p role="status" className="mt-3 rounded-card bg-gold-soft px-3.5 py-2.5 text-sm text-gold-ink">{c.unavailable}</p>}

      {autoFailed && (
        <p role="alert" className="mt-3 rounded-card bg-alert-soft px-3.5 py-2.5 text-sm text-alert">{autoFailed === "slow" ? c.slow : autoFailed === "draftLimit" ? c.draftLimit : c.failed}</p>
      )}

      {/* Plain list: filtering swaps the cards at once (the chip's sliding pill marks the choice). */}
      <ul className="mt-2 grid grid-cols-2 gap-3 pb-6 empty:hidden sm:grid-cols-[repeat(auto-fill,minmax(12rem,1fr))] lg:gap-5 xl:grid-cols-[repeat(auto-fill,minmax(13rem,1fr))]">
        {shown.map((tpl) => {
          const name = lang === "km" ? tpl.nameKm : tpl.nameEn;
          const variants = filter === "all" ? variantsOf(tpl) : [tpl];
          const event = variants.map((variant) => eventType(variant.eventType)[lang]).join(" · ");
          return (
            <li key={tpl.id}>
              <motion.button
                type="button"
                onClick={() => setSelected(tpl)}
                aria-label={`${name} · ${event} · ${t.tier[tpl.tier]} · ${plan.priceOf(tpl.tier, lang).both}`}
                whileTap={{ scale: 0.97 }}
                className="group flex w-full cursor-pointer flex-col gap-2 rounded-card bg-white p-2 text-left shadow-card transition-[box-shadow,translate] duration-300 hover:-translate-y-0.5 hover:shadow-lift focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <div className="overflow-hidden rounded-[8px]">
                  <OpeningThumb template={tpl} size="md" sizes="(min-width: 640px) 260px, 45vw" className="aspect-[13/24] transition-transform duration-500 group-hover:scale-[1.03]" />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-x-1 px-0.5">
                  <span className="min-w-0 truncate text-sm font-semibold">{name}</span>
                  <span className="text-[13px] font-bold text-maroon">{plan.priceOf(tpl.tier, lang).usd}</span>
                  {filter === "all" && <span className="w-full text-[13px] leading-[1.6] text-muted">{event}</span>}
                </div>
                <div className="flex items-center justify-between gap-1 px-0.5 pb-0.5">
                  <TierBadge tier={tpl.tier} className="text-[11px]" />
                  <span className="text-[11px] text-muted">{plan.priceOf(tpl.tier, lang).riel}</span>
                </div>
              </motion.button>
            </li>
          );
        })}
      </ul>

      <TemplatePreview
        template={selected}
        variants={selected && filter === "all" ? variantsOf(selected) : []}
        onVariant={setSelected}
        onClose={() => setSelected(null)}
        onStep={(dir) => {
          if (!selected || shown.length < 2) return;
          const i = shown.findIndex((tpl) => isSameDesign(tpl, selected));
          const next = shown[(i + dir + shown.length) % shown.length];
          setSelected(variantsOf(next).find((tpl) => tpl.eventType === selected.eventType) ?? next);
        }}
      />
      </main>
    </HostShell>
  );
}

/** Full-screen preview: the real invitation in this template, with previous / next and the choose button. */
type Device = "phone" | "tablet" | "desktop";
const DEVICES: Device[] = ["phone", "tablet", "desktop"];

// Real device sizes in CSS pixels, bezel included: iPhone (390×844 screen, 11 px bezel), iPad (834×1112, 18 px).
const FRAME = { phone: { w: 412, h: 866 }, tablet: { w: 870, h: 1148 } } as const;

function DeviceIcon({ device }: { device: Device }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
      {device === "phone" && <><rect x="7" y="2" width="10" height="20" rx="2" /><path d="M11 18h2" /></>}
      {device === "tablet" && <><rect x="4" y="2" width="16" height="20" rx="2" /><path d="M11 18h2" /></>}
      {device === "desktop" && <><rect x="2" y="4" width="20" height="13" rx="2" /><path d="M8 21h8M12 17v4" /></>}
    </svg>
  );
}

/** iOS-style status bar for the phone and tablet frames: time, the camera island (phone), signal, Wi-Fi, battery. */
function StatusBar({ device, bg, fg }: { device: Device; bg: string; fg: string }) {
  const phone = device === "phone";
  return (
    <div
      aria-hidden
      className={cn("relative hidden shrink-0 items-center justify-between text-[13px] font-semibold lg:flex", phone ? "h-[50px] px-7 pt-1" : "h-7 px-5 text-[11px]")}
      style={{ background: bg, color: fg }}
    >
      <span className="tabular-nums">9:41</span>
      {phone && <span className="absolute top-[11px] left-1/2 h-[28px] w-[96px] -translate-x-1/2 rounded-full bg-black" />}
      <span className="flex items-center gap-1.5">
        <svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor"><rect x="0" y="7" width="3" height="4" rx="1" /><rect x="4.5" y="5" width="3" height="6" rx="1" /><rect x="9" y="2.5" width="3" height="8.5" rx="1" /><rect x="13.5" y="0" width="3" height="11" rx="1" /></svg>
        <svg width="15" height="11" viewBox="0 0 15 11" fill="currentColor"><path d="M7.5 2.2c2 0 3.9.8 5.3 2.1l1.1-1.1A9 9 0 0 0 7.5.6 9 9 0 0 0 1.1 3.2l1.1 1.1A7.5 7.5 0 0 1 7.5 2.2Zm0 3.2c1.2 0 2.3.4 3.1 1.2l1.1-1.1a6 6 0 0 0-8.4 0l1.1 1.1c.8-.8 1.9-1.2 3.1-1.2Zm0 3.2c-.5 0-.9.2-1.2.5L7.5 10.3l1.2-1.2c-.3-.3-.7-.5-1.2-.5Z" /></svg>
        <svg width="26" height="12" viewBox="0 0 26 12" fill="none"><rect x="0.5" y="0.5" width="22" height="11" rx="3" stroke="currentColor" opacity="0.4" /><rect x="2" y="2" width="17" height="8" rx="1.6" fill="currentColor" /><path d="M24 4v4c.8-.3 1.3-1.1 1.3-2S24.8 4.3 24 4Z" fill="currentColor" opacity="0.4" /></svg>
      </span>
    </div>
  );
}

function TemplatePreview({ template, variants, onVariant, onClose, onStep }: {
  template: Template | null;
  variants: Template[];
  onVariant: (variant: Template) => void;
  onClose: () => void;
  onStep: (dir: 1 | -1) => void;
}) {
  const c = useContent(content);
  const { lang, t } = useLanguage();
  const plan = usePlanPrices();
  const router = useRouter();
  const ref = useRef<HTMLDialogElement>(null);
  const [creating, setCreating] = useState(false);
  const [failed, setFailed] = useState<false | "failed" | "cantChange" | "draftLimit">(false);
  // Screen to preview on (from `lg` up; phones always see the phone view).
  const [device, setDevice] = useState<Device>("phone");
  // Slow smooth scrolling in the preview, as on the real invitation.
  const { ref: previewScroll } = useSmoothScrollIn(`${template?.id}-${device}`);
  // Phone and tablet are laid out at their real size (so the invitation wraps as it does on the
  // device), then scaled down to fit the stage. Only from `lg` up; below that there is no frame.
  const stageRef = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState<number | null>(null);
  const framed = device !== "desktop" ? FRAME[device] : null;
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || !framed) return setFit(null);
    const lg = window.matchMedia("(min-width: 1024px)");
    const measure = () => {
      if (!lg.matches) return setFit(null);
      const r = stage.getBoundingClientRect();
      setFit(Math.min(1, (r.width - 32) / framed.w, (r.height - 32) / framed.h));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    lg.addEventListener("change", measure);
    return () => { ro.disconnect(); lg.removeEventListener("change", measure); };
  }, [framed, template]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (template && !dialog.open) dialog.showModal();
    if (!template && dialog.open) dialog.close();
  }, [template]);
  // Navigating to the editor hides (doesn't unmount) this page: close the preview so it
  // can't block the editor, and drop the "Creating…" state for when the host comes back.
  useCloseOnHide(ref, () => setCreating(false));

  // ?from=<draftId>: switching template for an existing draft (from the pay screen) keeps its details.
  const params = useSearchParams();
  const from = params.get("from");
  // With ?from=, preview the host's own details; otherwise the sample couple.
  const [own, setOwn] = useState<Draft | null>(null);
  useEffect(() => {
    if (!from) return;
    getDraft(from).then((d) => d && setOwn(d), () => {});
  }, [from]);
  const inv = own ?? sample;

  async function chooseTemplate() {
    if (!template) return;
    setCreating(true);
    setFailed(false);
    try {
      if (from) {
        // Switching an existing draft: never fall back to a new, empty draft.
        if (await changeTemplate(from, template.id)) {
          router.push(params.get("back") === "edit" ? `/app/${from}/edit` : `/app/${from}/pay`);
        } else {
          setCreating(false);
          setFailed("cantChange");
        }
        return;
      }
      const draft = await createDraft(template.id);
      router.push(`/app/${draft.id}/edit`);
    } catch (err) {
      const detail = err instanceof Error ? err.message : String(err);
      // Session expired or missing: signing in again fixes it, so go there instead of showing an error.
      if (detail === "not_signed_in") {
        router.push("/signin");
        return;
      }
      setCreating(false);
      if (detail === "draft_limit") {
        setFailed("draftLimit");
        return;
      }
      console.error("Couldn't create invitation:", err);
      setFailed("failed");
    }
  }

  const theme = template?.theme;
  const price = template ? plan.priceOf(template.tier, lang) : null;

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      // Clicking the dimmed area beside the panel closes it on desktop.
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onKeyDown={(e) => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        e.preventDefault();
        onStep(e.key === "ArrowLeft" ? -1 : 1);
      }}
      aria-label={template ? `${c.preview} · ${lang === "km" ? template.nameKm : template.nameEn}` : c.preview}
      className="m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-scrim"
    >
      {template && theme && price && (
        <motion.div
          // No key: stepping to another template swaps the content without replaying the slide-up.
          initial={{ y: "100%" }}
          animate={{ y: "0%" }}
          transition={{ type: "spring", stiffness: 320, damping: 34 }}
          className={cn(
            "light-surface mx-auto flex h-full max-w-[480px] flex-col transition-[max-width] duration-300 lg:my-3 lg:h-[calc(100dvh-1.5rem)] lg:overflow-hidden lg:rounded-2xl",
            device === "phone" && "lg:max-w-[600px]",
            device === "tablet" && "lg:max-w-[980px]",
            device === "desktop" && "lg:max-w-[1240px]",
          )}
          style={{ background: theme.bg, color: theme.fg }}
        >
          <div className="flex items-center justify-between p-3">
            <button
              type="button"
              onClick={onClose}
              aria-label={c.closePreview}
              className="flex size-11 cursor-pointer items-center justify-center rounded-full bg-white/20"
            >
              <CloseIcon />
            </button>
            <span className="flex min-w-0 items-center gap-2">
              <span className="rounded-full bg-white/20 px-3 py-1.5 text-[13px] font-semibold whitespace-nowrap lg:hidden">{c.preview} · {own ? c.yours : c.sample}</span>
              {/* Screen to preview on (wide screens only). */}
              <span role="group" aria-label={c.device} className="hidden rounded-full bg-white/15 p-1 lg:flex">
            {DEVICES.map((d) => (
              <button
                key={d}
                type="button"
                aria-pressed={device === d}
                title={c[d]}
                onClick={() => setDevice(d)}
                className={cn(
                  "flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full px-3 text-[13px] font-semibold transition-colors",
                  device === d ? "bg-white text-charcoal" : "hover:bg-white/15",
                )}
              >
                <DeviceIcon device={d} />
                {c[d]}
              </button>
            ))}
          </span>
            </span>
            {/* Previous / next template in the current filter (also ← / →). */}
            <span className="flex gap-1">
              <button type="button" onClick={() => onStep(-1)} aria-label={c.prevTemplate} title={c.prevTemplate} className="flex size-11 cursor-pointer items-center justify-center rounded-full bg-white/20">
                <BackIcon size={18} />
              </button>
              <button type="button" onClick={() => onStep(1)} aria-label={c.nextTemplate} title={c.nextTemplate} className="flex size-11 cursor-pointer items-center justify-center rounded-full bg-white/20">
                <ChevronRightIcon size={18} />
              </button>
            </span>
          </div>


          {/* The real invitation in this template (cover, card, schedule, map), scrolling; read-only.
              From `lg` up it sits in a device frame: a phone, a tablet, or a browser window. Wider
              screens show the invitation column on the template's colour, as guests see it. */}
          <div ref={stageRef} className="relative mx-3 flex min-h-0 grow items-center justify-center rounded-2xl lg:bg-black/30 lg:p-4">
            <div
              className={cn(
                "relative flex h-full min-h-0 w-full flex-col rounded-2xl ring-1 lg:ring-0",
                "lg:shadow-[0_0_0_1.5px_#3a3a3c,0_30px_70px_-20px_rgba(0,0,0,0.8)]",
                // A phone (iPhone-like proportions) and a portrait tablet: sized by height, dark body, thin bezel.
                device === "phone" && "lg:absolute lg:top-1/2 lg:left-1/2 lg:shrink-0 lg:rounded-[58px] lg:bg-[#0b0b0c] lg:p-[11px]",
                device === "tablet" && "lg:absolute lg:top-1/2 lg:left-1/2 lg:shrink-0 lg:rounded-[40px] lg:bg-[#0b0b0c] lg:p-[18px]",
                device === "desktop" && "overflow-hidden lg:rounded-xl",
              )}
              style={{
                ["--tw-ring-color" as string]: theme.accent,
                ...(framed && fit !== null
                  ? { width: framed.w, height: framed.h, transform: `translate(-50%, -50%) scale(${fit})` }
                  : null),
              }}
            >
              {/* Phone: side buttons. Tablet: front camera in the bezel. */}
              {device === "phone" && (
                <span aria-hidden className="hidden lg:block">
                  <span className="absolute top-[17%] -left-[3px] h-7 w-[3px] rounded-l-sm bg-[#2c2c2e]" />
                  <span className="absolute top-[24%] -left-[3px] h-12 w-[3px] rounded-l-sm bg-[#2c2c2e]" />
                  <span className="absolute top-[32%] -left-[3px] h-12 w-[3px] rounded-l-sm bg-[#2c2c2e]" />
                  <span className="absolute top-[27%] -right-[3px] h-16 w-[3px] rounded-r-sm bg-[#2c2c2e]" />
                </span>
              )}
              {device === "tablet" && <span aria-hidden className="absolute top-[7px] left-1/2 hidden size-1.5 -translate-x-1/2 rounded-full bg-[#2c2c2e] lg:block" />}
              {device === "desktop" && (
                <div aria-hidden className="hidden h-10 shrink-0 items-center gap-3 bg-[#E9E7E3] px-4 lg:flex">
                  <span className="flex gap-1.5">
                    <span className="size-3 rounded-full bg-[#C9C4BC]" />
                    <span className="size-3 rounded-full bg-[#C9C4BC]" />
                    <span className="size-3 rounded-full bg-[#C9C4BC]" />
                  </span>
                  <span className="mx-auto flex h-7 w-full max-w-md items-center justify-center rounded-full bg-white px-4 text-xs text-muted">
                    chongdai.com/i/{inv.slug}
                  </span>
                </div>
              )}
              <div
                className={cn(
                  "relative flex min-h-0 grow flex-col overflow-hidden rounded-2xl",
                  device === "phone" && "lg:rounded-[47px]",
                  device === "tablet" && "lg:rounded-[22px]",
                  device === "desktop" && "lg:rounded-none",
                )}
              >
              {device !== "desktop" && <StatusBar device={device} bg={theme.bg} fg={theme.fg} />}
              <div
                key={template.id}
                ref={previewScroll}
                className={cn(
                  "min-h-0 grow overflow-x-hidden overflow-y-auto overscroll-contain [container-type:size] [scrollbar-width:thin]",
                  "lg:[scrollbar-width:none]",
                )}
                style={{
                  scrollbarColor: `${theme.accent} transparent`,
                  background: device === "phone" ? "#FFFFFF" : theme.bg.toUpperCase() === "#FFFFFF" ? `${theme.accent}14` : theme.bg,
                }}
              >
                <div inert className={cn("mx-auto overflow-x-clip bg-white", device !== "phone" && "max-w-[480px] lg:my-10 lg:shadow-[0_0_0_1px_rgba(0,0,0,0.08),0_20px_60px_-20px_rgba(0,0,0,0.55)]")}>
                  <InvitationBody
                    invitation={{ ...inv, templateId: template.id }}
                    photos={own ? own.photos : samplePhotos}
                    template={template}
                    url={`/i/${inv.slug}`}
                  />
                </div>
              </div>
              {/* Home indicator */}
              {device !== "desktop" && (
                <span aria-hidden className="pointer-events-none absolute bottom-2 left-1/2 z-10 hidden h-[5px] w-[34%] -translate-x-1/2 rounded-full bg-white/80 mix-blend-difference lg:block" />
              )}
              </div>
            </div>
          </div>

          <div className={cn("flex flex-col gap-2 px-5 pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] lg:py-3", device !== "phone" && "lg:flex-row lg:flex-wrap lg:items-center lg:justify-between lg:gap-x-6")}>
            <div className={cn("flex justify-between gap-2 text-sm", device !== "phone" && "lg:flex-col lg:gap-0.5 lg:text-[15px]")}>
              <span className="font-semibold">
                {lang === "km" ? template.nameKm : template.nameEn} · {t.tier[template.tier]}
              </span>
              <span className="font-bold whitespace-nowrap">{price.both}</span>
            </div>
            {variants.length > 1 && (
              <div role="group" aria-label={c.eventType} className="flex gap-1">
                {variants.map((variant) => (
                  <button
                    key={variant.id}
                    type="button"
                    disabled={creating}
                    aria-pressed={variant.id === template.id}
                    onClick={() => onVariant(variant)}
                    className="min-h-11 flex-1 cursor-pointer rounded-card border border-transparent px-3 text-sm whitespace-nowrap aria-pressed:border-current aria-pressed:font-bold"
                  >
                    {eventType(variant.eventType)[lang]}
                  </button>
                ))}
              </div>
            )}
            <motion.button
              type="button"
              onClick={chooseTemplate}
              disabled={creating}
              whileTap={{ scale: 0.97 }}
              className={cn("flex min-h-[52px] w-full cursor-pointer items-center justify-center rounded-card px-5 text-[15px] font-semibold disabled:opacity-70", device !== "phone" && "lg:w-[320px]")}
              style={{ background: theme.accent, color: theme.ctaFg }}
            >
              {creating ? c.creating : c.use}
            </motion.button>
            {failed && (
              <p role="alert" className="text-center text-[13px] lg:basis-full">
                {failed === "cantChange" ? c.cantChange : failed === "draftLimit" ? c.draftLimit : c.failed}
                {failed === "cantChange" && from && (
                  <Link href={`/app/${from}/dashboard`} className="mt-1 block min-h-11 py-2.5 font-semibold underline">
                    {c.backToIt}
                  </Link>
                )}
              </p>
            )}
          </div>
        </motion.div>
      )}
    </dialog>
  );
}
