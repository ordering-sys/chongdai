"use client";

import { useEffect, useRef, useState } from "react";
import { DisplayControls } from "@/components/ui/DisplayControls";
import { MenuIcon } from "@/components/ui/Icons";
import { useCloseOnHide } from "@/components/ui/use-close-on-hide";
import { usePendingRoute } from "@/components/ui/usePendingRoute";
import { cn } from "@/lib/cn";
import { useContent } from "@/lib/i18n";
import { dashboardContent } from "@/modules/dashboard/content";
import { useSidebarCollapsed } from "@/modules/dashboard/hooks/useSidebarCollapsed";
import { ContactAdmin } from "./ContactAdmin";
import { HostSidebar, type HostSidebarProps } from "./HostSidebar";
import { PageSkeleton, skeletonFor } from "./PageSkeleton";

type HostShellProps = Omit<HostSidebarProps, "collapsed" | "onContact" | "onToggle" | "onNavigate" | "drawer"> & {
  /** Page name in the phone top bar. */
  title: React.ReactNode;
  children: React.ReactNode;
  /** The clearer, brighter glass of the editor and pay page. */
  vivid?: boolean;
};

/**
 * Frame of the signed-in host pages: a glass sidebar from `lg` (open, or a narrow icon rail),
 * and on phones a glass top bar whose menu button slides the same sidebar in.
 * While another host page is opening, the content gives way to that page's placeholder.
 */
export function HostShell({ title, children, vivid = false, ...nav }: HostShellProps) {
  const c = useContent(dashboardContent).nav;
  const [collapsed, setCollapsed] = useSidebarCollapsed();
  const [menuOpen, setMenuOpen] = useState(false);
  const [contact, setContact] = useState(false);
  const drawer = useRef<HTMLDialogElement>(null);
  const next = usePendingRoute();
  const loading = next !== null && /^\/app(\/|$)/.test(next);
  useCloseOnHide(drawer, () => setMenuOpen(false));

  // A drawer left open would keep the page inert once the window is wide enough for the sidebar.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1024px)");
    const close = () => wide.matches && drawer.current?.close();
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);

  const closeMenu = () => drawer.current?.close();

  const openContact = () => {
    closeMenu();
    setContact(true);
  };

  return (
    <div className={cn("glass-shell min-h-dvh lg:flex lg:gap-2 lg:pl-4", vivid && "glass-vivid")}>
      <header className="sticky top-0 z-30 flex items-center justify-between gap-2 glass-bar border-b border-line px-3 py-2 lg:hidden">
        <button
          type="button"
          aria-label={c.openMenu}
          aria-haspopup="dialog"
          aria-expanded={menuOpen}
          onClick={() => {
            drawer.current?.showModal();
            setMenuOpen(true);
          }}
          className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-charcoal hover:bg-sand"
        >
          <MenuIcon size={22} />
        </button>
        <p className="min-w-0 truncate text-[17px] leading-[1.6] font-bold">{title}</p>
        <DisplayControls />
      </header>

      <dialog
        ref={drawer}
        aria-label={c.label}
        onClose={() => setMenuOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeMenu();
        }}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-2.5 backdrop:animate-fade-in backdrop:bg-scrim lg:hidden"
      >
        {menuOpen && (
          <div className="h-full w-74 max-w-[calc(100vw-4rem)] motion-safe:animate-drawer-in">
            <HostSidebar {...nav} onContact={openContact} drawer collapsed={false} onToggle={closeMenu} onNavigate={closeMenu} />
          </div>
        )}
      </dialog>

      <div className={cn("sticky top-4 hidden h-[calc(100dvh-2rem)] shrink-0 transition-[width] duration-200 motion-reduce:transition-none lg:block", collapsed ? "w-20" : "w-70")}>
        <HostSidebar {...nav} onContact={openContact} collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
      </div>

      <div className="min-w-0 lg:grow">
        {loading && <PageSkeleton page={skeletonFor(next)} />}
        <div hidden={loading}>{children}</div>
      </div>
      <ContactAdmin open={contact} onClose={() => setContact(false)} session={nav.session} slug={nav.invitation?.slug} />
    </div>
  );
}
