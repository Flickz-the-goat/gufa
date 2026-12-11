

"use client";

import { useState } from "react";

type Oklch = [l: number, c: number, h: number];

type ColorStop = [position: number, color: Oklch];

interface FireProps {
  score?: number;
}

const STOPS: ColorStop[] = [
  [0, [0.905, 0.182, 98]],
  [0.4, [0.78, 0.17, 72]],
  [0.7, [0.68, 0.2, 30]],
  [0.85, [0.65, 0.2, 350]],
  [1, [0.6, 0.22, 250]],
];

const lerp = (a: number, b: number, k: number): number =>
  a + (b - a) * k;

const fmt = ([l, c, h]: Oklch): string =>
  `oklch(${l.toFixed(3)} ${c.toFixed(3)} ${h.toFixed(1)})`;

function colorAt(t: number): Oklch {
  for (let i = 1; i < STOPS.length; i++) {
    if (t <= STOPS[i][0]) {
      const [t0, a] = STOPS[i - 1];
      const [t1, b] = STOPS[i];

      const k = (t - t0) / (t1 - t0);

      return [
        lerp(a[0], b[0], k),
        lerp(a[1], b[1], k),
        lerp(a[2], b[2], k),
      ];
    }
  }

  return STOPS[STOPS.length - 1][1];
}

// Status text for a score from 0 to 100.
export function fireStatus(score: number): string {
  if (score < 20) return "Just a spark";
  if (score < 45) return "Catching slowly";
  if (score < 70) return "Looking good";
  if (score < 90) return "Burning bright";
  return "Blazing";
}

const CSS = `
.tf-fl { transform-box: fill-box; transform-origin: 50% 100%; transition: fill .9s ease; }
.tf-a { animation: tf-flick 2.1s ease-in-out infinite; }
.tf-b { animation: tf-flick 1.5s ease-in-out -.4s infinite; }
.tf-c { animation: tf-flick 1.1s ease-in-out -.8s infinite; }
@keyframes tf-flick {
  0%, 100% { transform: scale(1, 1) skewX(0deg); }
  25% { transform: scale(.95, 1.06) skewX(-3deg); }
  50% { transform: scale(1.04, .96) skewX(2deg); }
  75% { transform: scale(.97, 1.04) skewX(-1.5deg); }
}
@media (prefers-reduced-motion: reduce) { .tf-a, .tf-b, .tf-c { animation: none; } }
`;

// Score: 0 to 100. Higher means a bigger, hotter fire.
export default function Fire({ score = 50 }: FireProps) {
  const t = Math.min(Math.max(score, 0), 100) / 100;
  const scale = 0.3 + 0.7 * t;

  const base = colorAt(t);
  const f1 = fmt(base);

  const f2 = fmt([
    Math.min(base[0] + 0.08, 0.97),
    base[1] * 0.85,
    base[2] + 8,
  ]);

  const f3 = fmt([
    Math.min(base[0] + 0.17, 0.98),
    base[1] * 0.5,
    base[2] + 16,
  ]);

  return (
    <div
      aria-hidden="true"
      className="flex shrink-0 items-end justify-center"
      style={{ width: 120, height: 140 }}
    >
      <style>{CSS}</style>

      <div
        style={{
          width: 112,
          height: 140,
          transform: `scale(${scale})`,
          transformOrigin: "50% 100%",
          transition: "transform .9s ease",
          filter: `drop-shadow(0 0 ${22 * scale}px color-mix(in oklch, ${f1} 70%, transparent))`,
        }}
      >
        <svg
          viewBox="0 0 100 140"
          style={{
            width: "100%",
            height: "100%",
            overflow: "visible",
          }}
        >
          <path
            className="tf-fl tf-a"
            fill={f1}
            d="M50 2C56 30 86 48 86 92C86 120 70 138 50 138C30 138 14 120 14 92C14 70 26 58 32 40C38 52 44 50 46 36C48 24 49 12 50 2Z"
          />

          <path
            className="tf-fl tf-b"
            fill={f2}
            d="M50 40C55 60 74 70 74 100C74 122 63 134 50 134C37 134 26 122 26 100C26 84 38 76 42 62C46 70 48 60 50 40Z"
          />

          <path
            className="tf-fl tf-c"
            fill={f3}
            d="M50 82C54 94 64 100 64 114C64 128 58 134 50 134C42 134 36 128 36 114C36 100 46 94 50 82Z"
          />
        </svg>
      </div>
    </div>
  );
}

// Drop this on any page to drag through every level of the fire.
export function FirePreview() {
  const [score, setScore] = useState<number>(50);

  return (
    <div className="flex flex-col items-center gap-3 p-6">
      <Fire score={score} />

      <p className="font-bold">
        {score} · {fireStatus(score)}
      </p>

      <input
        type="range"
        min={0}
        max={100}
        value={score}
        onChange={(e) => setScore(Number(e.target.value))}
        className="w-64"
      />
    </div>
  );
}

