"use client";

import { useId } from "react";
import { motion } from "framer-motion";
import { geometryIntro } from "./HomeIntro";

export type HeroTheme = "himalayan" | "astral" | "archive";

interface SacredGeometryProps {
  theme?: HeroTheme;
  className?: string;
}

/**
 * The artwork shares Fire's 800 × 570 coordinate space.
 * Place both inside the same relative, isolated scene wrapper.
 * Omit theme to inherit the global CSS selection; pass it only for previews.
 */
export default function SacredGeometry({
  theme,
  className = "",
}: SacredGeometryProps) {
  const jaliId = `jali-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;

  return (
    <motion.svg
      variants={geometryIntro}
      viewBox="0 0 800 570"
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full select-none overflow-visible ${className}`}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      data-layer="geometry"
    >
      {/* 01 — Himalayan Modernism: asymmetric Bauhaus composition. */}
      {(!theme || theme === "himalayan") && (
        <g
          data-artwork="bauhaus"
          style={{
            display: theme ? "inline" : "var(--gufa-art-himalayan, inline)",
          }}
          stroke="var(--geometry-ink, #F5E4C4)"
          strokeWidth="2"
          opacity=".76"
        >
          <circle cx="68" cy="271" r="166" />
          <path d="M0 78H115V431 M0 326H335" />
          <path d="M115 78V27 M335 326V365" opacity=".55" />
          <path d="M660 70H800 M704 70V206" opacity=".5" />
          <circle cx="704" cy="70" r="37" opacity=".55" />
        </g>
      )}

      {/* 02 — Indigo Astral: overlapping lotus petals. */}
      {(!theme || theme === "astral") && (
        <g
          data-artwork="lotus"
          transform="translate(400 310) scale(1.2) translate(-420 -335)"
          style={{ display: theme ? "inline" : "var(--gufa-art-astral, none)" }}
          stroke="var(--geometry-ink, #FFE3B0)"
          strokeWidth="2.1"
          opacity=".85"
        >
          {/* Central petal and mirrored side petals. */}
          <path d="M420 377C327 286 323 162 420 55C517 162 513 286 420 377Z" />
          <path d="M420 377C299 349 221 256 233 135C352 133 431 212 420 377Z" />
          <path d="M420 377C541 349 619 256 607 135C488 133 409 212 420 377Z" />
          <path d="M420 377C264 401 151 335 118 244C247 198 362 243 420 377Z" />
          <path d="M420 377C576 401 689 335 722 244C593 198 478 243 420 377Z" />
          <path
            d="M420 377C273 427 160 411 91 347C185 273 314 301 420 377Z"
            opacity=".78"
          />
          <path
            d="M420 377C567 427 680 411 749 347C655 273 526 301 420 377Z"
            opacity=".78"
          />

          {/* Fine central axis, like an astronomical diagram. */}
          <path d="M420 55V178" opacity=".65" />
          <circle
            cx="420"
            cy="125"
            r="4.5"
            fill="var(--geometry-ink, #FFE3B0)"
            stroke="none"
          />
          <path d="M378 97L420 55L462 97" opacity=".48" />
        </g>
      )}

      {/* 03 — Ritual Archive: scalloped arch and geometric jali. */}
      {(!theme || theme === "archive") && (
        <g
          data-artwork="temple-arch"
          transform="translate(-20 0)"
          style={{
            display: theme ? "inline" : "var(--gufa-art-archive, none)",
          }}
          stroke="var(--geometry-ink, #713121)"
          strokeWidth="1.9"
          opacity=".82"
        >
          <defs>
            <pattern
              id={jaliId}
              x="4"
              width="32"
              height="32"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M16 0L32 16L16 32L0 16Z
                   M0 0L8 8L0 16 M32 0L24 8L32 16
                   M0 16L8 24L0 32 M32 16L24 24L32 32
                   M8 8H24V24H8Z"
                stroke="var(--geometry-ink, #713121)"
                strokeWidth="1.05"
                fill="none"
              />
            </pattern>
          </defs>

          {/* Two side panels framing the arch. */}
          <path
            d="M44 151H212C170 156 142 181 142 223C103 229 80 256 80 291V420H44Z"
            fill={`url(#${jaliId})`}
            stroke="none"
          />
          <path
            d="M796 151H628C670 156 698 181 698 223C737 229 760 256 760 291V420H796Z"
            fill={`url(#${jaliId})`}
            stroke="none"
          />
          <path d="M44 420V151H212 M796 420V151H628" />
          <path d="M50 420V157H191 M790 420V157H649" opacity=".62" />

          {/* The double-lined cusped arch. */}
          <path
            d="M80 420V291
               C80 256 103 229 142 223
               C142 181 170 156 212 151
               C231 115 261 107 293 103
               C348 100 388 65 420 24
               C452 65 492 100 547 103
               C579 107 609 115 628 151
               C670 156 698 181 698 223
               C737 229 760 256 760 291V420"
          />
          <path
            d="M92 420V294
               C92 262 115 241 154 235
               C154 192 182 169 219 164
               C245 127 270 120 299 115
               C350 112 390 81 420 42
               C450 81 490 112 541 115
               C570 120 595 127 621 164
               C658 169 686 192 686 235
               C725 241 748 262 748 294V420"
            strokeWidth="1.35"
          />
        </g>
      )}
    </motion.svg>
  );
}
