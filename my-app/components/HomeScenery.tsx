"use client";

import { motion } from "framer-motion";
import { useLogs } from "@/lib/log_context";
import Fire from "./Fire";
import SacredGeometry from "./SacredGeometry";
import { tailIntro } from "./HomeIntro";

export default function HomeScenery() {
  const { average_score, loading } = useLogs();

  const progress = Number.isFinite(average_score)
    ? Math.min(100, Math.max(0, average_score))
    : 0;

  return (
    <div
      aria-hidden="true"
      className="hero-sky @container pointer-events-none fixed inset-y-0 left-1/2 z-0 w-full max-w-lg -translate-x-1/2 select-none"
    >
      {/*
        The main peak is at y=177 in Fire's 800-unit-wide SVG.
        Offset the artwork by 177/800 of the backdrop container width
        to keep the summit around 46% down the screen.
      */}
      <div
        className="absolute inset-x-0"
        style={{ top: "calc(46svh - 22.125cqw)" }}
      >
        <div className="relative isolate w-full">
          <SacredGeometry />

          <div className="relative z-10">
            <Fire score={loading ? 100 : progress} />
          </div>
        </div>

        {/* Continue the closest ridge to the bottom of tall screens. */}
        <motion.div
          variants={tailIntro}
          className="-mt-px h-svh w-full"
          style={{ backgroundColor: "var(--mountain-near, #201d1c)" }}
        />
      </div>
    </div>
  );
}
