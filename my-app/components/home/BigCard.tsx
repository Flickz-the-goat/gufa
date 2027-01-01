"use client";

import { useEffect, useState } from "react";
import {
  motion,
  animate,
  useMotionValue,
  useTransform,
  useReducedMotion,
  AnimatePresence,
  LayoutGroup,
} from "framer-motion";

import { useLogs } from "@/lib/log_context";
import { CtaCard } from "./CtaCard";
import LogModal from "@/components/logs/LogModal";
import { dailyTodos } from "@/lists/daily-todos";
import { getHinduTithi, type TithiType } from "@/lib/tithi";
import { titleIntro } from "./HomeIntro";
import TapasyaWordmark from "./TapasyaWordmark";

export default function BigCard() {
  const { average_score, loading, error } = useLogs();

  const [tithi, setTithi] = useState<TithiType>();
  const [showLog, setShowLog] = useState(false);
  const [disabled, setDisabled] = useState(false);

  const reduceMotion = useReducedMotion();

  const progress = Number.isFinite(average_score)
    ? Math.min(100, Math.max(0, average_score))
    : 0;

  // Shared animation for the score and progress bar.
  const animatedScore = useMotionValue(0);
  const displayScore = useTransform(
    animatedScore,
    (value) => `${Math.round(value)}%`,
  );
  const progressWidth = useTransform(animatedScore, (value) => `${value}%`);

  const loadingScore = useMotionValue(0);
  const displayLoadingScore = useTransform(
    loadingScore,
    (value) => `${Math.round(value)}%`,
  );

  useEffect(() => {
    setTithi(getHinduTithi());
  }, []);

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
      <section className="@container flex flex-col gap-4">
        {/*
          The fixed scenery lives in HomeScenery.
          This transparent header creates the initial open space
          around the summit and scrolls normally with the page.
        */}
        <header className="relative min-h-[53svh] overflow-hidden pt-3">
          <motion.h1
            data-layer="tapasya-title"
            aria-label="Tapasya"
            className="
              relative mx-auto w-full origin-top
              text-[color:var(--gufa-hero-title)]
            "
            variants={titleIntro}
          >
            <TapasyaWordmark />
          </motion.h1>
        </header>

        {/* The first functional card; scrolls over the stationary mountains. */}
        <div
          data-layer="tapasya-card"
          className="
            gufa-glass grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]
            items-center gap-3 p-4 sm:gap-5 sm:p-5
          "
        >
          <div className="flex min-w-0 flex-col gap-1">
            <span className="text-sm font-bold leading-tight">
              {tithi?.fullName}
            </span>

            <div
              className="
              font-extrabold leading-none tracking-tighter tabular-nums
              text-[clamp(2.45rem,11cqw,4rem)]
            "
            >
              {error ? (
                <span className="opacity-60">—%</span>
              ) : loading ? (
                <span role="status">
                  <span className="sr-only">Loading score</span>
                  <motion.span aria-hidden="true" className="opacity-60">
                    {reduceMotion ? "—%" : displayLoadingScore}
                  </motion.span>
                </span>
              ) : (
                <motion.span>{displayScore}</motion.span>
              )}
            </div>

            <span className="text-sm font-medium opacity-80">
              Tapasya score
            </span>

            <div
              role="progressbar"
              aria-label="Tapasya progress"
              aria-valuenow={loading || error ? undefined : progress}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-busy={loading}
              className="relative mt-2 h-1.5 w-full overflow-hidden rounded-full"
            >
              <div
                aria-hidden
                className="absolute inset-0 bg-current opacity-15"
              />
              <motion.div
                style={{ width: progressWidth }}
                className="relative h-full rounded-full bg-current"
              />
            </div>
          </div>

          <div className="flex min-w-0 items-center self-stretch">
            <CtaCard
              layoutId="feed-the-fire"
              onClick={() => setShowLog(true)}
              disabled={disabled}
              open={showLog}
            />
          </div>
        </div>
      </section>

      {/* Existing modal and shared layout animation remain intact. */}
      <AnimatePresence>
        {showLog && (
          <LogModal
            layoutId="feed-the-fire"
            todoList={dailyTodos}
            onClose={() => setShowLog(false)}
            onDone={() => setDisabled(true)}
          />
        )}
      </AnimatePresence>
    </LayoutGroup>
  );
}
