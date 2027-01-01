"use client";

import { useState, useRef, useEffect } from "react";
import {
  X,
  Check,
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  Variants,
} from "framer-motion";

import { apiUrl } from "@/lib/api-url";
import { TodoList } from "@/lists/todo_list";

interface LogModalProps {
  todoList: TodoList;
  onClose: () => void;
  onDone: () => void;
  layoutId?: string;
}

const SWIPE_THRESHOLD = 100;

const cardVariants: Variants = {
  initial: {
    opacity: 0,
    scale: 0.95,
    y: 8,
  },

  visible: {
    opacity: 1,
    scale: 1,
    x: 0,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 24,
    },
  },

  exit: (direction: number) => ({
    x: direction * 350,
    opacity: 0,
    transition: {
      duration: 0.22,
      ease: "easeIn",
    },
  }),
};

interface SwipeCardProps {
  name: string;
  index: number;
  disabled: boolean;
  onSwipe: (completed: boolean) => void;
}

function SwipeCard({ name, index, disabled, onSwipe }: SwipeCardProps) {
  const x = useMotionValue(0);

  const rotate = useTransform(x, [-200, 0, 200], [-15, 0, 15]);

  const completedOpacity = useTransform(x, [0, 100], [0, 1]);
  const incompleteOpacity = useTransform(x, [-100, 0], [1, 0]);

  return (
    <motion.div
      variants={cardVariants}
      initial="initial"
      animate="visible"
      exit="exit"
      drag={disabled ? false : "x"}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.9}
      dragMomentum={false}
      onDragEnd={(_, info) => {
        if (info.offset.x > SWIPE_THRESHOLD) {
          onSwipe(true);
        } else if (info.offset.x < -SWIPE_THRESHOLD) {
          onSwipe(false);
        }
      }}
      style={{ x, rotate }}
      className="
        relative flex h-56 cursor-grab touch-pan-y select-none
        flex-col items-center justify-center overflow-hidden
        rounded-xl border border-border bg-secondary
        px-6 text-center active:cursor-grabbing
      "
    >
      {/* Swipe indicators */}
      <motion.span
        aria-hidden="true"
        style={{ opacity: completedOpacity }}
        className="
          absolute left-4 top-4 rounded-full border-2
          border-primary p-1
          text-primary
        "
      >
        <Check />
      </motion.span>

      <motion.span
        aria-hidden="true"
        style={{ opacity: incompleteOpacity }}
        className="
          absolute right-4 top-4 rounded-full border-2
          border-destructive p-1 
          text-destructive
        "
      >
        <X />
      </motion.span>

      <h3 className="text-3xl font-extrabold tracking-tight text-foreground">
        {name}
      </h3>
    </motion.div>
  );
}

export default function LogModal({
  todoList,
  onClose,
  onDone,
  layoutId,
}: LogModalProps) {
  const [offset, setOffset] = useState(0);
  const [summary, setSummary] = useState<string[]>([]);
  const [direction, setDirection] = useState(1);
  const [transitioning, setTransitioning] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const swipeLock = useRef(false);

  const index = summary.length;
  const finished = index >= todoList.length;
  const currentItem = todoList[index];

  const completedCount = summary.filter((item) =>
    item.endsWith(" - completed"),
  ).length;

  const dayScore = todoList.length
    ? Math.round((completedCount / todoList.length) * 100)
    : 0;

  const progress = todoList.length ? (index / todoList.length) * 100 : 100;

  const selectedDate = new Date();
  selectedDate.setDate(selectedDate.getDate() + offset);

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

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const handleSwipe = (completed: boolean) => {
    if (!currentItem || swipeLock.current) return;

    swipeLock.current = true;
    setTransitioning(true);
    setDirection(completed ? 1 : -1);

    setSummary((previous) => [
      ...previous,
      `${currentItem.name} - ${completed ? "completed" : "not completed"}`,
    ]);
  };

  const logToday = async () => {
    setLoading(true);
    setError("");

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
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      layoutRoot
      className="fixed inset-0 z-[60] grid place-items-center p-4"
    >
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-charcoal/50 backdrop-blur-sm"
        onClick={() => !loading && onClose()}
      />

      {/* Modal — opening controlled through layoutId */}
      <motion.div
        layoutId={layoutId}
        transition={{
          layout: {
            type: "spring",
            stiffness: 140,
            damping: 22,
          },
        }}
        role="dialog"
        aria-modal="true"
        aria-label="Daily Sadhana log"
        className="
          relative z-10 flex max-h-[85dvh] w-full max-w-md
          flex-col gap-5 overflow-y-auto rounded-2xl
          border border-border bg-background p-5 text-foreground
        "
      >
        {/* Header */}
        <div className="flex items-start justify-between">
          <h2 className="font-display text-4xl uppercase text-hero">
            Sadhana Log
          </h2>

          <motion.button
            type="button"
            whileHover={{ rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            disabled={loading}
            aria-label="Close modal"
            className="grid size-9 shrink-0 place-items-center rounded-full border border-border"
          >
            <X size={20} />
          </motion.button>
        </div>

        {/* Date selector */}
        <div className="flex items-center justify-between border-b border-border py-3">
          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={() => setOffset((prev) => prev - 1)}
            aria-label="Previous day"
            className="grid size-9 place-items-center rounded-full bg-secondary"
          >
            <ChevronLeft size={20} />
          </motion.button>

          <div className="text-center">
            <p className="text-sm font-bold">
              {isToday ? "Today" : formattedDate}
            </p>
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={() => setOffset((prev) => Math.min(0, prev + 1))}
            disabled={isToday}
            aria-label="Next day"
            className="grid size-9 place-items-center rounded-full bg-secondary disabled:opacity-30"
          >
            <ChevronRight size={20} />
          </motion.button>
        </div>

        {/* Progress */}
        {!finished && (
          <div className="h-1.5 overflow-hidden rounded-full bg-secondary">
            <motion.div
              initial={false}
              animate={{ width: `${progress}%` }}
              transition={{
                type: "spring",
                stiffness: 120,
                damping: 20,
              }}
              className="h-full rounded-full bg-hero"
            />
          </div>
        )}

        {/* Swipe card / summary transition */}
        <AnimatePresence
          initial={false}
          mode="wait"
          custom={direction}
          onExitComplete={() => {
            swipeLock.current = false;
            setTransitioning(false);
          }}
        >
          {!finished ? (
            <SwipeCard
              key={index}
              name={currentItem?.name ?? ""}
              index={index}
              disabled={transitioning}
              onSwipe={handleSwipe}
            />
          ) : (
            <motion.div
              key="summary"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col gap-4"
            >
              {/* Score */}
              <div className="pt-4 pb-2">
                <motion.p
                  initial={{ scale: 0.9 }}
                  animate={{ scale: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 220,
                    damping: 16,
                  }}
                  className="font-display text-8xl leading-none text-hero"
                >
                  {dayScore}%
                </motion.p>
              </div>

              {/* Summary entries */}
              <div className="max-h-48 overflow-y-auto">
                {summary.map((item, i) => {
                  const completed = item.endsWith(" - completed");

                  return (
                    <div
                      key={i}
                      className="flex items-center justify-between gap-3 border-b border-border py-3"
                    >
                      <span className="text-sm font-semibold">
                        {item.replace(/ - (completed|not completed)$/, "")}
                      </span>

                      {completed ? (
                        <Check
                          size={18}
                          className="shrink-0 text-foreground"
                          aria-label="Completed"
                        />
                      ) : (
                        <X
                          size={18}
                          className="shrink-0 text-destructive"
                          aria-label="Not completed"
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Actions */}
        {!finished ? (
          <div className="flex gap-3">
            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              disabled={transitioning}
              onClick={() => handleSwipe(false)}
              className="
                flex flex-1 items-center justify-center gap-2
                rounded-full border border-border bg-secondary
                py-3 text-sm font-bold disabled:opacity-50
              "
            >
              <ArrowLeft size={18} />
              Not Done
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              disabled={transitioning}
              onClick={() => handleSwipe(true)}
              className="
                flex flex-1 items-center justify-center gap-2
                rounded-full bg-primary py-3 text-sm
                font-bold text-primary-foreground
                disabled:opacity-50
              "
            >
              Done
              <ArrowRight size={18} />
            </motion.button>
          </div>
        ) : (
          <>
            {error && <p className="text-sm text-destructive">{error}</p>}

            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={logToday}
              disabled={loading}
              className="
                flex w-full items-center justify-between
                rounded-full bg-primary px-5 py-3
                font-bold text-primary-foreground
                disabled:opacity-50
              "
            >
              <span>
                {loading
                  ? "Saving..."
                  : `Log ${
                      isToday
                        ? "Today"
                        : selectedDate.toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                          })
                    }`}
              </span>

              <ArrowRight size={20} />
            </motion.button>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}
