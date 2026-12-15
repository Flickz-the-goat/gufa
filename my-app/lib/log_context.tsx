"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { apiUrl } from "@/lib/api-url";
import { normalizeDate } from "@/components/Calendar";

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
  setLogs: React.Dispatch<React.SetStateAction<Logs[]>>;
  average_score: number; 
  //refetchLogs: () => Promise<void>;
 }

const LogsContext = createContext<LogsContextType | undefined>(undefined);

export function LogsProvider({ children }: { children: ReactNode }) {
  const [logs, setLogs] = useState<Logs[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [average_score, setAverageScore] = useState<number>(0);


  useEffect(() => {

    const refetchLogs = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(apiUrl("/logs"));

        if (!response.ok) {
          throw new Error("Failed to get logs");
        }

        const data = await response.json();
        const rawLogs = Array.isArray(data) ? data : data.logs ?? [];
        let score_sum = 0;

        const normalizedLogs: Logs[] = rawLogs.map((log: Logs) => {
          score_sum += log.day_score
          return {
          id: log.id,
          date: normalizeDate(log.date),
          day_score: Number(log.day_score ?? 0),
          summary: log.summary ?? "",
        }});

        setAverageScore(Math.round(score_sum / normalizedLogs.length));
        setLogs(normalizedLogs);
      } catch (err) {
        console.error("Logs error:", err);
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    refetchLogs();
  }, []);

  return (
    <LogsContext.Provider
      value={{ logs, loading, error, setLogs, average_score }}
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
