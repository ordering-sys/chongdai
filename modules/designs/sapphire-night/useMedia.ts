import { useSyncExternalStore } from "react";

// Match the server's initial markup before adapting the SVGs and photo layers.
function mediaHook(query: string) {
  function subscribe(notify: () => void) {
    const media = window.matchMedia(query);
    media.addEventListener("change", notify);
    return () => media.removeEventListener("change", notify);
  }
  return function useMedia() {
    return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
  };
}

export const usePhone = mediaHook("(max-width: 640px)");
export const useReducedMotion = mediaHook("(prefers-reduced-motion: reduce)");
