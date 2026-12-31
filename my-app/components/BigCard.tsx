"use client";

import { useState, useEffect } from "react";
import {
  motion,
  animate,
  useMotionValue,
  useTransform,
  useReducedMotion,
  AnimatePresence,
  LayoutGroup,
  type Variants,
} from "framer-motion";

import { useLogs } from "@/lib/log_context";
import Fire from "./Fire";
import { CtaCard } from "@/components/CtaCard";
import LogModal from "./LogModal";
import { todo_list } from "@/lists/todo_list";
import { getHinduTithi, TithiType } from "@/lib/tithi";

const sweepStart = "polygon(105% 0%, 143% 0%, 223% 100%, 185% 100%)";

const sweepEnd = "polygon(-123% 0%, -85% 0%, -5% 100%, -43% 100%)";

const sweepVariants: Variants = {
  hidden: {
    clipPath: sweepStart,
    transition: { duration: 0 },
  },

  visible: (delay: number) => ({
    clipPath: [sweepStart, sweepEnd],
    transition: {
      duration: 1.5,
      delay,
      ease: [0.4, 0, 0.2, 1],
    },
  }),
};

export default function BigCard() {
  const { average_score, loading, error } = useLogs();

  const [tithi, setTithi] = useState<TithiType>();
  const [showLog, setShowLog] = useState(false);
  const [disabled, setDisabled] = useState(false);

  const reduceMotion = useReducedMotion();

  const progress = Number.isFinite(average_score)
    ? Math.min(100, Math.max(0, average_score))
    : 0;

  // Shared animated score
  const animatedScore = useMotionValue(0);

  const displayScore = useTransform(
    animatedScore,
    (value) => `${Math.round(value)}%`,
  );

  const progressWidth = useTransform(animatedScore, (value) => `${value}%`);

  useEffect(() => {
    setTithi(getHinduTithi());
  }, []);
  const loadingScore = useMotionValue(0);

  const displayLoadingScore = useTransform(
    loadingScore,
    (value) => `${Math.round(value)}%`,
  );

  useEffect(() => {
    if (!loading || reduceMotion || error) return;

    loadingScore.set(0);

    const animation = animate(loadingScore, 100, {
      duration: 0.8,
      ease: "linear",
      repeat: Infinity,
      repeatType: "reverse",
    });

    return () => animation.stop();
  }, [loading, loadingScore, reduceMotion, error]);

  useEffect(() => {
    if (loading || error) return;

    if (reduceMotion) {
      animatedScore.set(progress);
      return;
    }

    const animation = animate(animatedScore, progress, {
      duration: 1.2,
      ease: [0.16, 1, 0.3, 1],
    });

    return () => animation.stop();
  }, [progress, loading, error, animatedScore, reduceMotion]);

  return (
    <LayoutGroup id="tapasya">
      <section className="@container flex flex-col gap-6">
        {/* Hero */}
        <div className="relative isolate overflow-hidden pt-2 pb-16">
          <motion.h1
            aria-label="Tapasya"
            className="
            relative font-display text-hero
            text-[clamp(6rem,40cqw,12rem)]
            leading-[0.9] tracking-tight
            origin-top scale-y-[1.5] mb-[0.36em]
            font-extrabold
          "
            initial="hidden"
            animate="hidden"
            whileInView={reduceMotion ? undefined : "visible"}
            viewport={{ once: false, amount: 0.3 }}
          >
            {/* Original text */}
            <span className="block">TAPAS</span>
            <span className="block">YA</span>

            {!reduceMotion &&
              [1.5, 2.1].map((delay, index) => (
                <motion.span
                  key={index}
                  aria-hidden="true"
                  custom={delay}
                  variants={sweepVariants}
                  className="
                  pointer-events-none absolute inset-0
                  text-primary dark:text-charcoal
                  select-none
                "
                >
                  <span className="block">TAPAS</span>
                  <span className="block">YA</span>
                </motion.span>
              ))}
          </motion.h1>

          {/* Fire artwork */}
          <motion.div
            className="
              absolute -bottom-3 -right-8 z-10
              w-[85%] origin-bottom
            "
            initial={reduceMotion ? false : { y: "-260%", rotate: 0 }}
            animate={
              reduceMotion
                ? { y: "0%", rotate: 0 }
                : {
                    y: ["-260%", "0%", "-14%", "0%"],
                    rotate: [0, 0, 7, 0],
                  }
            }
            transition={{
              duration: reduceMotion ? 0 : 0.9,
              times: [0, 0.3, 0.9, 1],
              ease: [
                "easeIn", // Accelerate downward
                "easeOut", // Bounce upward and tilt right
                "easeIn", // Return to resting position
              ],
            }}
          >
            <Fire score={loading ? 100 : progress} />
          </motion.div>
        </div>
        {/* Progress and action */}
        <div className="grid grid-cols-[1.5fr_1fr] items-end gap-4">
          <div className="flex flex-col gap-1">
            {/* Tithi */}
            <span
              className={`text-sm font-extrabold ${
                tithi?.tithiName === "Saptami" ||
                tithi?.tithiName === "Chaturdashi"
                  ? "text-foreground"
                  : "text-foreground"
              }`}
            >
              {tithi?.fullName}
            </span>

            {/* Animated score */}
            <div className="text-6xl font-extrabold leading-none tracking-tighter tabular-nums">
              {error ? (
                <span className="text-muted-foreground">—%</span>
              ) : loading ? (
                <span role="status">
                  <span className="sr-only">Loading score</span>

                  <motion.span
                    aria-hidden="true"
                    className="text-muted-foreground"
                  >
                    {reduceMotion ? "—%" : displayLoadingScore}
                  </motion.span>
                </span>
              ) : (
                <motion.span>{displayScore}</motion.span>
              )}
            </div>

            {/* Animated progress bar */}
            <div
              role="progressbar"
              aria-label="Tapasya progress"
              aria-valuenow={loading || error ? undefined : progress}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-busy={loading}
              className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-secondary"
            >
              <motion.div
                style={{ width: progressWidth }}
                className="h-full rounded-full bg-hero"
              />
            </div>
          </div>

          {/* CTA */}
          <div className="flex h-full items-center">
            <CtaCard
              layoutId="feed-the-fire"
              onClick={() => setShowLog(true)}
              disabled={disabled}
              open={showLog}
            />
          </div>
        </div>
      </section>

      {/* Journal modal */}
      <AnimatePresence>
        {showLog && (
          <LogModal
            layoutId="feed-the-fire"
            todoList={todo_list}
            onClose={() => setShowLog(false)}
            onDone={() => setDisabled(true)}
          />
        )}
      </AnimatePresence>
    </LayoutGroup>
  );
}
