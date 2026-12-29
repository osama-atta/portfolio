"use client";

import { useSyncExternalStore } from "react";

// Matches Tailwind's `lg` breakpoint, where Skills and Projects shows its three steps side by side.
const QUERY = "(min-width: 1024px)";

function subscribe(callback: () => void) {
  const mql = window.matchMedia(QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

/** True on computer-sized screens. During the static build there's no screen, so it returns false. */
export function useWideScreen(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}
