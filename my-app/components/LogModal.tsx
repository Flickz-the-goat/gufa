"use client";

import { useState, useRef } from "react";
import {
  X,
  Check,
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  CalendarDays,
} from "lucide-react";
import { apiUrl } from "@/lib/api-url";
import { TodoList } from "@/lists/todo_list";

interface LogModalProps {
  todoList: TodoList;
  onClose: () => void;
  onDone: () => void;
}

export default function LogModal({
  todoList,
  onClose,
  onDone,
}: LogModalProps) {
  const [index, setIndex] = useState(0);
  const [offset, setOffset] = useState(0);
  const [summary, setSummary] = useState<string[]>([]);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const startX = useRef<number | null>(null);
  const dragXRef = useRef(0);
  const draggingRef = useRef(false);

  const SWIPE_THRESHOLD = 100;

  const finished = index >= todoList.length;
  const currentItem = todoList[index];

  // Calculate selected date using local time
  const getSelectedDate = () => {
    const date = new Date();
    date.setDate(date.getDate() + offset);
    return date;
  };

  const selectedDate = getSelectedDate();

  const formattedDate = selectedDate.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const dateString = [
    selectedDate.getFullYear(),
    String(selectedDate.getMonth() + 1).padStart(2, "0"),
    String(selectedDate.getDate()).padStart(2, "0"),
  ].join("-");

  const isToday = offset === 0;

  // Record swipe result
  const handleSwipe = (completed: boolean) => {
    if (!currentItem) return;

    setSummary((prev) => [
      ...prev,
      `${currentItem.name} - ${completed ? "completed" : "not completed"}`,
    ]);

    setIndex((prev) => prev + 1);
    setDragX(0);
    dragXRef.current = 0;
  };

  // Pointer events
  const handlePointerDown = (
    e: React.PointerEvent<HTMLDivElement>
  ) => {
    startX.current = e.clientX;
    draggingRef.current = true;
    setIsDragging(true);

    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (
    e: React.PointerEvent<HTMLDivElement>
  ) => {
    if (!draggingRef.current || startX.current === null) return;

    const deltaX = e.clientX - startX.current;

    dragXRef.current = deltaX;
    setDragX(deltaX);
  };

  const handlePointerUp = () => {
    if (!draggingRef.current) return;

    draggingRef.current = false;
    setIsDragging(false);

    const distance = dragXRef.current;

    if (distance > SWIPE_THRESHOLD) {
      handleSwipe(true);
    } else if (distance < -SWIPE_THRESHOLD) {
      handleSwipe(false);
    } else {
      setDragX(0);
    }

    dragXRef.current = 0;
    startX.current = null;
  };

  // Save log for selected date
  const logToday = async () => {
    setLoading(true);
    setError("");

    const completedCount = summary.filter((item) =>
      item.endsWith(" - completed")
    ).length;

    const dayScore =
      todoList.length > 0
        ? Math.round((completedCount / todoList.length) * 100)
        : 0;

    try {
      const response = await fetch(apiUrl("/logs"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          date: dateString,
          day_score: dayScore,
          summary: summary.join(", "),
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to save log.");
      }

      onDone();
      onClose();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Daily sadhana log"
        className="relative w-full max-w-md rounded-2xl border border-white/10 bg-[#171a23] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="mb-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-amber-500">
                Daily Journal
              </p>

              <h2 className="mt-1 text-xl font-semibold text-[#CDD6E0]">
                Log your Sadhana
              </h2>
            </div>

            <button
              onClick={onClose}
              className="rounded-full p-2 text-[#626A79] transition hover:bg-white/10 hover:text-white"
            >
              <X size={20} />
            </button>
          </div>

          {/* Date Toolbar */}
          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#252936] px-3 py-2">
            <button
              onClick={() => setOffset((prev) => prev - 1)}
              className="rounded-lg p-2 text-[#CDD6E0] transition hover:bg-white/10"
              aria-label="Previous day"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="flex items-center gap-2 text-center">
              <div>
                <p className="text-sm font-medium text-[#CDD6E0]">
                  {isToday ? "Today" : formattedDate}
                </p>

                <p className="text-[11px] text-[#626A79]">
                  {isToday ? formattedDate : ""}
                </p>
              </div>
            </div>

            <button
              onClick={() => setOffset((prev) => Math.min(0, prev + 1))}
              disabled={isToday}
              className="rounded-lg p-2 text-[#CDD6E0] transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-20"
              aria-label="Next day"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Progress */}
        <div className="mb-6">
          <div className="mb-2 flex justify-between text-xs text-[#626A79]">
            <span>
              {finished ? "Review complete" : "Your progress"}
            </span>

            <span>
              {index}/{todoList.length}
            </span>
          </div>

          <div className="h-1.5 overflow-hidden rounded-full bg-[#252936]">
            <div
              className="h-full rounded-full bg-amber-500 transition-all duration-300"
              style={{
                width: `${
                  todoList.length
                    ? (index / todoList.length) * 100
                    : 100
                }%`,
              }}
            />
          </div>
        </div>

        {!finished ? (
          <>
            {/* Swipe Instructions */}
            <p className="mb-5 text-center text-sm text-[#626A79]">
              Swipe right if completed, left if not.
            </p>

            {/* Swipe Card */}
            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="relative flex h-64 touch-pan-y select-none cursor-grab active:cursor-grabbing flex-col items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#252936] px-6 text-center"
              style={{
                transform: `translateX(${dragX}px) rotate(${dragX * 0.04}deg)`,
                transition: isDragging
                  ? "none"
                  : "transform 200ms ease, opacity 200ms ease",
                opacity: Math.max(0.5, 1 - Math.abs(dragX) / 500),
              }}
            >
              {dragX > 30 && (
                <div className="absolute left-4 top-4 rounded-lg border border-green-500 px-3 py-1 text-sm font-bold text-green-400">
                  COMPLETED
                </div>
              )}

              {dragX < -30 && (
                <div className="absolute right-4 top-4 rounded-lg border border-red-500 px-3 py-1 text-sm font-bold text-red-400">
                  NOT DONE
                </div>
              )}

              <span className="mb-4 text-xs uppercase tracking-widest text-[#626A79]">
                Sadhana {index + 1}
              </span>

              <h3 className="text-2xl font-semibold text-[#CDD6E0]">
                {currentItem?.name}
              </h3>

              <p className="mt-5 text-xs text-[#626A79]">
                Swipe to record your progress
              </p>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex items-center justify-between gap-4">
              <button
                onClick={() => handleSwipe(false)}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 py-3 text-sm font-medium text-red-400 transition hover:bg-red-500/20"
              >
                <ArrowLeft size={17} />
                Not Done
              </button>

              <button
                onClick={() => handleSwipe(true)}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-green-500/30 bg-green-500/10 py-3 text-sm font-medium text-green-400 transition hover:bg-green-500/20"
              >
                Done
                <ArrowRight size={17} />
              </button>
            </div>
          </>
        ) : (
          <>
            {/* Summary */}
            <div>
              <div className="mb-4 flex items-center gap-2">
                <Check className="text-amber-500" size={20} />

                <div>
                  <h3 className="text-lg font-semibold text-[#CDD6E0]">
                    Daily Summary
                  </h3>

                  <p className="text-xs text-[#626A79]">
                    {formattedDate}
                  </p>
                </div>
              </div>

              <div className="max-h-64 space-y-2 overflow-y-auto">
                {summary.map((item, i) => {
                  const completed = item.endsWith(" - completed");

                  return (
                    <div
                      key={i}
                      className="flex items-center justify-between rounded-lg bg-[#252936] px-4 py-3"
                    >
                      <span className="text-sm text-[#CDD6E0]">
                        {item.split(" - ")[0]}
                      </span>

                      <span
                        className={`text-xs font-medium ${
                          completed
                            ? "text-green-400"
                            : "text-red-400"
                        }`}
                      >
                        {completed ? "Completed" : "Not completed"}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Score */}
              <div className="mt-5 rounded-xl bg-[#252936] p-4 text-center">
                <p className="text-xs uppercase tracking-widest text-[#626A79]">
                  Daily Score
                </p>

                <p className="mt-1 text-3xl font-bold text-amber-500">
                  {todoList.length
                    ? Math.round(
                        (summary.filter((item) =>
                          item.endsWith(" - completed")
                        ).length /
                          todoList.length) *
                          100
                      )
                    : 0}
                  %
                </p>
              </div>
            </div>

            {error && (
              <p className="mt-4 text-sm text-red-400">
                {error}
              </p>
            )}

            {/* Log Button */}
            <button
              onClick={logToday}
              disabled={loading}
              className="mt-6 w-full rounded-xl bg-amber-500 py-3 font-semibold text-[#171a23] transition hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading
                ? "Saving..."
                : `Log ${isToday ? "Today" : selectedDate.toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}`}
            </button>
          </>
        )}
      </div>
    </div>
  );
}

