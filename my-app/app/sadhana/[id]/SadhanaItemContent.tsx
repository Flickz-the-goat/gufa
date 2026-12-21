"use client";
import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import Timer from "@/components/Timer";
import { sadhana_details } from "@/lists/sadhana_list";
import  {CompassWidget}  from "@/components/CompassWidget";
import { mini_sadhana_details } from "@/lists/mini_sadhana_list";
import YtPlayer from "@/components/YtPlayer";

export default function SadhanaItemPage() {
  const { id } = useParams<{ id: string }>();
  const [currentStep, setCurrentStep] = useState(0);
  const [bg, setBg] = useState<boolean>(false);

  let sadhana = sadhana_details[id];

  if(!sadhana){
    sadhana = mini_sadhana_details[id]
  }

  if (!sadhana) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-gray-400">
        Sadhana not found.
      </div>
    );
  }

  const totalSteps = sadhana.steps.length;
  const completed = currentStep >= totalSteps;
  const step = sadhana.steps[currentStep];

  const progress = totalSteps > 0
    ? (currentStep / totalSteps) * 100
    : 100;

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-8 px-4 py-6 max-h-full overflow-scroll">

      {/* Header */}
      <section className="space-y-3">
        <Link
          href="/sadhana"
          className="flex w-fit items-center gap-2 text-sm font-medium text-gray-400 transition-colors hover:text-white"
        >
          <ArrowLeft size={18} />
          Sadhana
        </Link>

        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-white">
            {sadhana.name}
          </h1>

          <p className="text-sm leading-relaxed text-gray-400">
            {sadhana.desc}
          </p>
        </div>
      </section>

      {/* Progress */}
      <section className="space-y-2">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-white">
            Progress
          </p>

          <p className="text-sm tabular-nums text-gray-400">
            {currentStep} / {totalSteps}
          </p>
        </div>

        <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-amber-500 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </section>

      {/* Completed */}
      {completed ? (
        <section className="flex flex-col items-center gap-5 rounded-3xl border border-white/10 bg-gray-800 px-6 py-12 text-center">

          <div className="flex size-16 items-center justify-center rounded-full bg-amber-500/15">
            <CheckCircle2 size={34} className="text-amber-500" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-white">
              Sadhana Complete
            </h2>

            <p className="text-sm text-gray-400">
              You have completed all {totalSteps} steps.
            </p>
          </div>

          <Link
            href="/sadhana"
            className="rounded-full bg-amber-500 px-6 py-3 font-semibold text-black transition-colors hover:bg-amber-400"
          >
            Return to Sadhana
          </Link>
        </section>
      ) : (

        /* Current step */
        <section
          key={currentStep}
          className={`overflow-hidden rounded-3xl border border-white/10 ${bg ? "bg-green-500/10" : "bg-gray-100/5"} transition-colors duration-200`}
        >
          {/* Step heading */}
          <div className="space-y-4 px-6 pt-4">
            <p className="w-fit rounded-full bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide text-gray-300">
              STEP {currentStep + 1} OF {totalSteps}
            </p>

            <h2 className="text-2xl font-bold text-white">
              {step.name}
            </h2>
          </div>

          {/* Step content */}
          <div className="space-y-6 px-6 py-2">

            <p className="whitespace-pre-line text-[15px] leading-7 text-gray-300">
              {step.action}
            </p>

            {step.timers != null && (
              <Timer minutes={step.timers} />
            )}

            {
              step.yt_link && (
                <YtPlayer yt_link={step.yt_link}/>
              )
            }

            {
              step.mantra && (
                <div className="whitespace-pre-line p-2 text-xl font-bold text-white bg-gray-900/40
                max-h-48 overflow-scroll
                ">
                  {step.mantra}
                </div>
              )
            }

            {step.count != null && (
              <div className="flex flex-col items-center gap-2 rounded-2xl bg-gray-900/40 px-6 py-7">
                <p className="text-5xl font-bold tabular-nums text-white">
                  {step.count}
                </p>

                <p className="text-xs font-semibold tracking-wide text-gray-400 uppercase">
                  Repetitions
                </p>
              </div>
            )}

            {step.compass && <CompassWidget target="W" setBg={setBg}/>}

          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between border-t border-white/10 px-6 py-4">

            <button
              type="button"
              disabled={currentStep === 0}
              onClick={() => setCurrentStep(prev => prev - 1)}
              className="flex size-12 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-25"
              aria-label="Previous step"
            >
              <ChevronLeft size={24} />
            </button>

            <button
              type="button"
              onClick={() => setCurrentStep(prev => prev + 1)}
              className="flex size-12 items-center justify-center rounded-full bg-amber-500 text-black transition-colors hover:bg-amber-400 active:scale-95"
              aria-label="Next step"
            >
              <ChevronRight size={24} />
            </button>

          </div>
        </section>
      )}

    </div>
  );
}
