"use client";

import { useId, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import Timer from "@/components/Timer";
import { CompassWidget } from "@/components/CompassWidget";
import YtPlayer from "@/components/YtPlayer";

import { sadhana_details } from "@/lists/sadhana_list";
import { mini_sadhana_details } from "@/lists/mini_sadhana_list";

function getTitleLines(name: string, video: boolean) {
  const words = name.trim().split(/\s+/);

  if (video && words.length === 2) return words;

  const lines: string[] = [];
  for (const word of words) {
    const last = lines[lines.length - 1];

    if (last && (last + " " + word).length <= 16) {
      lines[lines.length - 1] = last + " " + word;
    } else {
      lines.push(word);
    }
  }

  return lines;
}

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
      <div className="grid min-h-[60vh] place-items-center text-muted-foreground">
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
    setCurrentStep((prev) =>
      Math.min(totalSteps, Math.max(0, prev + direction)),
    );
  };

  const titleLines = step
    ? getTitleLines(step.name, Boolean(step.yt_link))
    : [];

  const longestLine = Math.max(1, ...titleLines.map((line) => line.length));
  const titleSize = Math.min(29, 185 / longestLine);

  const hasText = Boolean(step?.mantra);
  const hasAccessory = Boolean(step?.compass || step?.count != null);
  const splitLayout = hasText && hasAccessory;

  const stepHeading = (
    <>
      <span className="mb-2 flex w-full items-center justify-between gap-3 text-xs font-extrabold uppercase tracking-[0.18em]">
        Step {currentStep + 1} of {totalSteps}
        {step?.action && (
          <ChevronDown
            aria-hidden="true"
            size={22}
            className={
              "shrink-0 transition-transform duration-200 motion-reduce:transition-none " +
              (descriptionOpen ? "rotate-180" : "rotate-0")
            }
          />
        )}
      </span>

      <span
        className="block font-display uppercase leading-[0.9] tracking-tight text-hero"
        style={{
          fontSize: "clamp(1.25rem, " + titleSize + "cqw, 10rem)",
          paddingBottom: titleLines.length * 0.27 + "em",
        }}
      >
        <span className="block origin-top scale-y-[1.3] whitespace-pre-line [overflow-wrap:anywhere]">
          {titleLines.join("\n")}
        </span>
      </span>
    </>
  );

  return (
    <div className="@container mx-auto flex w-full max-w-xl flex-col gap-5 py-4">
      {/* Header */}
      <section className="space-y-2">
        <div className="flex items-center gap-3">
          <Link
            href="/sadhana"
            className="flex shrink-0 items-center gap-2 text-sm font-bold"
          >
            <ArrowLeft size={18} />
            Sadhana
          </Link>

          <span className="h-px flex-1 bg-foreground/40" />
        </div>

        <h1 className="text-4xl font-extrabold leading-none tracking-tight">
          {sadhana.name}
        </h1>

        {sadhana.desc && (
          <p className="text-sm font-semibold leading-snug">{sadhana.desc}</p>
        )}
      </section>

      {/* Segmented progress */}
      <div
        role="progressbar"
        aria-label="Sadhana progress"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuetext={currentStep + " of " + totalSteps + " steps completed"}
        className="flex items-center gap-4"
      >
        <span className="shrink-0 text-lg font-extrabold tabular-nums">
          {currentStep}/{totalSteps}
        </span>

        <div aria-hidden="true" className="flex flex-1 items-center gap-1.5">
          {Array.from({ length: Math.max(1, totalSteps) }, (_, index) => (
            <span
              key={index}
              className={
                "h-2 flex-1 rounded-full transition-colors duration-300 " +
                (progress === 100 || index < currentStep
                  ? "bg-hero"
                  : "bg-secondary")
              }
            />
          ))}
        </div>
      </div>

      {!step ? (
        /* Completion */
        <section className="flex flex-col items-center gap-5 py-10 text-center">
          <CheckCircle2 size={60} strokeWidth={1.5} className="text-hero" />

          <h2 className="font-display text-hero text-[clamp(3rem,16cqw,6rem)] uppercase leading-[0.95]">
            Sadhana Complete
          </h2>

          <p className="text-sm text-muted-foreground">
            You have completed all {totalSteps} steps.
          </p>

          <Link
            href="/sadhana"
            className="flex items-center justify-center gap-3 rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground transition-transform active:scale-95"
          >
            <ArrowLeft size={18} />
            Return to Sadhana
          </Link>
        </section>
      ) : (
        <section key={currentStep} className="flex min-w-0 flex-col gap-5">
          {/* Oversized, expandable editorial step heading */}
          <header>
            <h2>
              {step.action ? (
                <button
                  type="button"
                  aria-expanded={descriptionOpen}
                  aria-controls={descriptionId}
                  onClick={() => setDescriptionOpen((previous) => !previous)}
                  className="block w-full rounded-sm text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {stepHeading}
                </button>
              ) : (
                stepHeading
              )}
            </h2>

            <div id={descriptionId}>
              <AnimatePresence initial={false}>
                {descriptionOpen && step.action && (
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
                    <p className="border-l-2 border-hero pl-4 py-2 whitespace-pre-line text-[clamp(1.125rem,5.6cqw,1.75rem)] font-bold leading-snug tracking-tight [overflow-wrap:anywhere]">
                      {step.action}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </header>

          {/* Mantra + compass or repetitions */}
          {(hasText || hasAccessory) && (
            <div
              className={
                splitLayout
                  ? "grid grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] items-start gap-3"
                  : "flex flex-col gap-5"
              }
            >
              {hasText && (
                <div className="min-w-0 space-y-3">
                  {step.mantra && (
                    <p className="whitespace-pre-line text-[clamp(1.125rem,5.6cqw,1.75rem)] font-bold leading-[1.25] tracking-tight [overflow-wrap:anywhere]">
                      {step.mantra}
                    </p>
                  )}
                </div>
              )}

              {hasAccessory && (
                <div className="flex min-w-0 flex-col items-center gap-4">
                  {step.count != null && (
                    <div className="flex flex-col items-center gap-2">
                      <p
                        className="font-display text-hero leading-[0.85] tabular-nums"
                        style={{
                          fontSize:
                            "clamp(2rem, " +
                            Math.min(25, 72 / String(step.count).length) +
                            "cqw, 9rem)",
                        }}
                      >
                        {step.count}
                      </p>

                      <p className="text-[10px] font-extrabold uppercase tracking-[0.14em]">
                        Repetitions
                      </p>
                    </div>
                  )}

                  {step.compass && (
                    <div
                      className={
                        "w-full rounded-2xl transition-colors duration-300 " +
                        (bg ? "bg-hero/5" : "bg-transparent")
                      }
                    >
                      <CompassWidget
                        target="W"
                        setBg={setBg}
                        className="!p-0"
                      />
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {step.timers != null && <Timer minutes={step.timers} />}

          {step.yt_link && (
            <div className="overflow-hidden rounded-2xl">
              <YtPlayer yt_link={step.yt_link} />
            </div>
          )}

          {/* Step controls */}
          <div className="flex justify-between items-center gap-3 border-t border-border pt-4">
            <button
              type="button"
              disabled={currentStep === 0}
              onClick={() => changeStep(-1)}
              aria-label="Previous step"
              className="p-4 rounded-full border border-border text-sm font-bold transition-transform active:scale-95 disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ArrowLeft size={20} />
            </button>

            <button
              type="button"
              onClick={() => changeStep(1)}
              aria-label={
                currentStep === totalSteps - 1 ? "Finish sadhana" : "Next step"
              }
              className="rounded-full bg-primary p-4 text-sm font-bold text-primary-foreground transition-transform active:scale-95"
            >
              <ArrowRight size={20} />
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
