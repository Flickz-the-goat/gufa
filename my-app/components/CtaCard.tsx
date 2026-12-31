"use client";

import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

interface CtaCardProps {
  layoutId?: string;
  onClick: () => void;
  disabled?: boolean;
  open?: boolean;
}

export function CtaCard({ layoutId, onClick, disabled, open }: CtaCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.button
      type="button"
      layoutId={layoutId}
      onClick={onClick}
      disabled={disabled}
      aria-haspopup="dialog"
      aria-expanded={open}
      initial="rest"
      animate="rest"
      whileHover={disabled || reduceMotion ? undefined : "hover"}
      whileTap={disabled || reduceMotion ? undefined : "press"}
      variants={{
        rest: { scale: 1 },
        hover: { scale: 1.02 },
        press: { scaleX: 1.02, scaleY: 0.94 },
      }}
      transition={{
        layout: {
          type: "spring",
          stiffness: 140,
          damping: 22,
        },
        type: "spring",
        stiffness: 400,
        damping: 22,
      }}
      className="
        flex min-h-14 w-full items-center justify-between
        gap-2 rounded-sm bg-primary px-3 py-3
        text-primary-foreground text-left
        disabled:cursor-not-allowed disabled:opacity-50
        focus-visible:outline-none focus-visible:ring-2
        focus-visible:ring-ring
      "
    >
      <span
        className="
          font-display uppercase
          text-lg leading-none tracking-wide
        "
      >
        Feed the fire
      </span>

      <motion.span
        className="shrink-0"
        variants={{
          rest: { x: 0 },
          hover: { x: 3 },
          press: { x: 5 },
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 20,
        }}
      >
        <ArrowRight size={24} strokeWidth={2.5} />
      </motion.span>
    </motion.button>
  );
}
