"use client";

import { useEffect } from "react";
import { Lotus } from "@/components/invitation/TemplateArt";

/** Guest link failed to render (app/i/error.tsx). Same frame as InvitationNotFound; both languages. */
export function InvitationError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="relative flex min-h-dvh items-center justify-center bg-maroon p-6 text-center text-ivory">
      <div aria-hidden className="pointer-events-none absolute inset-4 rounded-[20px] border border-gold" />
      <div className="relative flex max-w-[360px] flex-col items-center gap-3">
        <Lotus size={44} color="var(--color-gold)" />
        <h1>
          <span lang="km" className="block font-moul text-xl leading-[1.9] font-normal text-gold-light">មិនអាចបើកលិខិតអញ្ជើញនេះបានទេ</span>
          <span lang="en" className="mt-1 block font-serif text-lg italic">This invitation didn&apos;t load.</span>
        </h1>
        <p className="text-sm opacity-90">
          <span lang="km" className="block">សូមពិនិត្យអ៊ីនធឺណិត ហើយព្យាយាមម្ដងទៀត។</span>
          <span lang="en" className="mt-1 block">Please check your connection and try again.</span>
        </p>
        <button
          type="button"
          onClick={retry}
          className="mt-2 flex min-h-12 cursor-pointer items-center rounded-card bg-gold px-5 font-semibold text-charcoal hover:bg-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light"
        >
          <span lang="km">ព្យាយាមម្ដងទៀត</span>&nbsp;·&nbsp;<span lang="en">Try again</span>
        </button>
      </div>
    </main>
  );
}
