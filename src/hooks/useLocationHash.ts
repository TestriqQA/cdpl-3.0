"use client";

import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  window.addEventListener("popstate", onChange);
  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener("popstate", onChange);
  };
}

/**
 * `window.location.hash` without the leading "#". Empty during SSR and
 * hydration, then the real value; updates on hash changes and back/forward.
 */
export function useLocationHash(): string {
  return useSyncExternalStore(subscribe, () => window.location.hash.replace(/^#/, ""), () => "");
}

/** Same subscription, for snapshots derived from the URL (hash or query). */
export const subscribeToLocation = subscribe;
