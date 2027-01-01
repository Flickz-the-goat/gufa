"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useTheme } from "next-themes";
import { motion, useAnimationControls, useReducedMotion } from "framer-motion";

export default function ThemeArtwork({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const { resolvedTheme } = useTheme();
  const previousTheme = useRef<string | undefined>(undefined);
  const controls = useAnimationControls();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!resolvedTheme) return;

    const changed =
      previousTheme.current !== undefined &&
      previousTheme.current !== resolvedTheme;

    previousTheme.current = resolvedTheme;

    if (!changed || reduceMotion) {
      controls.set({ opacity: 1, x: 0 });
      return;
    }

    controls.set({ opacity: 0.55, x: 6 });

    void controls.start({
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.45,
        ease: [0.22, 1, 0.36, 1],
      },
    });
  }, [resolvedTheme, controls, reduceMotion]);

  return (
    <motion.div
      className={className}
      aria-hidden="true"
      initial={false}
      animate={controls}
    >
      {children}
    </motion.div>
  );
}
