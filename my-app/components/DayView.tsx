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
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-4 [&::-webkit-details-marker]:hidden">
        <div className="flex flex-col gap-1">
          <span className="text-md font-semibold uppercase tracking-widest">
            Daily Rhythm
          </span>

          <h2 className="text-2xl font-extrabold tracking-tight">
            {prakritiDetails.title}
          </h2>
        </div>

        <div className="flex shrink-0 items-center gap-3 border-l border-border pl-4">
          <Icon size={32} strokeWidth={1.5} />

          <span className="text-xl font-extrabold uppercase">
            {timePrakriti}
          </span>

          <ArrowRight
            size={24}
            className="transition-transform group-open:rotate-90"
          />
        </div>
      </summary>

      <div className="space-y-3 border-t border-border py-4">
        <p className="text-md text-muted-foreground">
          {prakritiDetails.description}
        </p>

        <p className="text-sm font-semibold">{prakritiDetails.to_do}</p>
      </div>
    </details>
  );
}
