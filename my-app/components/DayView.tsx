"use client";

import { usePrakriti } from "@/lib/prakriti_context";
import { Wind, Flame, Droplets, ArrowRight } from "lucide-react";

export default function DayView() {
  const { timePrakriti, prakritiDetails } = usePrakriti();

  const prakriti = timePrakriti.toLowerCase();

  const Icon = prakriti.startsWith("vata")
    ? Wind
    : prakriti.startsWith("pitta")
      ? Flame
      : Droplets;

  return (
    <details className="group border-y border-border">
      <summary
        className="
          flex cursor-pointer list-none items-center
          justify-between gap-3 py-4
          [&::-webkit-details-marker]:hidden
        "
      >
        <div className="flex min-w-0 flex-col gap-1">
          <span className="text-xs font-bold uppercase tracking-[0.15em]">
            Daily Rhythm
          </span>

          <h2
            className="
              font-display uppercase
              text-[clamp(1.5rem,6cqw,2.5rem)]
              leading-none tracking-tight
            "
          >
            {prakritiDetails.title}
          </h2>
        </div>

        <div
          className="
            flex shrink-0 items-center gap-2
            border-l border-border pl-3
          "
        >
          <Icon size={26} strokeWidth={1.8} />

          <span className="font-display text-lg uppercase">{timePrakriti}</span>

          <ArrowRight
            size={20}
            strokeWidth={2.5}
            className="
              transition-transform duration-300
              group-open:rotate-90
              motion-reduce:transition-none
            "
          />
        </div>
      </summary>

      <div className="space-y-3 border-t border-border py-4">
        <p className="text-sm leading-relaxed text-muted-foreground">
          {prakritiDetails.description}
        </p>

        <p className="border-l-2 border-foreground pl-3 text-base font-bold">
          {prakritiDetails.to_do}
        </p>
      </div>
    </details>
  );
}
