"use client";

import { useSyncExternalStore } from "react";

let snapshot: Date | null = null;

const subscribe = (listener: () => void) => {
  const timer = setInterval(() => {
    snapshot = new Date();
    listener();
  }, 60_000);
  return () => clearInterval(timer);
};

const getSnapshot = () => {
  if (!snapshot || Date.now() - snapshot.getTime() > 60_000) snapshot = new Date();
  return snapshot;
};

/** Current time on the client (refreshed every minute); null during server rendering. */
export function useNow() {
  return useSyncExternalStore(subscribe, getSnapshot, () => null);
}
