"use client";

import { useRouter } from "next/navigation";
import { Fragment, useEffect, useState } from "react";
import { useContent } from "@/lib/i18n";
import { getSession, onSessionChange, type Session } from "@/lib/store";
import { loadingContent } from "@/modules/auth/content";
import { LoadingBlock } from "@/components/ui/Spinner";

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

/** Loading state while the session and page data load: a spinner where the page will appear. `variant` is kept for callers. */
export function DashboardSkeleton({ variant = "list" }: { variant?: "list" | "detail" | "form" }) {
  const label = useContent(loadingContent);
  return <LoadingBlock label={label} className={variant === "form" ? "min-h-[70dvh]" : "min-h-[60dvh]"} />;
}
