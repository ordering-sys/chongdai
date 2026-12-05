"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";

/**
 * Shown when a host or public page fails to render (app/error.tsx, app/global-error.tsx).
 * Always both languages: it must work even if the language setting is what broke.
 */
export function ErrorScreen({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-dvh grow items-center justify-center bg-white px-6 py-16 text-charcoal">
      <div className="flex max-w-[420px] flex-col items-center gap-3 text-center">
        <Image src="/brand/app-icon-maroon.svg" alt="" width={64} height={64} unoptimized className="size-16 rounded-[18px]" />
        <h1 className="text-maroon">
          <span lang="km" className="block font-moul text-xl leading-[1.9] font-normal">មិនអាចបើកទំព័រនេះបានទេ</span>
          <span lang="en" className="mt-1 block font-serif text-2xl font-bold">This page didn&apos;t load</span>
        </h1>
        <p className="text-sm text-muted">
          <span lang="km" className="block">សូមពិនិត្យអ៊ីនធឺណិត ហើយព្យាយាមម្ដងទៀត។ ព័ត៌មានដែលអ្នកបានរក្សាទុករួចហើយ មិនបាត់ទេ។</span>
          <span lang="en" className="mt-1 block">Check your connection and try again. Anything you already saved is safe.</span>
        </p>
        <div className="mt-2 flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
          <button
            type="button"
            onClick={retry}
            className="flex min-h-12 cursor-pointer items-center justify-center rounded-card bg-maroon px-5 font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <span lang="km">ព្យាយាមម្ដងទៀត</span>&nbsp;·&nbsp;<span lang="en">Try again</span>
          </button>
          <Link
            href="/"
            className="flex min-h-12 items-center justify-center rounded-card px-5 font-semibold text-maroon no-underline hover:bg-ivory"
          >
            <span lang="km">ទៅទំព័រដើម</span>&nbsp;·&nbsp;<span lang="en">Go to the home page</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
