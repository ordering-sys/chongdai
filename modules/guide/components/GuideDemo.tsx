"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useSyncExternalStore } from "react";
import { MockQr } from "@/components/invitation/MockQr";
import { PhoneFrame } from "@/components/invitation/PhoneFrame";
import { Button } from "@/components/ui/Button";
import { DisplayControls } from "@/components/ui/DisplayControls";
import { CheckIcon, GoogleIcon, PlusIcon } from "@/components/ui/Icons";
import { inputClass } from "@/components/ui/field";
import { cn } from "@/lib/cn";
import { useContent, useLanguage } from "@/lib/i18n";
import { formatNumber } from "@/lib/khmer";
import { sampleInvitation, samplePhotos, type Template } from "@/lib/mock-data";
import type { Draft } from "@/lib/store";
import { signInContent } from "@/modules/auth/content";
import { OpeningThumb } from "@/modules/designs/shared/OpeningThumb";
import { CoupleSection, DateSection, GiftSection, MusicSection, PhotosSection, ScheduleSection, VenueSection } from "@/modules/editor/components/Sections";
import { editorContent } from "@/modules/editor/content";
import { SampleBody } from "@/modules/landing/components/SampleBody";
import { homeDesigns, type HomeTemplate } from "@/modules/landing/lib/home-designs";
import { usePlanPrices } from "@/modules/plans/PlanPricesProvider";
import { ShareBar } from "@/modules/share/components/ShareBar";
import { guideContent } from "../content";
import { getGuide, subscribeGuide } from "../lib/state";
import { EDITOR_SCREENS, stepsOf, type DemoScreen } from "../lib/tours";

const SECTIONS = [CoupleSection, DateSection, VenueSection, ScheduleSection, PhotosSection, MusicSection, GiftSection];
/** The invitation is laid out 390 px wide, as on a phone, and shrunk to the frame's 280 px screen. */
const ZOOM = 280 / 390;
const EMAIL = "dara@example.com";
const panel = "rounded-[28px] bg-white p-5 shadow-card sm:p-7";
const nothing = () => {};

/**
 * `/guide`: the screens a host goes through after the home page, one per step of the running tour,
 * with the sample couple's details. All of it is inert: only the tour's own card can be pressed.
 */
export function GuideDemo({ homeTemplates }: { homeTemplates: HomeTemplate[] | null }) {
  const router = useRouter();
  const { lang } = useLanguage();
  const c = useContent(guideContent).demo;
  const guide = useSyncExternalStore(subscribeGuide, getGuide, () => null);
  const screen = guide ? stepsOf(guide.tour)[guide.step].screen : undefined;
  const designs = useMemo(() => homeDesigns(homeTemplates).designs, [homeTemplates]);
  // Premium, so the photo, music and gift steps show everything there is.
  const template = designs.find((d) => d.tier === "premium") ?? designs[0];

  // Opened without a tour, or the tour was closed: there is nothing to do here.
  useEffect(() => {
    if (!getGuide()) router.replace(lang === "en" ? "/en" : "/");
  }, [guide, lang, router]);

  return (
    <div className="glass-shell glass-vivid flex min-h-dvh flex-col">
      <header className="glass-bar sticky top-0 z-20 border-b border-line px-4 py-2 lg:top-3 lg:mx-auto lg:mt-3 lg:w-[calc(100%-3rem)] lg:max-w-[1232px] lg:rounded-3xl lg:border-0 lg:px-5">
        <div className="flex min-h-11 items-center justify-between gap-3">
          <p className="min-w-0 rounded-full bg-gold-soft px-3 py-1 text-[13px] leading-[1.6] font-semibold text-gold-deep">{c.note}</p>
          <div className="shrink-0 max-sm:hidden"><DisplayControls /></div>
        </div>
      </header>
      {/* `isolate`: the map has layers of its own, which would lie over the tour's card. Room at the bottom, so the tour's card never has to cover the end of a screen. */}
      <main inert className="isolate mx-auto flex w-full max-w-[1280px] grow flex-col px-4 pt-6 pb-[300px] lg:px-6 lg:pt-9">
        {screen && template && (
          <div key={screen} className="motion-safe:animate-rise-in">
            <Screen screen={screen} designs={designs} template={template} />
          </div>
        )}
      </main>
    </div>
  );
}

function Screen({ screen, designs, template }: { screen: DemoScreen; designs: Template[]; template: Template }) {
  const editorStep = EDITOR_SCREENS.indexOf(screen);
  if (editorStep !== -1) return <EditorScreen step={editorStep} screen={screen} template={template} />;
  switch (screen) {
    case "signin":
    case "code":
      return <SignInScreen code={screen === "code"} />;
    case "list":
      return <ListScreen template={template} />;
    case "designs":
      return <DesignsScreen designs={designs} chosen={template} />;
    case "preview":
      return <div data-guide="demo-preview" className="mx-auto w-[300px]"><Phone template={template} /></div>;
    case "plan":
      return <PlanScreen template={template} />;
    case "pay":
      return <QrScreen template={template} />;
    default:
      return <ShareScreen />;
  }
}

function SignInScreen({ code }: { code: boolean }) {
  const c = useContent(signInContent);
  const field = cn(inputClass, "glass-field min-h-[52px] px-3.5");
  return (
    <div data-guide={code ? "demo-code" : "demo-signin"} className={cn(panel, "mx-auto flex max-w-[440px] flex-col gap-3.5")}>
      <div className="flex flex-col items-center text-center">
        <Image src="/brand/app-icon.svg" alt="" width={56} height={56} unoptimized className="size-14 rounded-2xl" />
        <h1 className="mt-3 text-xl leading-[1.6] font-bold text-balance">{c.title}</h1>
        <p className="text-sm leading-[1.7] text-muted">{code ? <>{c.subOtp} <span lang="en" className="font-semibold text-charcoal">{EMAIL}</span></> : c.subEmail}</p>
      </div>
      {code ? (
        <>
          <input readOnly aria-label={c.code} value="482913" className={cn(field, "text-center indent-[0.4em] text-2xl font-bold tracking-[0.4em]")} />
          <Button fullWidth className="min-h-[52px]">{c.cont}</Button>
        </>
      ) : (
        <>
          <input readOnly aria-label={c.email} value={EMAIL} className={cn(field, "text-[17px]")} />
          <Button fullWidth className="min-h-[52px]">{c.send}</Button>
          <p className="text-center text-[13px] text-muted">{c.or}</p>
          <Button variant="secondary" fullWidth className="min-h-[52px] gap-2.5 border-line-strong text-charcoal"><GoogleIcon />{c.google}</Button>
        </>
      )}
    </div>
  );
}

function ListScreen({ template }: { template: Template }) {
  const c = useContent(guideContent).demo;
  const { lang } = useLanguage();
  const couple = lang === "km" ? `${sampleInvitation.groomKm} & ${sampleInvitation.brideKm}` : `${sampleInvitation.groomEn} & ${sampleInvitation.brideEn}`;
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-[24px] leading-[1.6] font-bold lg:text-[30px]">{c.myInvitations}</h1>
        <Button data-guide="demo-list"><PlusIcon size={18} />{c.newInvitation}</Button>
      </div>
      <div className="mt-6 flex max-w-[420px] items-center gap-4 rounded-3xl bg-white p-4 shadow-card">
        <OpeningThumb template={template} size="md" sizes="80px" className="aspect-[13/24] w-16 shrink-0" />
        <p className="min-w-0 text-[17px] leading-[1.7] font-bold">{couple}</p>
      </div>
    </>
  );
}

function DesignsScreen({ designs, chosen }: { designs: Template[]; chosen: Template }) {
  const c = useContent(guideContent).demo;
  const { lang, t } = useLanguage();
  const plan = usePlanPrices();
  const tab = "flex min-h-11 items-center rounded-xl px-3.5 text-[13px] font-semibold whitespace-nowrap";
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-[24px] leading-[1.6] font-bold lg:text-[30px]">{c.choose}</h1>
        <div data-guide="demo-plans" className="flex max-w-full gap-1 rounded-2xl bg-maroon/10 p-1">
          <span className={cn(tab, "bg-maroon text-white")}>{c.all}</span>
          {(["basic", "premium"] as const).map((tier) => <span key={tier} className={cn(tab, "text-charcoal")}>{t.tier[tier]} {plan.priceOf(tier, lang).usd}</span>)}
        </div>
      </div>
      <ul data-guide="demo-designs" className="mt-6 grid grid-cols-3 gap-x-3 gap-y-5 sm:grid-cols-4 lg:grid-cols-6 lg:gap-x-5">
        {designs.slice(0, 6).map((tpl) => (
          <li key={tpl.id} className="min-w-0">
            <OpeningThumb template={tpl} size="md" sizes="(min-width: 1024px) 184px, 30vw" className={cn("aspect-[13/24] shadow-card", tpl.id === chosen.id && "ring-3 ring-gold ring-offset-2")} />
            <p className="mt-2 truncate text-[13px] leading-[1.7] font-semibold">{lang === "km" ? tpl.nameKm : tpl.nameEn}</p>
            <p className="text-xs text-muted">{plan.priceOf(tpl.tier, lang).usd}</p>
          </li>
        ))}
      </ul>
    </>
  );
}

function EditorScreen({ step, screen, template }: { step: number; screen: DemoScreen; template: Template }) {
  const c = useContent(editorContent);
  const { lang } = useLanguage();
  const Section = SECTIONS[step];
  const draft: Draft = {
    ...sampleInvitation, templateId: template.id, status: "draft", photos: samplePhotos.slice(0, 5),
    customMusicName: null, paidTier: null, purgedAt: null,
  };
  return (
    <>
      <ol aria-label={c.sectionsLabel} className="glass-bar mb-6 flex items-center gap-1.5 rounded-full p-1.5">
        {c.sections.map((label, i) => (
          <li key={label} aria-current={i === step ? "step" : undefined} className={cn("flex min-h-10 min-w-0 items-center gap-2 rounded-full px-2 max-lg:grow max-lg:justify-center lg:flex-1", i === step && "glass-tile")}>
            <span className={cn("flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-bold", i === step ? "bg-maroon text-white" : i < step ? "bg-jade text-white" : "border-[1.5px] border-line-strong text-muted")}>
              {i < step ? <CheckIcon size={12} /> : formatNumber(i + 1, lang)}
            </span>
            <span className={cn("truncate text-[13px] leading-[1.6] max-lg:sr-only", i === step ? "font-bold text-maroon" : "text-charcoal")}>{label}</span>
          </li>
        ))}
      </ol>
      <div className="flex gap-10">
        <div className="min-w-0 grow">
          <h1 className="text-xl leading-[1.6] font-bold lg:text-[28px]">{c.sections[step]}</h1>
          <p className="mt-0.5 mb-4 text-[13px] leading-[1.7] text-muted lg:text-[15px]">{c.hints[step]}</p>
          <div data-guide={`demo-${screen}`}>
            <Section draft={draft} update={nothing} tier={template.tier} />
          </div>
        </div>
        <div className="hidden w-[300px] shrink-0 xl:block"><Phone template={template} /></div>
      </div>
    </>
  );
}

function Phone({ template }: { template: Template }) {
  return (
    <PhoneFrame className="h-[min(620px,calc(100dvh-9rem))]">
      <div aria-hidden className="light-surface h-full overflow-hidden bg-white [container-type:size]">
        <div style={{ zoom: ZOOM, width: 390, "--sn-zoom": ZOOM } as React.CSSProperties}>
          <SampleBody template={template} />
        </div>
      </div>
    </PhoneFrame>
  );
}

function PlanScreen({ template }: { template: Template }) {
  const c = useContent(guideContent).demo;
  const { lang, t } = useLanguage();
  const plan = usePlanPrices();
  const price = plan.priceOf(template.tier, lang);
  return (
    <div data-guide="demo-plan" className={cn(panel, "mx-auto max-w-[460px]")}>
      <h1 className="mb-3 text-lg leading-[1.6] font-bold">{c.plan}</h1>
      <div className="flex gap-2.5">
        {(["basic", "premium"] as const).map((tier) => {
          const on = tier === template.tier;
          return (
            <div key={tier} className={cn("min-w-0 flex-1 rounded-2xl border-2 p-3", on ? "glass-tile border-maroon" : "border-dashed border-line-strong text-ink-soft")}>
              <div className="flex items-center justify-between font-bold">{t.tier[tier]}{on && <CheckIcon size={18} className="text-maroon" />}</div>
              <div className="text-xl font-bold">{plan.priceOf(tier, lang).usd}</div>
              <div className="text-xs text-muted">{plan.priceOf(tier, lang).riel}</div>
            </div>
          );
        })}
      </div>
      <dl className="mt-5 flex flex-col gap-2.5 text-sm leading-[1.7]">
        <div className="flex justify-between gap-3"><dt className="text-muted">{c.design}</dt><dd className="font-semibold">{lang === "km" ? template.nameKm : template.nameEn}</dd></div>
        <div className="flex justify-between gap-3 border-t border-line pt-3 text-base font-bold"><dt>{c.total}</dt><dd className="text-maroon">{price.usd} · {price.riel}</dd></div>
      </dl>
      <Button fullWidth className="mt-5 min-h-[52px]">
        {c.pay} <span className="rounded bg-khqr px-1.5 py-0.5 text-[11px] font-extrabold text-white">KHQR</span> {price.usd}
      </Button>
    </div>
  );
}

/** The code is a drawing, not a payment code: scanning it does nothing. */
function QrScreen({ template }: { template: Template }) {
  const c = useContent(guideContent).demo;
  const { lang } = useLanguage();
  const price = usePlanPrices().priceOf(template.tier, lang);
  return (
    <div data-guide="demo-pay" className={cn(panel, "mx-auto flex w-full max-w-[340px] flex-col items-center gap-3")}>
      <h1 className="text-center text-lg leading-[1.6] font-bold">{c.scan}</h1>
      <div className="light-surface w-[210px] overflow-hidden rounded-[14px] border border-line bg-white">
        <div className="bg-khqr p-2 text-center font-extrabold tracking-[0.08em] text-white">KHQR</div>
        <p className="px-3.5 pt-2.5 text-lg font-bold text-charcoal">{price.usd}</p>
        <MockQr logo className="p-3.5" />
      </div>
    </div>
  );
}

function ShareScreen() {
  const c = useContent(guideContent).demo;
  return (
    <div className="mx-auto max-w-[440px]">
      <div className="mb-5 flex flex-col items-center gap-2 text-center">
        <span className="flex size-12 items-center justify-center rounded-full bg-jade text-white"><CheckIcon size={24} /></span>
        <h1 className="text-lg leading-[1.6] font-bold">{c.live}</h1>
      </div>
      <div data-guide="demo-share"><ShareBar slug={sampleInvitation.slug} title="" /></div>
    </div>
  );
}
