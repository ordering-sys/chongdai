"use client";

import { cn } from "@/lib/cn";
import { useContent } from "@/lib/i18n";
import { loadingContent } from "@/modules/auth/content";

/** Which host page is loading: its placeholder has the same layout, so nothing jumps when it appears. */
export type SkeletonPage = "list" | "templates" | "detail" | "form" | "profile";

/** The placeholder for a path inside `/app`. */
export function skeletonFor(path: string): SkeletonPage {
  if (path === "/app") return "list";
  if (path === "/app/new") return "templates";
  if (path === "/app/profile") return "profile";
  return /\/(edit|pay)$/.test(path) ? "form" : "detail";
}

const WIDTH = "mx-auto w-full max-w-[1200px] px-4 pt-4 pb-10 lg:px-6 lg:pt-6";

/** Placeholder of a host page's content, without the sidebar. */
export function PageSkeleton({ page }: { page: SkeletonPage }) {
  return (
    <div role="status" aria-busy className={cn(WIDTH, "motion-safe:animate-fade-in", page === "form" && "lg:max-w-[1280px]")}>
      <LoadingText />
      <div aria-hidden>
        {page === "form" ? <Form /> : (
          <>
            <div className="mb-5 flex items-center justify-between gap-4 lg:mb-8">
              <div className="grow">
                <Bar className="h-7 w-52 max-w-full lg:h-9 lg:w-72" />
                <Bar className="mt-3 h-3.5 w-36" />
              </div>
              <Bar className="hidden h-11 w-40 lg:block" />
            </div>
            {page === "list" && <ListCards />}
            {page === "templates" && <TemplateCards />}
            {page === "detail" && <Detail />}
            {page === "profile" && (
<ProfileCards />
            )}
          </>
        )}
      </div>
    </div>
  );
}

function LoadingText() {
  return <span className="sr-only">{useContent(loadingContent)}</span>;
}

/** The invitation cards of `/app`; the list shows them alone, under its real heading. */
export function ListCards() {
  return (
    <div className="grid gap-3 md:grid-cols-2 lg:gap-5 xl:grid-cols-3">
      {[0, 1, 2].map((i) => (
        <Panel key={i} className="p-3.5">
          <div className="flex gap-3.5">
            <Bar className="h-28 w-20 shrink-0" />
            <div className="grow pt-1">
              <Bar className="h-5 w-16 rounded-full" />
              <Bar className="mt-3 h-5 w-4/5" />
              <Bar className="mt-3 h-3.5 w-3/5" />
            </div>
          </div>
          <Bar className="mt-4 h-10 w-full" />
        </Panel>
      ))}
    </div>
  );
}

function TemplateCards() {
  return (
    <div className="grid grid-cols-3 gap-x-2.5 gap-y-5 sm:grid-cols-[repeat(auto-fill,minmax(8.875rem,1fr))] sm:gap-x-4.5 sm:gap-y-6.5">
      {Array.from({ length: 16 }, (_, i) => (
        <div key={i}>
          <Bar className="aspect-[13/24] w-full" />
          <Bar className="mt-3 h-4 w-3/4" />
          <Bar className="mt-2.5 h-3 w-1/2" />
        </div>
      ))}
    </div>
  );
}

function Detail() {
  return (
    <div className="flex flex-col gap-3.5 lg:gap-5">
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4 lg:gap-4">
        {[0, 1, 2, 3].map((i) => (
          <Panel key={i} className="p-4">
            <Bar className="h-3.5 w-2/3" />
            <Bar className="mt-4 h-8 w-1/2" />
          </Panel>
        ))}
      </div>
      <div className="grid gap-3.5 lg:gap-5 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <Rows count={5} />
        <Rows count={3} />
      </div>
    </div>
  );
}

function ProfileCards() {
  return (
    <div className="flex flex-col gap-3.5 lg:gap-5">
      <Panel className="rounded-3xl p-5 lg:p-7">
        <div className="flex items-center gap-4 lg:gap-6">
          <Bar className="size-18 shrink-0 rounded-full lg:size-22" />
          <div className="grow">
            <Bar className="h-6 w-48 max-w-full" />
            <Bar className="mt-3 h-3.5 w-36 max-w-full" />
          </div>
        </div>
        <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
          <Bar className="h-17 rounded-2xl" />
          <Bar className="h-17 rounded-2xl" />
        </div>
      </Panel>
      <div className="grid gap-3.5 md:grid-cols-2 lg:gap-5">
        {[0, 1].map((i) => (
          <Panel key={i} className="rounded-3xl p-5 lg:p-7">
            <Bar className="h-5 w-32" />
            <Bar className="mt-3 h-3.5 w-4/5" />
            <Bar className="mt-6 h-12 w-full" />
          </Panel>
        ))}
      </div>
    </div>
  );
}

function Rows({ count }: { count: number }) {
  return (
    <Panel className="p-4 lg:p-6">
      <Bar className="h-5 w-40" />
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="mt-5 flex items-center gap-3">
          <Bar className="size-10 shrink-0 rounded-full" />
          <div className="grow">
            <Bar className="h-4 w-3/5" />
            <Bar className="mt-2.5 h-3 w-2/5" />
          </div>
        </div>
      ))}
    </Panel>
  );
}

/** Editor and pay page: a form on the left, a phone preview on the right from `lg`. */
function Form() {
  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <Bar className="h-9 w-40" />
        <Bar className="h-9 w-24" />
      </div>
      <Bar className="mt-5 h-2 w-full rounded-full" />
      <div className="mt-8 flex gap-10">
        <div className="min-w-0 grow">
          <Bar className="h-8 w-48" />
          <Bar className="mt-3 h-3.5 w-64 max-w-full" />
          <Panel className="mt-6 p-4 lg:p-6">
            <Bar className="h-5 w-36" />
            <div className="mt-6 grid gap-5 lg:grid-cols-2">
              {[0, 1, 2, 3].map((i) => (
                <div key={i}>
                  <Bar className="h-3.5 w-24" />
                  <Bar className="mt-2.5 h-12 w-full" />
                </div>
              ))}
            </div>
          </Panel>
        </div>
        <Panel className="hidden h-[640px] w-80 shrink-0 rounded-[44px] p-3 lg:block">
          <Bar className="h-full w-full rounded-[34px]" />
        </Panel>
      </div>
    </>
  );
}

/** The sidebar's place while the signed-in host is still being checked. */
export function SidebarSkeleton({ collapsed }: { collapsed: boolean }) {
  return (
    <div className="flex flex-col gap-5 px-5 pt-8">
      {[0, 1, 2, 3, 4].map((i) => (
        <div key={i} className="flex items-center gap-3">
          <Bar className={cn("size-7 shrink-0", collapsed && "mx-auto")} />
          {!collapsed && <Bar className={cn("h-4", i % 2 ? "w-24" : "w-32")} />}
        </div>
      ))}
    </div>
  );
}

function Panel({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("bg-white shadow-card", className, !className?.includes("rounded-") && "rounded-3xl")}>{children}</div>;
}

/** One grey-green block with a light passing over it (`.skeleton` in globals.css). */
function Bar({ className }: { className: string }) {
  return <div className={cn("skeleton", className, !className.includes("rounded-") && "rounded-lg")} />;
}
