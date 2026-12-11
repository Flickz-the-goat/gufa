"use client";

import { usePrakriti } from "@/lib/prakriti_context";
import SectionTitle from "./SectionTitle";

export default function DayView() {
  const { timePrakriti, prakritiDetails } = usePrakriti();

  return (
    <section className="flex flex-col gap-5">

      {/* Section heading */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <p className="text-xs font-semibold tracking-[0.15em] text-gray-400">
          DAILY RHYTHM
        </p>

       <SectionTitle text={timePrakriti.toUpperCase()}/>
      </div>

      {/* Main information */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">
          {prakritiDetails.title}
        </h1>

        <p className="text-base leading-relaxed text-gray-400 max-w-sm">
          {prakritiDetails.description}
        </p>
      </div>

      {/* Today's focus */}
      <div className="border-l-2 border-amber-600 pl-4 py-1 flex flex-col gap-2">
        <p className="text-xs font-semibold tracking-widest text-gray-400">
          FOCUS
        </p>

        <p className="text-lg font-semibold">
          {prakritiDetails.to_do}
        </p>
      </div>

    </section>
  );
}

