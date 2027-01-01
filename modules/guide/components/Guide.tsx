"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import { getGuide, guideArrivedAt, subscribeGuide } from "../lib/state";
import { pageOf, stepsOf } from "../lib/tours";

/** Loaded only once a tour runs, so ordinary visits and guests' invitations don't pay for it. */
const GuideOverlay = dynamic(() => import("./GuideOverlay").then((m) => m.GuideOverlay), { ssr: false });

/** Shows the running tour, if this page is part of it. Sits in the root layout, so a tour can cross pages. */
export function Guide() {
  const page = pageOf(usePathname());
  const guide = useSyncExternalStore(subscribeGuide, getGuide, () => null);

  useEffect(() => guideArrivedAt(page), [page]);

  if (!guide) return null;
  const step = stepsOf(guide.tour)[guide.step];
  if (step.page !== page) return null;
  return <GuideOverlay key={guide.at} tour={guide.tour} index={guide.step} />;
}
