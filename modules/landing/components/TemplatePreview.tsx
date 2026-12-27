"use client";

import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { useContent, useLanguage } from "@/lib/i18n";
import { sampleInvitation, type Template } from "@/lib/mock-data";
import { PreviewDialog } from "@/modules/designs/shared/PreviewDialog";
import { landingContent } from "@/modules/landing/content";
import { usePlanPrices } from "@/modules/plans/PlanPricesProvider";
import { SampleBody } from "./SampleBody";

/** The sample couple's whole invitation in the chosen template, with its price and a way to start. */
export function TemplatePreview({ template, onClose }: { template: Template | null; onClose: () => void }) {
  const c = useContent(landingContent).templates;
  const { lang, t } = useLanguage();
  const plan = usePlanPrices();
  const name = template && (lang === "km" ? template.nameKm : template.nameEn);
  const price = template && plan.priceOf(template.tier, lang);

  return (
    <PreviewDialog
      open={template !== null}
      onClose={onClose}
      invitation={{ ...sampleInvitation, templateId: template?.id ?? sampleInvitation.templateId }}
      photos={[]}
      label={name ? `${c.preview} · ${name}` : c.preview}
      closeLabel={c.closePreview}
      body={template && <SampleBody template={template} />}
      footer={template && price && (
        <div className="flex flex-col gap-2 lg:gap-5">
          {/* Phones: one line under the invitation. */}
          <div className="flex justify-between gap-2 text-sm lg:hidden">
            <span className="font-semibold">{name} · {t.tier[template.tier]}</span>
            <span className="font-bold whitespace-nowrap">{price.both}</span>
          </div>
          {/* Desktop: a panel beside the phone. */}
          <div className="hidden flex-col gap-4 lg:flex">
            <div>
              <Badge tone={template.tier === "premium" ? "gold" : "neutral"}>{t.tier[template.tier]}</Badge>
              <h2 lang={lang} className={cn("mt-2 text-2xl font-bold text-charcoal", lang === "km" && "leading-[1.6]")}>{name}</h2>
            </div>
            <div className="border-y border-line py-4">
              <div className="text-3xl leading-tight font-bold text-maroon">{price.usd}</div>
              <div className="text-sm text-muted">{price.riel}</div>
              <p className="mt-2 text-sm leading-[1.7] text-ink-soft">{c.paidOnce}</p>
            </div>
            <p className="text-sm leading-[1.7] text-muted">{c.scrollHint}</p>
          </div>
          {/* Choosing is where sign-in belongs: /app/new?template= signs in, then creates the draft. */}
          <ButtonLink href={`/app/new?template=${template.id}`} fullWidth className="min-h-[52px]">{c.use}</ButtonLink>
        </div>
      )}
    />
  );
}
