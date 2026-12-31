"use client";

import { useId, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import Timer from "@/components/Timer";
import { CompassWidget } from "@/components/CompassWidget";
import YtPlayer from "@/components/YtPlayer";

import { sadhana_details } from "@/lists/sadhana_list";
import { mini_sadhana_details } from "@/lists/mini_sadhana_list";

export default function SadhanaContent() {
  const { id } = useParams<{ id: string }>();

  const [currentStep, setCurrentStep] = useState(0);
  const [bg, setBg] = useState(false);
  const [descriptionOpen, setDescriptionOpen] = useState(false);

  const descriptionId = useId();
  const reduceMotion = useReducedMotion();

  const sadhana = sadhana_details[id] ?? mini_sadhana_details[id];

  if (!sadhana) {
    return (
      <div className="grid  place-items-center text-muted-foreground">
        Sadhana not found.
      </div>
    );
  }

  const totalSteps = sadhana.steps.length;
  const step = sadhana.steps[currentStep];
  const progress = totalSteps ? (currentStep / totalSteps) * 100 : 100;

  const changeStep = (direction: number) => {
    setBg(false);
    setDescriptionOpen(false);
    setCurrentStep((previous) =>
      Math.min(totalSteps, Math.max(0, previous + direction)),
    );
  };

  const hasDescription = Boolean(step && (step.action || sadhana.desc));

  return (
    <section className="@container mx-auto flex w-full max-w-xl flex-col gap-5 pt-4 px-3">
      {/* Compact practice header */}
      <header className="flex min-h-11 items-center gap-3">
        <Link
          href="/sadhana"
          aria-label="Back to Sadhanas"
          className="flex min-h-11 shrink-0 items-center gap-2 text-sm font-bold"
        >
          <ArrowLeft size={20} />
          Sadhana
        </Link>

        <span aria-hidden="true" className="h-6 w-px shrink-0 bg-border" />

        <h1 className="min-w-0 flex-1 font-display text-[clamp(1rem,4.8cqw,1.75rem)] uppercase leading-tight tracking-tight text-hero [overflow-wrap:anywhere]">
          {sadhana.name}
        </h1>
      </header>

      {/* Square segmented progress */}
      <div
        role="progressbar"
        aria-label="Sadhana progress"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuetext={currentStep + " of " + totalSteps + " steps completed"}
        className="flex items-center gap-3"
      >
        <span className="shrink-0 font-display text-xl leading-none tabular-nums">
          {currentStep}/{totalSteps}
        </span>

        <div aria-hidden="true" className="flex flex-1 items-center gap-1">
          {Array.from({ length: Math.max(1, totalSteps) }, (_, index) => (
            <span
              key={index}
              className={
                "h-2.5 min-w-0 flex-1 transition-colors duration-200 " +
                (progress === 100 || index < currentStep
                  ? "bg-hero"
                  : "bg-foreground/20")
              }
            />
          ))}
        </div>
      </div>

      {!step ? (
        /* Completion */
        <section className="flex flex-col justify-center gap-4 py-4">
          <div className="flex min-h-56 flex-col items-center justify-center gap-5 py-8 text-center text-hero">
            <Check size={64} strokeWidth={2} />

            <h2 className="font-display text-[clamp(2.5rem,13cqw,5rem)] uppercase leading-[0.95] tracking-tight">
              Sadhana Complete
            </h2>
          </div>

          <Link
            href="/sadhana"
            className="flex min-h-14 items-center justify-center gap-3 rounded-sm bg-primary px-5 font-bold text-primary-foreground transition-transform active:scale-[0.97]"
          >
            <ArrowLeft size={22} />
            Sadhana
          </Link>
        </section>
      ) : (
        <>
          <section key={currentStep} className="flex min-w-0 flex-col gap-4">
            {/* Tap the step title to reveal instructions */}
            <header>
              <h2 className="font-display text-[clamp(2.5rem,13cqw,5rem)] uppercase leading-none tracking-tight text-hero">
                {hasDescription ? (
                  <button
                    type="button"
                    aria-label={
                      step.name +
                      (descriptionOpen
                        ? ": hide instructions"
                        : ": show instructions")
                    }
                    aria-expanded={descriptionOpen}
                    aria-controls={descriptionId}
                    onClick={() => setDescriptionOpen((previous) => !previous)}
                    className="flex min-h-12 w-full items-center justify-between gap-3 text-left rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span className="min-w-0 [overflow-wrap:anywhere]">
                      {step.name}
                    </span>

                    <ChevronDown
                      aria-hidden="true"
                      size={28}
                      strokeWidth={2.5}
                      className={
                        "shrink-0 transition-transform duration-200 motion-reduce:transition-none " +
                        (descriptionOpen ? "rotate-180" : "rotate-0")
                      }
                    />
                  </button>
                ) : (
                  <span className="[overflow-wrap:anywhere]">{step.name}</span>
                )}
              </h2>

              <div id={descriptionId}>
                <AnimatePresence initial={false}>
                  {descriptionOpen && hasDescription && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      transition={{
                        duration: reduceMotion ? 0 : 0.28,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="overflow-hidden"
                    >
                      <div className="mt-3 space-y-2 border-l-2 border-hero py-2 pl-4">
                        {sadhana.desc && sadhana.desc !== step.action && (
                          <p className="text-sm font-semibold text-muted-foreground">
                            {sadhana.desc}
                          </p>
                        )}

                        {step.action && (
                          <p className="whitespace-pre-line text-base font-semibold leading-relaxed [overflow-wrap:anywhere]">
                            {step.action}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </header>

            {/* Compass: an open instrument in the active theme */}
            {step.compass && (
              <div
                className={
                  "w-full border-t py-5 transition-colors duration-200 " +
                  (bg ? "border-hero" : "border-border")
                }
              >
                <CompassWidget
                  target="W"
                  setBg={setBg}
                  className="!p-0 max-w-72"
                />
              </div>
            )}

            {/* Mantra and repetition counter */}
            {(step.mantra || step.count != null) && (
              <div className="flex flex-col gap-5 border-y border-border py-5">
                {step.mantra && (
                  <p className="whitespace-pre-line text-[clamp(1.25rem,6cqw,2.25rem)] font-extrabold leading-[1.2] tracking-tight [overflow-wrap:anywhere]">
                    {step.mantra}
                  </p>
                )}

                {step.mantra && step.count != null && (
                  <div aria-hidden="true" className="h-px bg-border" />
                )}

                {step.count != null && (
                  <div className="flex flex-col items-center justify-center gap-4 py-6">
                    <span
                      className="font-display leading-[1.05] tracking-normal text-hero tabular-nums"
                      style={{
                        fontSize:
                          "clamp(4rem, " +
                          Math.min(44, 112 / String(step.count).length) +
                          "cqw, 12rem)",
                      }}
                    >
                      {step.count}
                    </span>

                    <span className="font-display text-xl uppercase tracking-wide">
                      Repetitions
                    </span>
                  </div>
                )}
              </div>
            )}

            {/* Timer: integrated into the active theme */}
            {step.timers != null && (
              <div className="border-y border-border py-3">
                <Timer minutes={step.timers} />
              </div>
            )}

            {/* Video: leave sizing and playback to the existing player */}
            {step.yt_link && (
              <div className="w-full overflow-hidden rounded-sm bg-[#141210]">
                <YtPlayer yt_link={step.yt_link} />
              </div>
            )}
          </section>

          {/* Persistent icon-only step controls */}
          <footer className=" z-20 flex items-center justify-between gap-3 border-t border-border bg-background pt-3 pb-[calc(0.5rem+env(safe-area-inset-bottom))]">
            <button
              type="button"
              disabled={currentStep === 0}
              onClick={() => changeStep(-1)}
              aria-label="Previous step"
              className="grid size-14 place-items-center rounded-sm border border-border transition-transform active:scale-[0.96] focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-30 motion-reduce:transition-none"
            >
              <ArrowLeft size={26} strokeWidth={2.3} />
            </button>

            <button
              type="button"
              onClick={() => changeStep(1)}
              aria-label={
                currentStep === totalSteps - 1 ? "Finish sadhana" : "Next step"
              }
              className="grid h-14 w-24 place-items-center rounded-sm bg-primary text-primary-foreground transition-transform active:scale-[0.96] focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
            >
              {currentStep === totalSteps - 1 ? (
                <Check size={28} strokeWidth={2.5} />
              ) : (
                <ArrowRight size={26} strokeWidth={2.5} />
              )}
            </button>
          </footer>
        </>
      )}
    </section>
  );
}
