"use client";

import { motion, useReducedMotion } from "framer-motion";

interface FireProps {
  score: number;
}

export default function Fire({ score }: FireProps) {
  const reduceMotion = useReducedMotion();

  const intensity = Math.min(100, Math.max(0, score)) / 100;
  const sunY = 460 - intensity * 345;

  return (
    <motion.div
      className="w-full origin-bottom"
      initial={reduceMotion ? false : { y: "100%" }}
      animate={
        reduceMotion
          ? { y: "0%" }
          : {
              y: ["100%", "8%", "0%"],
            }
      }
      transition={{
        duration: reduceMotion ? 0 : 1.4,
        delay: reduceMotion ? 0 : 0.15,
        times: [0, 0.72, 1],
        ease: [[0.22, 0.8, 0.3, 1], "easeOut"],
      }}
    >
      <svg
        viewBox="0 0 800 570"
        className="block h-auto w-full select-none"
        aria-hidden="true"
      >
        {/* Golden sun rises behind the eastern shoulder. */}
        <motion.circle
          cx={665}
          r={110}
          className="fill-[#DDA044] dark:fill-[#EDAC4B]"
          initial={reduceMotion ? false : { cy: 490 }}
          animate={{ cy: sunY }}
          transition={{
            duration: reduceMotion ? 0 : 1.6,
            delay: reduceMotion ? 0 : 1.55,
            ease: [0.22, 1, 0.36, 1],
          }}
        />
        {/* Broad, asymmetric Himalayan silhouette. */}
        <path
          d="
            M0 570
            L62 542 L116 510 L171 460
            L213 465 L260 421 L303 401
            L353 347 L387 365 L434 308
            L468 330 L508 278 L548 230
            L587 180 L620 221 L651 241
            L677 286 L708 267 L744 322
            L768 331 L800 362
            V570 Z
          "
          className="fill-charcoal"
        />

        {/* Angular low ridge, like a second ink layer. */}
        <path
          d="
            M0 570 L62 542 L116 510
            L171 460 L213 465 L260 421
            L303 401 L353 347 L387 365
            L434 308 L468 330 L435 383
            L390 403 L351 389 L315 450
            L277 460 L228 502 L193 498
            L145 541 L113 570 Z
          "
          className="fill-[#332720]"
        />

        {/* Snow on the lower summits. */}
        <path
          d="
            M260 421 L303 401 L353 347
            L387 365 L434 308 L468 330
            L435 342 L410 378 L397 399
            L379 378 L352 363 L333 399
            L302 416 L282 439 Z
          "
          className="fill-[#D8C4A1]"
        />

        {/* Warm sand-toned snow on the main range. */}
        <path
          d="
            M434 308 L468 330 L508 278
            L548 230 L587 180 L620 221
            L651 241 L677 286 L708 267
            L744 322 L768 331 L800 362
            L762 349 L741 339 L707 292
            L680 320 L648 274 L625 264
            L649 340 L609 298 L593 338
            L565 395 L576 294 L550 270
            L525 310 L493 344 L467 365
            L449 338 Z
          "
          className="fill-[#D8C4A1] dark:fill-hero"
        />

        {/* Ivory highlight on the sun-facing face. */}
        <path
          d="
            M587 180 L548 230 L508 278
            L468 330 L493 344 L525 310
            L550 270 L576 294 L565 395
            L591 298 L601 247 Z
          "
          className="fill-[#E3CCA6] dark:fill-hero"
        />

        {/* Shadow-side snow facet. */}
        <path
          d="
            M587 180 L620 221 L651 241
            L677 286 L708 267 L744 322
            L707 292 L680 320 L648 274
            L625 264 L649 340 L609 298
            L601 247 Z
          "
          className="fill-[#BDA47C] dark:fill-[#D8C4A1]"
        />

        {/* A sharp rock plane breaks up the large dark base. */}
        <path
          d="
            M565 395 L576 294 L550 270
            L525 310 L493 344 L438 429
            L365 481 L277 570 L404 570
            L481 486 L509 454 Z
          "
          className="fill-[#332720]"
        />
      </svg>
    </motion.div>
  );
}
