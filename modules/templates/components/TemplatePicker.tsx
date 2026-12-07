"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { SPRING } from "@/components/motion/Motion";
import { TierBadge } from "@/components/ui/Badge";
import { BackIcon, ChevronRightIcon, CloseIcon } from "@/components/ui/Icons";
import { InvitationBody } from "@/modules/guest/components/InvitationBody";
import { useCloseOnHide } from "@/components/ui/use-close-on-hide";
import { TopBar } from "@/components/ui/TopBar";
import { Lotus, TemplateThumb } from "@/components/invitation/TemplateArt";
import { cn } from "@/lib/cn";
import { useContent, useLanguage } from "@/lib/i18n";
import Link from "next/link";
import { sampleInvitation as sample, templates, type EventType, type Template } from "@/lib/mock-data";
import { changeTemplate, createDraft, getDraft, type Session } from "@/lib/store";
import { AccountMenu } from "@/modules/dashboard/components/AccountMenu";
import { usePlanPrices } from "@/modules/plans/PlanPricesProvider";

type Draft = NonNullable<Awaited<ReturnType<typeof getDraft>>>;

const content = {
  en: { title: "Pick a template", subtitle: "Tap a design to preview it with sample details. You can change it before you publish.", count: (n: number) => `${n} templates`, all: "All", eventType: "Event type", prevTemplate: "Previous template", nextTemplate: "Next template", preview: "Preview", sample: "Sample details", yours: "Your details", use: "Use this template", closePreview: "Close preview", creating: "Creating…", failed: "Couldn't create the invitation. Check your connection and try again.", slow: "This is taking longer than usual. Check your connection and try again.", cantChange: "This invitation can't change template any more. Your details are unchanged.", backToIt: "Back to the invitation", draftLimit: "You can keep up to 5 drafts. Delete or publish one to start a new invitation." },
  km: { title: "ជ្រើសរើសគំរូ", subtitle: "ចុចលើគំរូ ដើម្បីមើលជាមុនជាមួយព័ត៌មានគំរូ។ អ្នកអាចប្ដូរបានមុនពេលបោះពុម្ព។", count: (n: number) => `គំរូ ${n}`, all: "ទាំងអស់", eventType: "ប្រភេទកម្មវិធី", prevTemplate: "គំរូមុន", nextTemplate: "គំរូបន្ទាប់", preview: "មើលជាមុន", sample: "ព័ត៌មានគំរូ", yours: "ព័ត៌មានរបស់អ្នក", use: "ប្រើគំរូនេះ", closePreview: "បិទការមើលជាមុន", creating: "កំពុងបង្កើត…", failed: "មិនអាចបង្កើតលិខិតអញ្ជើញបានទេ។ សូមពិនិត្យអ៊ីនធឺណិត ហើយព្យាយាមម្ដងទៀត។", slow: "ចំណាយពេលយូរជាងធម្មតា។ សូមពិនិត្យអ៊ីនធឺណិត ហើយព្យាយាមម្ដងទៀត។", cantChange: "លិខិតអញ្ជើញនេះមិនអាចប្ដូរគំរូបានទៀតទេ។ ព័ត៌មានរបស់អ្នកនៅដដែល។", backToIt: "ត្រឡប់ទៅលិខិតអញ្ជើញវិញ", draftLimit: "អ្នកអាចរក្សាទុកសេចក្ដីព្រាងបានត្រឹម ៥ ប៉ុណ្ណោះ។ សូមលុប ឬបោះពុម្ពមួយ ដើម្បីបង្កើតលិខិតអញ្ជើញថ្មី។" },
};

const BACK = "/app";

export function TemplatePicker({ session }: { session: Session }) {
  const c = useContent(content);
  const { lang, t } = useLanguage();
  const plan = usePlanPrices();
  const [filter, setFilter] = useState<"all" | EventType>("all");

  // ?template=<id> (from the landing page): create the draft straight away and open the
  // editor, skipping the picker. Not when switching template for an existing draft (?from=).
  const router = useRouter();
  const params = useSearchParams();
  // ?preview=<id> (a template card on the landing page): open that template's preview first.
  const [selected, setSelected] = useState<Template | null>(() => templates.find((tpl) => tpl.id === params.get("preview")) ?? null);
  const autoTemplate = params.get("from") ? undefined : templates.find((tpl) => tpl.id === params.get("template"));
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

  if (autoTemplate && !autoFailed) {
    return (
      <main className="flex min-h-dvh flex-col items-center justify-center gap-3 px-6 text-center">
        <span className="motion-safe:animate-pulse">
          <Lotus size={44} color="var(--color-gold)" strokeWidth={1.2} />
        </span>
        <p role="status" className="font-semibold">{c.creating}</p>
        <p className="text-sm text-muted">{lang === "km" ? autoTemplate.nameKm : autoTemplate.nameEn}</p>
      </main>
    );
  }
  const shown = templates.filter((tpl) => filter === "all" || tpl.eventType === filter);
  const filters = [
    ["all", c.all],
    ["wedding", t.eventType.wedding],
    ["engagement", t.eventType.engagement],
  ] as const;

  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-10 border-b border-line bg-white px-3 py-2 lg:px-6">
        <div className="mx-auto max-w-[1200px]">
          <TopBar backHref={BACK} title={<span className="lg:hidden">{c.title}</span>} flags end={<AccountMenu session={session} />} />
        </div>
      </header>

      <main className="mx-auto max-w-[1200px] px-4 pt-4 pb-10 lg:px-6 lg:pt-8">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <div className="max-lg:hidden">
            <h2 className="text-[30px] leading-[1.6] font-bold">{c.title}</h2>
            <p className="max-w-[560px] text-[15px] leading-[1.7] text-muted">{c.subtitle}</p>
          </div>
          <p className="w-full text-[13px] leading-[1.7] text-muted lg:hidden">{c.subtitle}</p>
          <div role="group" aria-label={c.eventType} className="-mx-1 flex gap-2 overflow-x-auto px-1 py-0.5">
            {filters.map(([value, label]) => (
              <button
                key={value}
                type="button"
                aria-pressed={filter === value}
                onClick={() => setFilter(value)}
                className={cn(
                  "relative min-h-11 cursor-pointer rounded-full border-[1.5px] px-4 text-sm leading-[1.6] font-semibold whitespace-nowrap transition-colors",
                  filter === value ? "border-charcoal text-white" : "border-line-strong bg-white text-charcoal hover:bg-sand-light",
                )}
              >
                {filter === value && (
                  <motion.span layoutId="picker-filter" transition={SPRING} aria-hidden className="absolute -inset-[1.5px] rounded-full bg-charcoal" />
                )}
                <span className="relative">{label}</span>
              </button>
            ))}
          </div>
        </div>
        <p className="mt-4 text-[13px] text-muted lg:mt-6">{c.count(shown.length)}</p>

      {autoFailed && (
        <p role="alert" className="mt-3 rounded-card bg-rose-soft px-3.5 py-2.5 text-sm text-maroon">{autoFailed === "slow" ? c.slow : autoFailed === "draftLimit" ? c.draftLimit : c.failed}</p>
      )}

      {/* Plain list: filtering swaps the cards at once (the chip's sliding pill marks the choice). */}
      <ul className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
        {shown.map((tpl) => {
          const name = lang === "km" ? tpl.nameKm : tpl.nameEn;
          return (
            <li key={tpl.id}>
              <motion.button
                type="button"
                onClick={() => setSelected(tpl)}
                aria-label={`${name} · ${t.tier[tpl.tier]} · ${plan.priceOf(tpl.tier, lang).both}`}
                whileTap={{ scale: 0.97 }}
                className="group flex w-full cursor-pointer flex-col gap-2 rounded-card bg-white p-2 text-left shadow-card transition-[box-shadow,translate] duration-300 hover:-translate-y-0.5 hover:shadow-lift focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <div className="overflow-hidden rounded-[8px]">
                  <TemplateThumb template={tpl} size="md" className="h-[200px] transition-transform duration-500 group-hover:scale-[1.03] lg:h-[280px]" />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-x-1 px-0.5">
                  <span className="min-w-0 truncate text-sm font-semibold">{name}</span>
                  <span className="text-[13px] font-bold text-maroon">{plan.priceOf(tpl.tier, lang).usd}</span>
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
        onClose={() => setSelected(null)}
        onStep={(dir) => {
          if (!selected || shown.length < 2) return;
          const i = shown.findIndex((tpl) => tpl.id === selected.id);
          setSelected(shown[(i + dir + shown.length) % shown.length]);
        }}
      />
      </main>
    </div>
  );
}

/** Full-screen preview: the real invitation in this template, with previous / next and the choose button. */
function TemplatePreview({ template, onClose, onStep }: { template: Template | null; onClose: () => void; onStep: (dir: 1 | -1) => void }) {
  const c = useContent(content);
  const { lang, t } = useLanguage();
  const plan = usePlanPrices();
  const router = useRouter();
  const ref = useRef<HTMLDialogElement>(null);
  const [creating, setCreating] = useState(false);
  const [failed, setFailed] = useState<false | "failed" | "cantChange" | "draftLimit">(false);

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
          className="mx-auto flex h-full max-w-[480px] flex-col lg:my-6 lg:h-[calc(100dvh-3rem)] lg:overflow-hidden lg:rounded-2xl"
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
            <span className="rounded-full bg-white/20 px-3 py-1.5 text-[13px] font-semibold">{c.preview} · {own ? c.yours : c.sample}</span>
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

          {/* The real invitation in this template (cover, card, schedule, map), scrolling; read-only. */}
          <div
            key={template.id}
            className="relative mx-3 grow overflow-y-auto overscroll-contain rounded-2xl bg-white ring-1"
            style={{ ["--tw-ring-color" as string]: theme.accent }}
          >
            <div inert>
              <InvitationBody
                invitation={{ ...inv, templateId: template.id }}
                photos={own?.photos ?? []}
                template={template}
                url={`/i/${inv.slug}`}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 px-5 pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
            <div className="flex justify-between gap-2 text-sm">
              <span className="font-semibold">
                {lang === "km" ? template.nameKm : template.nameEn} · {t.tier[template.tier]}
              </span>
              <span className="font-bold whitespace-nowrap">{price.both}</span>
            </div>
            <motion.button
              type="button"
              onClick={chooseTemplate}
              disabled={creating}
              whileTap={{ scale: 0.97 }}
              className="flex min-h-[52px] w-full cursor-pointer items-center justify-center rounded-card px-5 text-[15px] font-semibold disabled:opacity-70"
              style={{ background: theme.accent, color: theme.ctaFg }}
            >
              {creating ? c.creating : c.use}
            </motion.button>
            {failed && (
              <p role="alert" className="text-center text-[13px]">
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
