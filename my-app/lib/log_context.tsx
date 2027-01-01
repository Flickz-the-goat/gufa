"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useSyncExternalStore,
  useRef,
  type ReactNode,
  type Dispatch,
  type SetStateAction,
} from "react";

import { apiUrl } from "@/lib/api-url";
import { normalizeDate } from "@/components/logs/Calendar";

export interface Logs {
  id: number;
  date: string;
  day_score: number;
  summary: string;
}

interface LogsContextType {
  logs: Logs[];
  loading: boolean;
  error: string | null;
  setLogs: Dispatch<SetStateAction<Logs[]>>;
  average_score: number;
  refetchLogs: () => Promise<void>;
}

const LogsContext = createContext<LogsContextType | undefined>(undefined);

// Local cache
const CACHE_KEY = "gufa:logs";
const DEFAULT_LOGS: Logs[] = [];

let cachedLogs = DEFAULT_LOGS;
let previousRaw: string | null | undefined;

const listeners = new Set<() => void>();

function normalizeLogs(rawLogs: Logs[]): Logs[] {
  return rawLogs.map((log) => ({
    id: log.id,
    date: normalizeDate(log.date),
    day_score: Number(log.day_score ?? 0) || 0,
    summary: log.summary ?? "",
  }));
}

// Read localStorage without contacting the backend
function getSnapshot(): Logs[] {
  if (typeof window === "undefined") {
    return DEFAULT_LOGS;
  }

  try {
    const raw = localStorage.getItem(CACHE_KEY);

    // Return the same reference when nothing changed
    if (raw === previousRaw) {
      return cachedLogs;
    }

    previousRaw = raw;

    if (raw) {
      const data = JSON.parse(raw);

      cachedLogs = Array.isArray(data) ? normalizeLogs(data) : DEFAULT_LOGS;
    } else {
      cachedLogs = DEFAULT_LOGS;
    }
  } catch {
    // Keep the last valid in-memory cache
  }

  return cachedLogs;
}

function getServerSnapshot(): Logs[] {
  return DEFAULT_LOGS;
}

// Subscribe to updates
function subscribe(listener: () => void) {
  listeners.add(listener);

  const onStorage = (event: StorageEvent) => {
    if (event.key === CACHE_KEY || event.key === null) {
      listener();
    }
  };

  window.addEventListener("storage", onStorage);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

// Update state and localStorage together
function setCachedLogs(value: SetStateAction<Logs[]>) {
  const previous = getSnapshot();

  const next = typeof value === "function" ? value(previous) : value;

  cachedLogs = next;

  try {
    const raw = JSON.stringify(next);

    localStorage.setItem(CACHE_KEY, raw);
    previousRaw = raw;
  } catch {
    // The in-memory state still works if storage is unavailable
  }

  listeners.forEach((listener) => listener());
}

export function LogsProvider({ children }: { children: ReactNode }) {
  const logs = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchingRef = useRef(false);

  // Automatically recalculates when logs change
  const average_score = logs.length
    ? Math.round(
        logs.reduce((sum, log) => sum + log.day_score, 0) / logs.length,
      )
    : 0;

  // ONLY called when explicitly requested
  const refetchLogs = useCallback(async () => {
    if (fetchingRef.current) return;

    fetchingRef.current = true;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(apiUrl("/logs"), {
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error("Failed to get logs");
      }

      const data = await response.json();

      const rawLogs = Array.isArray(data) ? data : data?.logs;

      if (!Array.isArray(rawLogs)) {
        throw new Error("Invalid logs response");
      }

      // Updates all consumers AND persists the cache
      setCachedLogs(normalizeLogs(rawLogs));
    } catch (err) {
      console.error("Logs error:", err);

      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      fetchingRef.current = false;
      setLoading(false);
    }
  }, []);

  return (
    <LogsContext.Provider
      value={{
        logs,
        loading,
        error,
        setLogs: setCachedLogs,
        average_score,
        refetchLogs,
      }}
    >
      {children}
    </LogsContext.Provider>
  );
}

export function useLogs() {
  const context = useContext(LogsContext);

  if (!context) {
    throw new Error("useLogs must be used within a LogsProvider");
  }

  return context;
}
