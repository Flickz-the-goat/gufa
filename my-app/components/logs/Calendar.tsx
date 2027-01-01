"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import {
  motion,
  AnimatePresence,
  LayoutGroup,
  useReducedMotion,
  Variants,
} from "framer-motion";

import { Logs, useLogs } from "@/lib/log_context";
import RefreshLogsButton from "./RefreshLogsButton";

interface Day {
  date: string;
  log?: Logs;
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const gridVariants: Variants = {
  hidden: {},
  visible: {},
};

const keyVariants: Variants = {
  hidden: {
    scale: 0,
  },

  visible: ({ date, isFuture }: { date: string; isFuture: boolean }) => {
    const seed = Number(date.replaceAll("-", ""));
    const value = Math.sin(seed * 12.9898) * 43758.5453;
    const random = value - Math.floor(value);

    return {
      scale: 1,
      opacity: isFuture ? 0.3 : 1,

      transition: {
        scale: {
          type: "spring",
          bounce: 0.25,
          delay: random * 0.25,
          duration: 0.5 + random * 0.15,
        },

        opacity: {
          duration: 0,
        },
      },
    };
  },
};

const layoutTransition = {
  type: "spring" as const,
  stiffness: 140,
  damping: 22,
  mass: 1,
};

const getDateKey = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

export const normalizeDate = (date: string) => {
  if (/^\d{4}-\d{2}-\d{2}/.test(date)) {
    return date.slice(0, 10);
  }

  const match = date.match(/^(\d{2})-(\d{2})-(\d{4})$/);

  if (match) {
    return `${match[3]}-${match[1]}-${match[2]}`;
  }

  return date;
};

const getIntensity = (score?: number) => {
  if (score === undefined || score === 0) {
    return "bg-activity-0 text-muted-foreground";
  }

  if (score <= 50) return "bg-activity-1 text-charcoal";
  if (score <= 75) return "bg-activity-2 text-charcoal";
  if (score < 100) return "bg-activity-3 text-charcoal";

  return "bg-activity-4 text-white dark:text-charcoal";
};

export default function Calendar() {
  const [selected, setSelected] = useState<string | null>(null);
  const [viewDate, setViewDate] = useState<Date | null>(null);
  const [today, setToday] = useState<Date | null>(null);

  const { logs, error, loading } = useLogs();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const now = new Date();

    setToday(now);
    setViewDate(new Date(now.getFullYear(), now.getMonth(), 1));
  }, []);

  useEffect(() => {
    if (!selected) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleEscape);
    };
  }, [selected]);

  if (!today || !viewDate || loading) {
    return (
      <section className="text-sm text-muted-foreground">
        Loading activity...
      </section>
    );
  }

  if (error) {
    return <section className="text-sm text-destructive">{error}</section>;
  }

  const changeMonth = (amount: number) => {
    setViewDate(
      new Date(viewDate.getFullYear(), viewDate.getMonth() + amount, 1),
    );

    setSelected(null);
  };

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const isCurrentMonth =
    year === today.getFullYear() && month === today.getMonth();

  const todayKey = getDateKey(today);
  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();

  const logMap = new Map(logs.map((log) => [normalizeDate(log.date), log]));

  const days: (Day | null)[] = [];

  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }

  for (let i = 1; i <= totalDays; i++) {
    const date = getDateKey(new Date(year, month, i));

    days.push({
      date,
      log: logMap.get(date),
    });
  }

  while (days.length % 7 !== 0) {
    days.push(null);
  }

  const weekCount = days.length / 7;

  const monthName = viewDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const selectedDay = days.find((day) => day?.date === selected);

  return (
    <LayoutGroup id="sadhana-calendar">
      <section className="flex w-full flex-col gap-4 pb-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-4xl font-extrabold tracking-tight">
            Sadhana activity
          </h2>

          <RefreshLogsButton />
        </div>
        {/* Month navigation */}
        <div className="flex items-center justify-between">
          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={() => changeMonth(-1)}
            aria-label="Previous month"
            className="grid size-9 place-items-center rounded-full border border-border bg-secondary"
          >
            <ChevronLeft size={18} />
          </motion.button>

          <span className="text-base font-bold">{monthName}</span>

          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={() => changeMonth(1)}
            disabled={isCurrentMonth}
            aria-label="Next month"
            className="grid size-9 place-items-center rounded-full border border-border bg-secondary disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ChevronRight size={18} />
          </motion.button>
        </div>

        {/* Animated keypad */}
        <motion.div
          key={`${year}-${month}`}
          variants={gridVariants}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{
            once: false,
            amount: 0.2,
          }}
          className="grid grid-flow-col gap-1"
          style={{
            gridTemplateColumns: `2.5rem repeat(${weekCount}, minmax(0, 1fr))`,
            gridTemplateRows: "repeat(7, auto)",
          }}
        >
          {WEEKDAYS.map((day) => (
            <div key={day} className="flex items-center text-xs font-semibold">
              {day}
            </div>
          ))}

          {days.map((day, index) => {
            if (!day) {
              return <div key={`empty-${index}`} className="h-10" />;
            }

            const isToday = day.date === todayKey;
            const isFuture = day.date > todayKey;

            return (
              <motion.button
                key={day.date}
                type="button"
                layoutId={`day-${day.date}`}
                variants={keyVariants}
                custom={{ date: day.date, isFuture }}
                whileHover={reduceMotion ? undefined : { scale: 1.04 }}
                whileTap={reduceMotion ? undefined : { scale: 0.92 }}
                transition={{
                  layout: reduceMotion ? { duration: 0 } : layoutTransition,
                }}
                onClick={() => setSelected(day.date)}
                aria-label={`${day.date}: ${
                  day.log ? `${day.log.day_score}%` : "No log"
                }`}
                aria-current={isToday ? "date" : undefined}
                className={`
                  grid h-10 place-items-center
                  text-xs font-bold
                  focus-visible:ring-2 focus-visible:ring-ring
                  ${getIntensity(day.log?.day_score)}
                  ${isToday ? "ring-2 ring-inset ring-foreground" : ""}
                `}
              >
                {Number(day.date.slice(-2))}
              </motion.button>
            );
          })}
        </motion.div>

        {/* Legend */}
        <div className="flex items-center justify-end gap-2 text-xs text-muted-foreground">
          <span>Low</span>

          <div className="flex gap-1">
            <div className="size-4 bg-activity-0" />
            <div className="size-4 bg-activity-1" />
            <div className="size-4 bg-activity-2" />
            <div className="size-4 bg-activity-3" />
            <div className="size-4 bg-activity-4" />
          </div>

          <span>High</span>
        </div>

        {/* Shared layout summary */}
        <AnimatePresence>
          {selectedDay && (
            <motion.div
              key={selectedDay.date}
              layoutRoot
              className="fixed inset-0 z-[60] grid place-items-center p-5"
            >
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={() => setSelected(null)}
                className="absolute inset-0 bg-charcoal/50 backdrop-blur-sm"
              />

              {/* Expanding cell */}
              <motion.div
                layoutId={`day-${selectedDay.date}`}
                transition={{
                  layout: reduceMotion ? { duration: 0 } : layoutTransition,
                }}
                role="dialog"
                aria-label="Daily Sadhana summary"
                className={`
                  relative z-10 flex max-h-[75dvh]
                  w-full max-w-sm flex-col gap-5
                  overflow-y-auto rounded-2xl p-6
                  ${getIntensity(selectedDay.log?.day_score)}
                `}
              >
                {/* Content appears after expansion */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    delay: reduceMotion ? 0 : 0.2,
                    duration: 0.2,
                  }}
                  className="flex flex-col gap-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold">
                      {new Date(
                        `${selectedDay.date}T12:00:00`,
                      ).toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>

                    <button
                      type="button"
                      onClick={() => setSelected(null)}
                      aria-label="Close summary"
                      className="grid size-9 place-items-center rounded-full border border-current"
                    >
                      <X size={20} />
                    </button>
                  </div>

                  <div className="font-display text-8xl leading-none">
                    {selectedDay.log?.day_score ?? 0}%
                  </div>

                  {selectedDay.log ? (
                    <div className="flex flex-col gap-2 border-t border-current/20 pt-4">
                      {selectedDay.log.summary ? (
                        selectedDay.log.summary
                          .split(",")
                          .map((item, index) => (
                            <p key={index} className="text-sm font-medium">
                              {item.trim()}
                            </p>
                          ))
                      ) : (
                        <p className="text-sm">No summary available.</p>
                      )}
                    </div>
                  ) : (
                    <p className="text-sm">No activity logged.</p>
                  )}
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </LayoutGroup>
  );
}
