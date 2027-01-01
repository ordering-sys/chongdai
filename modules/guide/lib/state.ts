import { isTourId, stepsOf, type GuidePage, type TourId } from "./tours";

/**
 * The tour that is running. Kept in sessionStorage, so it survives a reload. One tab only, and
 * forgotten after two hours.
 */
export type GuideState = { tour: TourId; step: number; at: number };

const KEY = "chongdai.guide";
const MAX_AGE = 2 * 60 * 60 * 1000;

let current: GuideState | null | undefined;
const listeners = new Set<() => void>();

function read(): GuideState | null {
  try {
    const s = JSON.parse(sessionStorage.getItem(KEY) ?? "null") as Partial<GuideState> | null;
    if (!s || !isTourId(s.tour) || !Number.isInteger(s.step) || !stepsOf(s.tour)[s.step!] || !(Date.now() - Number(s.at) < MAX_AGE)) return null;
    return { tour: s.tour, step: s.step!, at: Number(s.at) };
  } catch {
    return null;
  }
}

function write(next: GuideState | null) {
  current = next;
  try {
    if (next) sessionStorage.setItem(KEY, JSON.stringify(next));
    else sessionStorage.removeItem(KEY);
  } catch {
    // Storage may be blocked: the tour then lasts until the page is reloaded.
  }
  listeners.forEach((tell) => tell());
}

export const subscribeGuide = (tell: () => void) => {
  listeners.add(tell);
  return () => void listeners.delete(tell);
};
export const getGuide = () => (current === undefined ? (current = read()) : current);

export const startGuide = (tour: TourId) => write({ tour, step: 0, at: Date.now() });
export const stopGuide = () => write(null);
export function goToStep(step: number) {
  const s = getGuide();
  if (s && stepsOf(s.tour)[step]) write({ ...s, step });
}

/**
 * The browser is on another page: show the tour's nearest step there, forwards or (after Back)
 * backwards. On a page the tour doesn't visit, the visitor has moved on, so it ends.
 */
export function guideArrivedAt(page: GuidePage | null) {
  const s = getGuide();
  if (!s) return;
  const steps = stepsOf(s.tour);
  if (steps[s.step].page === page) return;
  const next = steps.findIndex((step, i) => i > s.step && step.page === page);
  const step = next !== -1 ? next : steps.findLastIndex((other, i) => i < s.step && other.page === page);
  if (step === -1) stopGuide();
  else goToStep(step);
}
