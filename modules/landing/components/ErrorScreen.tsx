"use client";

/* eslint-disable @next/next/no-img-element -- static logo and flower cut-outs */

import { useEffect, useTransition } from "react";
import { MailIcon, RetryIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";
import { COMPANY } from "@/lib/company";
import { SealedEnvelope } from "./SealedEnvelope";

/** Champei and loose petals drifting down behind the page, as on the 404 (`notice-falling`). Fixed values, so server and browser agree. */
const FALLING_ART = ["/guest/champei.webp", "/guest/champei-petal-1.webp", "/guest/champei-petal-2.webp", "/guest/champei-petal-3.webp"];
const FALLING = Array.from({ length: 9 }, (_, i) => ({
  src: FALLING_ART[i % 4],
  left: `${(i * 41 + 7) % 96}%`,
  width: i % 4 === 0 ? 30 + (i % 3) * 6 : 14 + (i % 3) * 4,
  duration: `${17 + (i % 5) * 2.5}s`,
  delay: `${-((i * 7) % 12) * 2.1}s`,
  drift: `${(i % 2 ? 1 : -1) * (40 + (i % 4) * 22)}px`,
  turn: `${(i % 2 ? 1 : -1) * (160 + i * 18)}deg`,
}));

/** The id of a server error, which matches the server logs (production hides the message itself). */
function errorCode(error: unknown) {
  return error instanceof Error && "digest" in error && typeof error.digest === "string" ? error.digest : null;
}

/** A deploy replaced the page's code files: only a full reload fetches the new ones. */
function isStaleCode(error: unknown) {
  return error instanceof Error && (error.name === "ChunkLoadError" || /loading (css )?chunk|dynamically imported module/i.test(error.message));
}

/** A button label in both languages: Khmer, then English under it, smaller. */
function Label({ km, en }: { km: string; en: string }) {
  return (
    <span className="flex flex-col items-start text-left">
      <span lang="km" className="text-[15px] leading-[1.6] font-semibold">{km}</span>
      <span lang="en" className="text-[12.5px] leading-[1.35] font-medium opacity-80">{en}</span>
    </span>
  );
}

const button =
  "flex min-h-14 cursor-pointer items-center justify-center gap-3 rounded-card px-6 py-2 no-underline transition-[color,background-color,scale] duration-[160ms] ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.97] " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

/**
 * Shown when a host or public page fails to render (app/error.tsx, app/global-error.tsx).
 * Laid out like the 404: the message beside the landing envelope, here still sealed,
 * with champei falling behind. Always both languages, Khmer first, and no context or
 * motion library: global-error replaces the root layout, so none of the app's
 * providers are there, and the language setting may be what broke.
 */
export function ErrorScreen({ error, retry }: { error: unknown; retry: () => void }) {
  // `retry` refreshes the route in a transition; running it in ours keeps `trying` on until that settles.
  const [trying, startTrying] = useTransition();
  const code = errorCode(error);

  useEffect(() => {
    console.error(error);
  }, [error]);

  const onRetry = () => {
    if (trying) return;
    if (isStaleCode(error)) window.location.reload();
    else startTrying(() => retry());
  };

  const mail = `mailto:${COMPANY.email}?subject=${encodeURIComponent(code ? `Chongdai error ${code}` : "Chongdai error")}`;

  return (
    <div className="relative isolate flex min-h-dvh grow flex-col overflow-hidden bg-page text-charcoal">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 opacity-70">
        {FALLING.map((p, i) => (
          <img
            key={i} src={p.src} alt="" draggable={false} className="notice-falling absolute top-0 max-w-none"
            style={{ left: p.left, width: p.width, animationDuration: p.duration, animationDelay: p.delay, "--drift": p.drift, "--turn": p.turn } as React.CSSProperties}
          />
        ))}
      </div>

      {/* The site header's bar and logo, without its controls (they need the app's providers). */}
      <header className="border-b border-line bg-page">
        <div className="mx-auto flex max-w-300 items-center px-4 py-3 lg:px-6">
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- a full page load, so a broken page state can't follow */}
          <a
            href="/"
            aria-label="ចងដៃ Chongdai"
            className="flex min-h-11 items-center rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            <img src="/brand/logo-horizontal-green-on-light.svg" alt="" width={384} height={136} className="h-11 w-auto night:hidden lg:h-12" />
            <img src="/brand/logo-horizontal-green-on-dark.svg" alt="" width={384} height={136} className="hidden h-11 w-auto night:block lg:h-12" />
          </a>
        </div>
      </header>

      <main className="flex grow items-center">
        <section className="mx-auto flex w-full max-w-300 flex-col items-center gap-8 px-5 pt-8 pb-12 lg:flex-row lg:justify-between lg:gap-12 lg:px-6 lg:py-16">
          <div className="flex shrink-0 justify-center lg:order-2 lg:pr-8">
            <SealedEnvelope trying={trying} />
          </div>

          <div className="flex max-w-115 flex-col items-center text-center lg:max-w-125 lg:flex-[1_1_480px] lg:items-start lg:text-left">
            <h1 className="text-balance">
              <span lang="km" className="block font-moul text-[24px] leading-[1.75] font-normal text-maroon lg:text-[34px] lg:leading-[1.65]">
                មិនអាចបើកទំព័រនេះបានទេ
              </span>
              <span lang="en" className="mt-1 block font-serif text-[21px] leading-[1.3] text-ink-soft italic lg:mt-2 lg:text-[27px]">
                This page didn&apos;t load
              </span>
            </h1>
            <div aria-hidden className="my-4 h-0.75 w-12 rounded-full bg-linear-to-r from-gold to-gold-light lg:my-5" />
            <p className="text-pretty">
              <span lang="km" className="block text-[15px] leading-[1.8] text-ink-soft lg:text-[17px]">
                សូមពិនិត្យអ៊ីនធឺណិត ហើយព្យាយាមម្ដងទៀត។ ព័ត៌មានដែលអ្នកបានរក្សាទុករួចហើយ មិនបាត់ទេ។
              </span>
              <span lang="en" className="mt-1.5 block text-sm leading-[1.6] text-muted lg:text-[15px]">
                Check your connection and try again. Anything you already saved is safe.
              </span>
            </p>

            <div className="mt-6 flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row lg:mt-8 lg:gap-3">
              <button type="button" onClick={onRetry} aria-busy={trying} className={cn(button, "bg-maroon text-white hover:bg-maroon-dark", trying && "cursor-progress")}>
                <RetryIcon size={20} className={cn("shrink-0 text-gold-light", trying && "motion-safe:animate-spin")} />
                {trying ? <Label km="កំពុងព្យាយាម…" en="Trying…" /> : <Label km="ព្យាយាមម្ដងទៀត" en="Try again" />}
              </button>
              {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- a full page load, so a broken page state can't follow */}
              <a href="/" className={cn(button, "border-[1.5px] border-maroon bg-white text-maroon hover:bg-sand-light")}>
                <Label km="ទៅទំព័រដើម" en="Go to the home page" />
              </a>
            </div>
            <span role="status" className="sr-only">{trying ? "កំពុងព្យាយាម… Trying…" : ""}</span>

            <div className="mt-6 text-[13px] leading-[1.7] text-muted lg:mt-8 lg:text-sm">
              <p>
                <span lang="km">បើនៅតែមានបញ្ហា សូមសរសេរមកយើង</span>
                <span className="lang-sep"> · </span>
                <span lang="en">Still not working? Write to us</span>
              </p>
              <a
                href={mail}
                className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-maroon underline decoration-gold/60 underline-offset-4 hover:text-maroon-dark"
              >
                <MailIcon size={16} className="shrink-0 text-gold-ink" />
                {COMPANY.email}
              </a>
              {code && (
                <p className="text-xs">
                  <span lang="km">លេខកូដកំហុស</span>
                  <span className="lang-sep"> · </span>
                  <span lang="en">Error code</span>{" "}
                  <code className="font-mono text-charcoal">{code}</code>
                </p>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
