"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { HOME_INTRO, riseFromBelow } from "./HomeIntro";

interface FireProps {
  score: number;
}

export default function Fire({ score }: FireProps) {
  const reduceMotion = useReducedMotion();
  const sunId = `gufa-sun-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const intensity = Math.min(100, Math.max(0, score)) / 100;
  const sunY = 500 - intensity * 310;
  const sunGrainId = `${sunId}-grain`;

  return (
    <div className="pointer-events-none w-full select-none">
      <svg
        viewBox="0 0 800 570"
        className="block h-auto w-full"
        aria-hidden="true"
      >
        <defs>
          {/* The non-Astral palettes use identical stops to retain a solid sun. */}
          <linearGradient id={sunId} x1="75%" y1="0%" x2="20%" y2="100%">
            <stop
              offset="0%"
              stopColor="var(--mountain-sun-top, var(--mountain-sun, #F5B83E))"
            />
            <stop
              offset="55%"
              stopColor="var(--mountain-sun-mid, var(--mountain-sun, #F5B83E))"
            />
            <stop
              offset="100%"
              stopColor="var(--mountain-sun-bottom, var(--mountain-sun, #F5B83E))"
            />
          </linearGradient>
          <filter
            id={sunGrainId}
            x="0%"
            y="0%"
            width="100%"
            height="100%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.75"
              numOctaves="3"
              stitchTiles="stitch"
              result="noise"
            />

            <feColorMatrix
              in="noise"
              type="saturate"
              values="0"
              result="monoNoise"
            />

            <feComponentTransfer in="monoNoise" result="grain">
              <feFuncA type="linear" slope="var(--mountain-sun-grain, 0)" />
            </feComponentTransfer>

            <feBlend
              in="SourceGraphic"
              in2="grain"
              mode="overlay"
              result="texturedSun"
            />

            <feComposite in="texturedSun" in2="SourceAlpha" operator="in" />
          </filter>
        </defs>

        {/* Sun: score still controls its height; centered in the viewBox. */}
        <motion.g
          data-layer="sun"
          variants={riseFromBelow(650, HOME_INTRO.sun, HOME_INTRO.sunDuration)}
        >
          <motion.circle
            cx={400}
            cy={sunY}
            r={112}
            fill={`url(#${sunId})`}
            filter={`url(#${sunGrainId})`}
            initial={false}
            animate={{ cy: sunY }}
            transition={{
              duration: reduceMotion ? 0 : 1.2,
              ease: [0.22, 1, 0.36, 1],
            }}
          />
        </motion.g>

        {/* Distant, weathered peaks. */}
        <motion.g
          data-layer="distant"
          variants={riseFromBelow(420, HOME_INTRO.distant)}
        >
          <path
            d="M0 385 44 349 90 303 113 315 152 278 182 312
               209 324 244 292 280 336 325 356 366 335
               417 368 461 322 504 297 532 312 575 269
               608 301 627 286 670 324 710 295 743 329
               772 344 800 370 V570 H0Z"
            fill="var(--mountain-distant, #B74E35)"
          />
          <path
            d="M44 349 90 303 113 315 152 278 182 312
               209 324 244 292 280 336 247 317 231 338
               205 344 179 326 158 301 128 331 112 327
               83 346 66 343Z
               M504 297 532 312 575 269 608 301 627 286
               670 324 710 295 743 329 711 314 693 335
               650 337 626 305 611 323 578 286 557 317
               535 331Z"
            fill="var(--mountain-distant-snow, #E3C8A5)"
          />
        </motion.g>

        {/* Main Himalayan massif — one contiguous, irregular skyline. */}
        <motion.g
          data-layer="summit"
          variants={riseFromBelow(430, HOME_INTRO.summit)}
        >
          <path
            d="M0 438 52 412 101 381 130 388 168 349
               206 326 251 287 278 304 313 272 331 278
               370 240 396 230 446 177 472 203 483 221
               511 235 544 268 574 278 593 263 632 294
               659 306 689 336 718 330 751 359 800 384
               V570 H0Z"
            fill="var(--mountain-rock, #232322)"
          />

          {/* Snowfields on the illuminated faces. */}
          <path
            d="M101 381 130 388 168 349 206 326 251 287
               278 304 313 272 331 278 370 240 396 230
               446 177 430 219 413 238 399 254 386 279
               354 302 367 269 341 288 320 310 295 327
               309 297 281 316 260 332 251 321 227 348
               206 355 180 370 166 367 143 391Z"
            fill="var(--mountain-snow, #F5E4C4)"
          />

          {/* Main summit's shaded snow face. */}
          <path
            d="M446 177 472 203 483 221 511 235 544 268
               574 278 593 263 632 294 659 306 689 336
               718 330 751 359 800 384 752 369 719 344
               687 356 657 328 630 322 606 292 594 282
               579 301 551 296 521 261 492 246 506 283
               480 267 460 231 449 254 457 295 436 272
               430 219Z"
            fill="var(--mountain-shadow-snow, #BEA88E)"
          />

          {/* Broken snow gullies descending from the ridgelines. */}
          <path
            d="M430 219 413 238 399 254 386 279 359 313
               372 304 357 340 384 313 399 287 418 267
               413 293 397 321 420 301 433 269Z
               M313 272 295 299 279 312 264 344
               244 367 263 360 284 334 305 318Z
               M251 287 237 316 211 343 221 339 207 366
               238 343 257 309Z
               M593 263 574 278 550 310 566 304 553 334
               581 310 602 288Z"
            fill="var(--mountain-snow, #F5E4C4)"
          />

          {/* Narrow rock cuts that add texture to the snowfields. */}
          <path
            d="M446 177 430 219 439 207 437 235 425 257
               449 235 452 210Z
               M396 230 379 258 363 271 377 244Z
               M313 272 301 293 287 307 294 286Z
               M251 287 244 306 232 315 238 296Z
               M483 221 494 240 527 267 513 243Z
               M593 263 604 284 629 304 619 286Z"
            fill="var(--mountain-rock, #232322)"
          />

          {/* Large angular buttresses below the snowline. */}
          <path
            d="M430 219 436 272 457 295 438 343 412 367
               394 405 343 458 310 463 362 394 378 356
               403 324 415 289Z
               M480 267 506 283 530 319 555 329 584 374
               631 393 652 424 604 412 563 388 536 350
               514 338 487 303Z
               M260 332 281 316 271 349 249 369 235 410
               207 431 225 377Z"
            fill="var(--mountain-rock-light, #464039)"
          />

          <path
            d="M418 267 413 293 397 321 373 351 356 387
               327 411 343 380 361 342 383 315 402 286Z
               M487 303 514 338 536 350 563 388 545 380
               519 354 500 345Z"
            fill="var(--mountain-shadow-snow, #BEA88E)"
          />
        </motion.g>

        {/* Midground ridge, sweeping up from the left. */}
        <motion.g
          data-layer="midground"
          variants={riseFromBelow(300, HOME_INTRO.midground)}
        >
          <path
            d="M0 327 35 353 74 379 111 381 149 410
               180 416 219 441 254 448 288 468 325 472
               362 458 400 466 437 448 482 457 519 432
               556 425 592 396 629 389 661 364 688 379
               725 366 764 389 800 407 V570 H0Z"
            fill="var(--mountain-midground, #292726)"
          />
          <path
            d="M0 327 35 353 74 379 111 381 149 410
               180 416 219 441 254 448 288 468 244 456
               204 449 170 434 139 430 109 410 77 401
               43 368Z
               M592 396 629 389 661 364 688 379 725 366
               764 389 729 382 692 396 665 381 640 403
               608 409Z"
            fill="var(--mountain-midground-highlight, #75604F)"
          />
        </motion.g>

        {/* Warm foreground slope, like a vintage screen-printed poster. */}
        <motion.g
          data-layer="foreground"
          variants={riseFromBelow(220, HOME_INTRO.foreground)}
        >
          <path
            d="M0 443 42 454 83 478 130 486 178 508
               222 515 262 533 310 545 352 532 396 539
               437 517 474 506 511 481 552 474 592 449
               636 442 675 415 715 426 756 405 800 391
               V570 H0Z"
            fill="var(--mountain-foreground, #B73522)"
          />
          <path
            d="M0 443 42 454 83 478 130 486 178 508
               222 515 262 533 310 545 230 537 175 530
               134 508 91 502 53 480 0 471Z
               M437 517 474 506 511 481 552 474 592 449
               636 442 675 415 715 426 756 405 800 391
               V415 L759 428 718 452 683 444 650 464
               603 474 567 490 532 502 491 520Z"
            fill="var(--mountain-foreground-light, #E55E32)"
          />
        </motion.g>

        {/* Final dark ridge, especially useful behind scrolling cards. */}
        <motion.g
          data-layer="near-ridge"
          variants={riseFromBelow(130, HOME_INTRO.near)}
        >
          <path
            d="M0 500 54 510 112 535 169 539 224 555
               291 548 348 558 412 550 475 557 526 540
               582 549 639 525 691 513 743 488 800 479
               V570 H0Z"
            fill="var(--mountain-near, #201D1C)"
          />
        </motion.g>
      </svg>
    </div>
  );
}
