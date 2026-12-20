"use client";

import { apiUrl } from "@/lib/api-url";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Logs, useLogs } from "@/lib/log_context";

interface Day
 {
  date: string;
  log?: Logs;
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const getDateKey = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

export const normalizeDate = (date: string) => {
  // Support YYYY-MM-DD and ISO datetime strings
  if (/^\d{4}-\d{2}-\d{2}/.test(date)) {
    return date.slice(0, 10);
  }

  // Support MM-DD-YYYY
  const match = date.match(/^(\d{2})-(\d{2})-(\d{4})$/);

  if (match) {
    return `${match[3]}-${match[1]}-${match[2]}`;
  }

  return date;
};

const getIntensity = (day_score?: number) => {
  if (day_score === undefined) return "bg-[#252936]";
  if (day_score === 0) return "bg-[#626A79]";

  if (day_score <= 25) return "bg-green-950";
  if (day_score <= 50) return "bg-green-800";
  if (day_score <= 75) return "bg-green-600";

  return "bg-green-400";
};

export default function Calendar() {
  const [selected, setSelected] = useState<string | null>(null);
  const [viewDate, setViewDate] = useState<Date | null>(null);
  const [today, setToday] = useState<Date | null>(null);

  const {logs, error, loading} = useLogs();

  useEffect(() => {
    const init = () => {
      const now = new Date();

      setToday(now);
      setViewDate(new Date(now.getFullYear(), now.getMonth(), 1));
    }
    init()
  }, []);

  if (!today || !viewDate || loading) {
    return (
      <section className="text-sm text-[#626A79]">
        Loading activity...
      </section>
    );
  }

  if (error) {
    return (
      <section className="text-sm text-red-400">{error}</section>
    );
  }

  // Month navigation
  const changeMonth = (amount: number) => {
    setViewDate(
      new Date(viewDate.getFullYear(), viewDate.getMonth() + amount, 1)
    );

    setSelected(null);
  };

  const isCurrentMonth =
    viewDate.getFullYear() === today.getFullYear() &&
    viewDate.getMonth() === today.getMonth();

  const todayKey = getDateKey(today);

  // Generate current month's days
  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();

  const logMap = new Map(logs.map((log) => [log.date, log]));

  const days: (Day | null)[] = [];

  // Empty cells before the first day
  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }

  // Actual days
  for (let i = 1; i <= totalDays; i++) {
    const date = getDateKey(new Date(year, month, i));

    days.push({
      date,
      log: logMap.get(date),
    });
  }

  // Fill remaining cells to complete the last week
  while (days.length % 7 !== 0) {
    days.push(null);
  }

  const weekCount = days.length / 7;

  const monthName = viewDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  return (
    <section className="mb-8 w-full">
      <h2 className="whitespace-nowrap text-3xl font-bold mb-2">
        Sadhana Activity
      </h2>

      {/* Contribution Graph*/}
      <div
        className="mt-6 grid max-w-md grid-flow-col gap-x-2 gap-y-1 px-2"
        style={{
          gridTemplateColumns: `auto repeat(${weekCount}, minmax(0, 1fr))`,
          gridTemplateRows: "repeat(7, auto)",
        }}
      >
        {/* Weekday labels */}
        {WEEKDAYS.map((day) => (
          <div
            key={day}
            className="flex items-center pr-1 text-md text-[#626A79]"
          >
            {day}
          </div>
        ))}

        {/* Day squares */}
        {days.map((day, index) => {
          // Padding cells stay invisible so the month reads as its true shape
          if (!day) {
            return (
              <div key={`empty-${index}`} className="aspect-square w-full" />
            );
          }

          const isSelected = selected === day.date;
          const isToday = day.date === todayKey;
          const isFuture = day.date > todayKey;

          const date = new Date(`${day.date}T12:00:00`);

          const label = date.toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
          });

          // Keep the tooltip inside the card at the left and right edges
          const column = Math.floor(index / 7);
          const tooltipAlign =
            weekCount > 2 && column === 0
              ? "left-0"
              : weekCount > 2 && column === weekCount - 1
              ? "right-0"
              : "left-1/2 -translate-x-1/2";

          const arrowAlign =
            weekCount > 2 && column === 0
              ? "left-3"
              : weekCount > 2 && column === weekCount - 1
              ? "right-3"
              : "left-1/2 -translate-x-1/2";

          return (
            <div
              key={day.date}
              className="relative aspect-square w-full"
            >
              <button
                type="button"
                aria-label={`${label}: ${
                  day.log ? `${day.log.day_score}%` : "No log"
                }`}
                aria-pressed={isSelected}
                onClick={() => setSelected(isSelected ? null : day.date)}
                className={`h-full w-full rounded-lg outline-none transition-all duration-300 
                  hover:scale-110 hover:ring-1 hover:ring-white/70 focus-visible:ring-2 focus-visible:ring-white/70 ${getIntensity(
                  day.log?.day_score
                )} ${isFuture ? "opacity-40" : ""} ${
                  isToday && !isSelected
                    ? "ring-2 ring-inset ring-amber-500 bg-amber-500/60"
                    : ""
                } ${isSelected ? "z-10 scale-110 ring-2 ring-white/70" : ""}`}
              />

              {/* Tooltip */}
              {isSelected && (
                <div
                  className={`absolute bottom-full z-50 mb-2.5 w-52 rounded-xl border border-white/10 bg-[#252936] p-3 text-left shadow-2xl ${tooltipAlign}`}
                >
                  <p className="text-xs font-semibold text-[#CDD6E0]">
                    {label}
                  </p>

                  {day.log ? (
                    <>
                      <p className="mt-2 text-2xl font-bold text-green-400">
                        {day.log.day_score}%
                      </p>

                      <div className="mt-2 space-y-1 text-xs leading-relaxed text-[#CDD6E0]">
                        {day.log.summary
                          ? day.log.summary.split(",").map((item, index) => (
                              <p key={index} className="break-words">
                                {item.trim()}
                              </p>
                            ))
                          : "No summary available."}
                      </div>                    
                    </>
                  ) : (
                    <p className="mt-2 text-xs text-[#626A79]">
                      No activity logged.
                    </p>
                  )}

                  <div
                    className={`absolute top-full border-[6px] border-transparent border-t-[#252936] ${arrowAlign}`}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
      {/* Header */}
      <div className="mt-6 flex flex-wrap items-center justify-between">
        {/* Month Navigation */}
        <div className="flex items-center justify-center w-full gap-4">
          <button
            onClick={() => changeMonth(-1)}
            className="rounded-lg p-1.5 text-[#626A79] outline-none transition hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-white/60"
            aria-label="Previous month"
          >
            <ChevronLeft size={20} />
          </button>

          <span className="min-w-28 text-center text-md font-medium text-[#CDD6E0]">
            {monthName}
          </span>

          <button
            onClick={() => changeMonth(1)}
            disabled={isCurrentMonth}
            className="rounded-lg p-1.5 text-[#626A79] outline-none transition hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-white/60 disabled:cursor-not-allowed disabled:opacity-20 disabled:hover:bg-transparent"
            aria-label="Next month"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>


    </section>
  );
}
