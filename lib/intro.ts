"use client";

import { useSyncExternalStore } from "react";

/**
 * Tracks whether the first-load preloader has finished, so on-load animations
 * (hero headline etc.) start as the page is revealed rather than underneath it.
 */
let done = false;
const listeners = new Set<() => void>();

export function markIntroDone() {
  if (done) return;
  done = true;
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function useIntroDone() {
  return useSyncExternalStore(
    subscribe,
    () => done,
    () => false,
  );
}

export { INTRO_KEY } from "./introScript";
