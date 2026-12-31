"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

/*
 * One shared timeline. The unique variant names prevent the Home entrance
 * from accidentally triggering existing DayView or Calendar animations.
 */
export const HOME_INTRO = {
  distant: 0.04,
  summit: 0.18,
  midground: 0.32,
  foreground: 0.46,
  near: 0.6,
  mountainDuration: 0.65,
  sun: 1.25,
  sunDuration: 0.65,
  geometry: 1.9,
  geometryDuration: 0.46,
  title: 2.36,
} as const;

export function riseFromBelow(
  offset: number,
  delay: number,
  duration: number = HOME_INTRO.mountainDuration,
): Variants {
  return {
    gufaIntroHidden: { y: offset },
    gufaIntroVisible: {
      y: 0,
      transition: {
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };
}

export const tailIntro: Variants = {
  gufaIntroHidden: { opacity: 0 },
  gufaIntroVisible: {
    opacity: 1,
    transition: {
      duration: 0.35,
      delay: HOME_INTRO.near + 0.3,
      ease: "easeOut",
    },
  },
};

export const geometryIntro: Variants = {
  gufaIntroHidden: { opacity: 0 },
  gufaIntroVisible: {
    opacity: 1,
    transition: {
      duration: HOME_INTRO.geometryDuration,
      delay: HOME_INTRO.geometry,
      ease: "easeOut",
    },
  },
};

export const titleIntro: Variants = {
  gufaIntroHidden: { y: "-115%", opacity: 0 },
  gufaIntroVisible: {
    y: ["-115%", "0%", "-4%", "0%"],
    opacity: 1,
    transition: {
      y: {
        duration: 0.72,
        delay: HOME_INTRO.title,
        times: [0, 0.6, 0.8, 1],
        ease: [[0.6, 0, 1, 0.5], "easeOut", "easeIn"],
      },
      opacity: {
        duration: 0.12,
        delay: HOME_INTRO.title,
      },
    },
  },
};

export default function HomeIntro({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      className="relative min-h-svh"
      initial={reduceMotion ? false : "gufaIntroHidden"}
      animate="gufaIntroVisible"
    >
      {children}
    </motion.section>
  );
}
