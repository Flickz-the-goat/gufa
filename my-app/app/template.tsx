"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function Template({ children }: { children: React.ReactNode }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="relative w-full"
      style={{ transformOrigin: "50% 15vh" }}
      initial={
        reduceMotion
          ? false
          : {
              scaleX: 1.18,
              scaleY: 1.18,
            }
      }
      animate={
        reduceMotion
          ? { scaleX: 1, scaleY: 1 }
          : {
              scaleX: [1.18, 0.98, 1.015, 1],
              scaleY: [1.18, 0.95, 1.01, 1],
              transitionEnd: {
                transform: "none",
              },
            }
      }
      transition={{
        duration: 0.6,
        times: [0, 0.38, 0.68, 1],
        ease: ["easeIn", "easeOut", "easeOut"],
      }}
    >
      {children}
    </motion.div>
  );
}
