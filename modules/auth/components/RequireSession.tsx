"use client";

import { useRouter } from "next/navigation";
import { Fragment, useEffect, useState } from "react";
import { getSession, onSessionChange, type Session } from "@/lib/store";
import { LogoImage } from "@/components/ui/Header";
import { cn } from "@/lib/cn";
import { PageSkeleton, SidebarSkeleton, type SkeletonPage } from "@/modules/dashboard/components/PageSkeleton";
import { useSidebarCollapsed } from "@/modules/dashboard/hooks/useSidebarCollapsed";

/** Current user, kept up to date on sign-in/out (also in pages kept alive by Activity). */
export function useSession(): { loading: boolean; session: Session | null } {
  const [state, setState] = useState<{ loading: boolean; session: Session | null }>({ loading: true, session: null });
  useEffect(() => {
    let alive = true;
    const load = () => {
      getSession().then(
        (session) => alive && setState({ loading: false, session }),
        () => alive && setState({ loading: false, session: null }),
      );
    };
    load();
    const off = onSessionChange(load);
    return () => {
      alive = false;
      off();
    };
  }, []);
  return state;
}

/**
 * Host pages need a signed-in user (Supabase Auth session).
 * Children remount on every push/replace navigation (`bfcacheId`), because
 * cacheComponents keeps visited pages alive and they'd otherwise show stale
 * localStorage data. Browser back/forward still restores them.
 */
export function RequireSession({
  children, fallback,
}: { children: (session: Session) => React.ReactNode; fallback: React.ReactNode }) {
  const router = useRouter();
  const { loading, session } = useSession();

  useEffect(() => {
    // Come back to this exact page (path + query) after signing in.
    if (!loading && !session) {
      router.replace(`/signin?next=${encodeURIComponent(window.location.pathname + window.location.search)}`);
    }
  }, [loading, session, router]);

  if (!session) return fallback;
  return <Fragment key={`${router.bfcacheId}:${session.userId}`}>{children(session)}</Fragment>;
}

/**
 * While the session and page data load: the page's own glass background and a placeholder in the
 * shape of its content. Every page but "form" (editor, pay) also keeps the sidebar's place.
 */
export function DashboardSkeleton({ variant = "list" }: { variant?: SkeletonPage }) {
  const [collapsed] = useSidebarCollapsed();
  return (
    <div className={cn("glass-shell min-h-dvh lg:flex lg:gap-2 lg:pl-4", variant === "profile" && "glass-vivid")}>
      {variant !== "form" && (
        <div aria-hidden className={cn("sticky top-4 hidden h-[calc(100dvh-2rem)] shrink-0 rounded-[20px] bg-white shadow-card lg:block", collapsed ? "w-20" : "w-70")}>
          {!collapsed && <LogoImage className="mt-4 ml-4 h-11 w-auto" />}
          <SidebarSkeleton collapsed={collapsed} />
        </div>
      )}
      <div className="min-w-0 grow max-lg:pt-14">
        <PageSkeleton page={variant} />
      </div>
    </div>
  );
}
