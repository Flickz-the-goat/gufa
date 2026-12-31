"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

import { sadhana_list } from "@/lists/sadhana_list";
import { mini_sadhana_list } from "@/lists/mini_sadhana_list";
import styles from "./SadhanaPage.module.css";

const spring = {
  type: "spring" as const,
  stiffness: 450,
  damping: 24,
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
    scaleX: 1.015,
    scaleY: 0.95,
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
    y: (index - 1) * 5,
    transition: spring,
  }),
  press: (index: number) => ({
    y: (1 - index) * 10,
    transition: { duration: 0.12 },
  }),
};

const archVariants: Variants = {
  rest: {
    scaleY: 1,
    transition: spring,
  },
  hover: (index: number) => ({
    scaleY: 1.03 + index * 0.055,
    transition: spring,
  }),
  press: {
    scaleY: 0.74,
    transition: { duration: 0.12 },
  },
};

const arrowVariants: Variants = {
  rest: {
    x: 0,
    transition: spring,
  },
  hover: {
    x: 4,
    transition: spring,
  },
  press: {
    x: 7,
    transition: { duration: 0.12 },
  },
};

const trianglePaths = [
  "M80 14 L13 89 H147 Z",
  "M80 38 L13 113 H147 Z",
  "M80 62 L13 137 H147 Z",
];

const archPaths = [
  "M150 124 A70 70 0 0 0 10 124",
  "M134 124 A54 54 0 0 0 26 124",
  "M118 124 A38 38 0 0 0 42 124",
  "M102 124 A22 22 0 0 0 58 124",
];

function PracticeSymbol({ index }: { index: number }) {
  const reduceMotion = useReducedMotion();
  const isTriangle = index % 2 === 0;
  const paths = isTriangle ? trianglePaths : archPaths;

  return (
    <svg
      viewBox="0 0 160 150"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={styles.symbol}
    >
      {/* Printed construction lines, behind the main forms. */}
      <g stroke="currentColor" strokeWidth="0.8" opacity=".35">
        <path d="M4 124H156 M80 3V145" strokeDasharray="2 4" />
        <circle cx="80" cy="80" r="68" />
        <path d="M4 124H18 M142 124H156" strokeWidth="1.5" />
      </g>

      {/* A sun disc anchors the mountain or arch motif. */}
      <motion.circle
        cx="80"
        cy={isTriangle ? 56 : 47}
        r={isTriangle ? 33 : 31}
        fill="var(--poster-sun)"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.75 }}
        animate={{ opacity: 0.95, scale: 1 }}
        transition={{
          duration: reduceMotion ? 0 : 0.55,
          delay: reduceMotion ? 0 : 0.08,
          ease: [0.16, 1, 0.3, 1],
        }}
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
      />

      <g stroke="var(--poster-symbol)" strokeWidth="2.8">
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
              <motion.path
                d={path}
                initial={reduceMotion ? false : { y: 120 }}
                animate={{ y: reduceMotion ? 0 : [120, -5, 0] }}
                transition={{
                  duration: reduceMotion ? 0 : 0.62,
                  delay: reduceMotion ? 0 : 0.12 + i * 0.1,
                  times: [0, 0.76, 1],
                  ease: ["easeOut", "easeInOut"],
                }}
              />
            ) : (
              <motion.path
                d={path}
                initial={reduceMotion ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.72,
                  delay: reduceMotion ? 0 : 0.12 + i * 0.1,
                  ease: [0.4, 0, 0.2, 1],
                }}
              />
            )}
          </motion.g>
        ))}
      </g>

      <path
        d="M4 145H156"
        stroke="currentColor"
        strokeWidth="1"
        opacity=".45"
      />
    </svg>
  );
}

export default function SadhanaPage() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className={`@container mx-auto flex w-full max-w-lg flex-col gap-6 px-3 py-4 ${styles.page}`}
    >
      <header className={styles.header}>
        <Link href="/" className={styles.backLink}>
          <ArrowLeft size={17} strokeWidth={2} />
          Home
        </Link>

        <h1 className={styles.heading}>SADHANA</h1>
      </header>

      {/* Primary practices — a pair of theme-aware printed posters. */}
      <section
        aria-label="Primary sadhanas"
        className="grid grid-cols-2 gap-2.5"
      >
        {sadhana_list.map((item, index) => {
          const words = item.name.trim().split(/\s+/);
          const longestWord = Math.max(1, ...words.map((word) => word.length));
          const titleSize = Math.min(23, 154 / longestWord);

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
                className={`@container hero-sky ${styles.poster} ${
                  index % 2 === 0 ? styles.paper : styles.ink
                }`}
              >
                <h2
                  className={styles.posterTitle}
                  style={{
                    fontSize: `clamp(0.875rem, ${titleSize}cqw, 3rem)`,
                  }}
                >
                  {words.map((word, i) => (
                    <span key={i}>{word}</span>
                  ))}
                </h2>

                <div className={styles.artwork}>
                  <PracticeSymbol index={index} />
                </div>

                <div className={styles.posterFooter} aria-hidden="true">
                  <motion.div variants={arrowVariants}>
                    <ArrowRight size={27} strokeWidth={2.1} />
                  </motion.div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </section>

      <section className="flex flex-col gap-3">
        <h2 className={styles.listHeading}>More Sadhanas</h2>

        <div className={`${styles.list}`}>
          {mini_sadhana_list.map((item) => (
            <Link
              key={item.id}
              href={item.endpoint}
              className={styles.listLink}
            >
              <span>{item.name}</span>
              <ArrowRight size={21} strokeWidth={1.9} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>
    </section>
  );
}
