"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

interface CtaCardProps {
  layoutId?: string;
  onClick: () => void;
  disabled?: boolean;
  open?: boolean;
}

export function CtaCard({ layoutId, onClick, disabled, open }: CtaCardProps) {
  return (
    <motion.button
      type="button"
      layoutId={layoutId}
      onClick={onClick}
      disabled={disabled}
      aria-haspopup="dialog"
      aria-expanded={open}
      whileHover={disabled ? undefined : { scale: 1.04 }}
      whileTap={disabled ? undefined : { scale: 0.94 }}
      transition={{
        layout: {
          type: "spring",
          stiffness: 140,
          damping: 22,
        },
        type: "spring",
        stiffness: 350,
        damping: 22,
      }}
      className="
        flex w-full items-center justify-between gap-2
        rounded-full bg-primary px-4 py-3
        text-sm font-bold whitespace-nowrap
        text-primary-foreground
        disabled:cursor-not-allowed disabled:opacity-50
      "
    >
      <span>Feed the fire</span>
      <ArrowRight size={20} className="shrink-0" />
    </motion.button>
  );
}
