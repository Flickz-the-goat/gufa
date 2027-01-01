"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useLogs } from "@/lib/log_context";
import Fire from "./Fire";
import SacredGeometry from "./SacredGeometry";
import { tailIntro } from "./HomeIntro";
import styles from "./HomeScenery.module.css";

// Additional movement on top of ordinary document scrolling.
// Over the first 440px of scroll, the scenery retreats another 360px.
const DESCENT_SCROLL = 440;
const DESCENT_TRAVEL = 360;

export default function HomeScenery() {
  const { average_score, loading } = useLogs();
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();

  const sceneryY = useTransform(
    scrollY,
    [0, DESCENT_SCROLL],
    [0, -DESCENT_TRAVEL],
    { clamp: true },
  );

  const caveShade = useTransform(scrollY, [60, DESCENT_SCROLL], [0, 0.32], {
    clamp: true,
  });

  const progress = Number.isFinite(average_score)
    ? Math.min(100, Math.max(0, average_score))
    : 0;

  return (
    <div
      aria-hidden="true"
      className={`hero-sky @container pointer-events-none select-none ${styles.scene}`}
    >
      {/*
        The scroll transform lives outside the individual entrance layers.
        Moving the ridge and underground together keeps the seam invisible.
      */}
      <motion.div
        className={styles.descent}
        style={{
          y: reduceMotion ? 0 : sceneryY,
          // Overscan covers the entire page even at maximum upward travel.
          bottom: reduceMotion ? 0 : -DESCENT_TRAVEL,
        }}
      >
        <div className="relative isolate w-full shrink-0">
          <SacredGeometry />

          <div className="relative z-10">
            <Fire score={loading ? 100 : progress} />
          </div>
        </div>

        {/* Fill the remaining document, starting at the exact ridge color. */}
        <motion.div variants={tailIntro} className={styles.underground} />
      </motion.div>

      {/* Darken only the scenery as we descend, never the functional cards. */}
      <motion.div
        className={styles.caveShade}
        style={{ opacity: reduceMotion ? 0 : caveShade }}
      />
    </div>
  );
}
