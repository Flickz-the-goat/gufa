"use client";

import { useEffect, useState } from "react";
import { RefreshCw, Check, AlertCircle } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useLogs } from "@/lib/log_context";

type Feedback = "idle" | "success" | "error";

export default function RefreshLogsButton() {
  const { refetchLogs, loading } = useLogs();
  const reduceMotion = useReducedMotion();

  const [feedback, setFeedback] = useState<Feedback>("idle");

  useEffect(() => {
    if (feedback === "idle") return;

    const timeout = setTimeout(() => {
      setFeedback("idle");
    }, 1600);

    return () => clearTimeout(timeout);
  }, [feedback]);

  const handleRefresh = async () => {
    if (loading) return;

    setFeedback("idle");

    await refetchLogs();

    setFeedback("success");
  };

  const Icon = loading
    ? RefreshCw
    : feedback === "success"
      ? Check
      : feedback === "error"
        ? AlertCircle
        : RefreshCw;

  return (
    <motion.button
      type="button"
      onClick={() => void handleRefresh()}
      disabled={loading}
      aria-label={loading ? "Refreshing activity" : "Refresh activity"}
      aria-busy={loading}
      whileTap={
        reduceMotion || loading ? undefined : { scaleX: 1.06, scaleY: 0.9 }
      }
      className="
        grid size-11 shrink-0 place-items-center
        rounded-sm border border-border
        text-foreground
        transition-colors hover:bg-primary
        hover:text-primary-foreground
        disabled:cursor-wait
        focus-visible:ring-2 focus-visible:ring-ring
      "
    >
      <motion.span
        key={loading ? "loading" : feedback}
        initial={reduceMotion || loading ? false : { scale: 0.7 }}
        animate={{
          scale: 1,
          rotate: loading && !reduceMotion ? 360 : 0,
        }}
        transition={{
          scale: {
            type: "spring",
            stiffness: 450,
            damping: 18,
          },
          rotate:
            loading && !reduceMotion
              ? {
                  duration: 0.9,
                  repeat: Infinity,
                  ease: "linear",
                }
              : { duration: 0 },
        }}
      >
        <Icon size={21} strokeWidth={2.2} />
      </motion.span>

      <span className="sr-only" role="status">
        {loading
          ? "Refreshing activity"
          : feedback === "success"
            ? "Activity refreshed"
            : feedback === "error"
              ? "Unable to refresh activity"
              : ""}
      </span>
    </motion.button>
  );
}
