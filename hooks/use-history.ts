"use client";

import { useCallback, useEffect, useState } from "react";

export interface HistoryEntry {
  id: string;
  label: string;
  birthDate: string; // ISO date
  savedAt: string; // ISO datetime
}

const STORAGE_KEY = "agewise:history";

function readStorage(): HistoryEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as HistoryEntry[]) : [];
  } catch {
    return [];
  }
}

export function useHistory() {
  const [entries, setEntries] = useState<HistoryEntry[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setEntries(readStorage());
    setHydrated(true);
  }, []);

  const persist = useCallback((next: HistoryEntry[]) => {
    setEntries(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // storage unavailable (private mode, quota) — degrade silently
    }
  }, []);

  const addEntry = useCallback(
    (label: string, birthDate: string) => {
      const entry: HistoryEntry = {
        id: crypto.randomUUID(),
        label,
        birthDate,
        savedAt: new Date().toISOString(),
      };
      const next = [entry, ...readStorage().filter((e) => e.birthDate !== birthDate)].slice(0, 25);
      persist(next);
      return entry;
    },
    [persist],
  );

  const removeEntry = useCallback(
    (id: string) => {
      persist(readStorage().filter((e) => e.id !== id));
    },
    [persist],
  );

  const clearAll = useCallback(() => {
    persist([]);
  }, [persist]);

  return { entries, hydrated, addEntry, removeEntry, clearAll };
}
