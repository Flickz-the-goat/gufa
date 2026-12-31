"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

import { sadhana_list } from "@/lists/sadhana_list";
import { mini_sadhana_list } from "@/lists/mini_sadhana_list";

const spring = {
  type: "spring" as const,
  stiffness: 450,
  damping: 19,
  mass: 0.7,
};

const cardVariants: Variants = {
  rest: {
    scaleX: 1,
    scaleY: 1,
    y: 0,
    transition: spring,
  },

  hover: {
    scaleX: 1.01,
    scaleY: 1.01,
    y: -2,
    transition: spring,
  },

  press: {
    scaleX: 1.025,
    scaleY: 0.94,
    y: 3,
    transition: { duration: 0.12 },
  },
};

const triangleVariants: Variants = {
  rest: {
    y: 0,
    transition: spring,
  },

  hover: (index: number) => ({
    y: (index - 1) * 7,
    transition: spring,
  }),

  press: (index: number) => ({
    y: (1 - index) * 15,
    transition: { duration: 0.12 },
  }),
};

const archVariants: Variants = {
  rest: {
    scaleY: 1,
    transition: spring,
  },

  hover: (index: number) => ({
    scaleY: 1.05 + index * 0.07,
    transition: spring,
  }),

  press: {
    scaleY: 0.7,
    transition: { duration: 0.12 },
  },
};

const arrowVariants: Variants = {
  rest: {
    x: 0,
    transition: spring,
  },

  hover: {
    x: 5,
    transition: spring,
  },

  press: {
    x: 9,
    transition: { duration: 0.12 },
  },
};

// Geometric artwork
function PracticeSymbol({ index }: { index: number }) {
  const reduceMotion = useReducedMotion();
  const isTriangle = index % 2 === 0;

  const paths = isTriangle
    ? ["M80 8 L10 88 H150 Z", "M80 30 L10 110 H150 Z", "M80 52 L10 132 H150 Z"]
    : [
        "M150 118 A70 70 0 0 0 10 118",
        "M132 118 A52 52 0 0 0 28 118",
        "M114 118 A34 34 0 0 0 46 118",
        "M96 118 A16 16 0 0 0 64 118",
      ];

  return (
    <svg
      viewBox="0 0 160 140"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.5"
      aria-hidden="true"
      className="w-full max-w-44 overflow-visible"
    >
      {paths.map((path, i) => (
        <motion.g
          key={path}
          custom={i}
          variants={isTriangle ? triangleVariants : archVariants}
          style={{
            transformBox: "fill-box",
            transformOrigin: isTriangle ? "center" : "center bottom",
          }}
        >
          {isTriangle ? (
            /* Triangles shoot upwards individually */
            <motion.path
              d={path}
              initial={reduceMotion ? false : { y: 140 }}
              animate={{
                y: reduceMotion ? 0 : [240, -6, 0],
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.6,
                delay: reduceMotion ? 0 : 0.15 + i * 0.12,
                times: [0, 0.75, 1],
                ease: ["easeOut", "easeInOut"],
              }}
            />
          ) : (
            /* Arcs draw from right to left */
            <motion.path
              d={path}
              initial={reduceMotion ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{
                duration: reduceMotion ? 0 : 0.75,
                delay: reduceMotion ? 0 : 0.15 + i * 0.12,
                ease: [0.4, 0, 0.2, 1],
              }}
            />
          )}
        </motion.g>
      ))}
    </svg>
  );
}
export default function SadhanaPage() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="@container mx-auto flex w-full max-w-xl flex-col gap-6 py-4">
      {/* Header */}
      <header className="space-y-3">
        <Link
          href="/"
          className="flex w-fit items-center gap-2 text-sm font-semibold"
        >
          <ArrowLeft size={18} />
          Home
        </Link>

        <h1
          className="
            font-display text-hero
            text-[clamp(3rem,13cqw,6rem)]
            leading-none tracking-tight
          "
        >
          SADHANA
        </h1>
      </header>

      {/* Primary Sadhanas */}
      <section className="grid grid-cols-2 gap-2.5">
        {sadhana_list.map((item, index) => {
          const inverse = index % 2 !== 0;

          const words = item.name.trim().split(/\s+/);

          const longestWord = Math.max(1, ...words.map((word) => word.length));

          const titleSize = Math.min(23, 160 / longestWord);

          return (
            <motion.div
              key={item.id}
              className="min-w-0"
              variants={cardVariants}
              initial="rest"
              animate="rest"
              whileHover={reduceMotion ? undefined : "hover"}
              whileTap={reduceMotion ? undefined : "press"}
            >
              <Link
                href={item.endpoint}
                className={`
                  @container group relative isolate
                  flex w-full aspect-[2/3] min-h-52 flex-col
                  overflow-hidden rounded-sm border p-3

                  ${
                    inverse
                      ? "border-[#141210] bg-[#141210] text-[#F3E9D7]"
                      : "border-[#141210]/15 bg-[#F3E9D7] text-[#141210]"
                  }
                `}
              >
                {/* Practice title */}
                <h2
                  className="
                    font-display uppercase tracking-tight
                    leading-[0.92] pb-[0.4em]
                  "
                  style={{
                    fontSize: `clamp(1.125rem, ${titleSize}cqw, 3rem)`,
                  }}
                >
                  <span className="block origin-top scale-y-[1.25]">
                    {words.map((word, i) => (
                      <span key={i} className="block">
                        {word}
                      </span>
                    ))}
                  </span>
                </h2>

                {/* Animated geometric artwork */}
                <div
                  className={`
                    flex min-h-0 flex-1
                    items-center justify-center px-2

                    ${inverse ? "text-[#F3E9D7]" : "text-[#D52D08]"}
                  `}
                >
                  <PracticeSymbol index={index} />
                </div>

                {/* Animated arrow */}
                <div className="flex justify-end pt-1">
                  <motion.div variants={arrowVariants}>
                    <ArrowRight size={30} strokeWidth={2.5} />
                  </motion.div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </section>

      {/* Secondary Sadhanas */}
      <section className="space-y-3">
        <h2
          className="
            font-display uppercase text-hero
            text-2xl tracking-tight
          "
        >
          More Sadhanas
        </h2>

        <div className="border-t border-border">
          {mini_sadhana_list.map((item) => (
            <Link
              key={item.id}
              href={item.endpoint}
              className="
                group flex min-h-12 items-center
                justify-between gap-3
                border-b border-border py-3 px-1

                text-lg font-extrabold tracking-tight

                transition-colors duration-150
                hover:text-hero
                active:bg-foreground
                active:text-background
              "
            >
              <span>{item.name}</span>

              <ArrowRight
                size={22}
                strokeWidth={2.2}
                className="
                  shrink-0 transition-transform duration-300
                  group-hover:translate-x-1
                  group-active:translate-x-2
                "
              />
            </Link>
          ))}
        </div>
      </section>
    </section>
  );
}
