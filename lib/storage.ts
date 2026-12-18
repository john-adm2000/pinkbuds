"use client";

import { useSyncExternalStore } from "react";

export interface PersistentStore<T> {
  get: () => T;
  set: (value: T | ((prev: T) => T)) => void;
  subscribe: (listener: () => void) => () => void;
  getServerSnapshot: () => T;
}

export function createPersistentStore<T>(
  key: string,
  initial: T
): PersistentStore<T> {
  const listeners = new Set<() => void>();
  let cachedRaw: string | null | undefined;
  let cachedValue: T = initial;

  const get = () => {
    if (typeof window === "undefined") return initial;

    const raw = window.localStorage.getItem(key);

    if (raw !== cachedRaw) {
      cachedRaw = raw;
      try {
        cachedValue = raw === null ? initial : (JSON.parse(raw) as T);
      } catch {
        cachedValue = initial;
      }
    }

    return cachedValue;
  };

  const emit = () => listeners.forEach((listener) => listener());

  const set = (value: T | ((prev: T) => T)) => {
    const next =
      typeof value === "function"
        ? (value as (prev: T) => T)(get())
        : value;

    window.localStorage.setItem(key, JSON.stringify(next));
    emit();
  };

  const subscribe = (listener: () => void) => {
    listeners.add(listener);

    const onStorage = (event: StorageEvent) => {
      if (event.key === key) listener();
    };

    window.addEventListener("storage", onStorage);

    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  };

  return { get, set, subscribe, getServerSnapshot: () => initial };
}

export function usePersistentStore<T>(store: PersistentStore<T>) {
  return useSyncExternalStore(
    store.subscribe,
    store.get,
    store.getServerSnapshot
  );
}
