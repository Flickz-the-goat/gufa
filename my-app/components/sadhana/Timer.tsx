"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Play, Pause, RotateCcw } from "lucide-react";

export default function Timer({ minutes }: { minutes: number }) {
  const start = Math.max(0, minutes * 60_000);

  const [time, setTime] = useState(start);
  const [running, setRunning] = useState(false);

  const audioContextRef = useRef<AudioContext | null>(null);
  const bellPlayedRef = useRef(false);
  const deadlineRef = useRef<number | null>(null);

  // Start timer
  const startTimer = async () => {
    if (time <= 0) return;

    deadlineRef.current = Date.now() + time;
    setRunning(true);

    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new AudioContext();
      }

      if (audioContextRef.current.state === "suspended") {
        await audioContextRef.current.resume();
      }
    } catch (error) {
      console.error("Audio initialization failed:", error);
    }
  };

  // Play completion bell
  const playBell = useCallback(async () => {
    try {
      const context = audioContextRef.current;
      if (!context) return;

      if (context.state === "suspended") {
        await context.resume();
      }

      const response = await fetch("/bell.mp3");

      if (!response.ok) {
        throw new Error("Failed to load bell.mp3");
      }

      const buffer = await response.arrayBuffer();
      const audioBuffer = await context.decodeAudioData(buffer);

      const source = context.createBufferSource();

      source.buffer = audioBuffer;
      source.connect(context.destination);
      source.start(0);
    } catch (error) {
      console.error("Audio playback failed:", error);
    }
  }, []);

  // Countdown
  useEffect(() => {
    if (!running) return;

    const interval = window.setInterval(() => {
      if (deadlineRef.current === null) return;

      const remaining = Math.max(0, deadlineRef.current - Date.now());

      setTime(remaining);

      if (remaining === 0) {
        deadlineRef.current = null;
        setRunning(false);
      }
    }, 200);

    return () => window.clearInterval(interval);
  }, [running]);

  // Completion
  useEffect(() => {
    if (time === 0 && start > 0 && !bellPlayedRef.current) {
      bellPlayedRef.current = true;
      void playBell();
    }
  }, [time, start, playBell]);

  // Cleanup audio
  useEffect(() => {
    return () => {
      const context = audioContextRef.current;

      if (context && context.state !== "closed") {
        void context.close().catch(console.error);
      }

      audioContextRef.current = null;
    };
  }, []);

  // Pause
  const pause = () => {
    if (deadlineRef.current !== null) {
      setTime(Math.max(0, deadlineRef.current - Date.now()));
    }

    deadlineRef.current = null;
    setRunning(false);
  };

  // Reset
  const reset = () => {
    deadlineRef.current = null;
    bellPlayedRef.current = false;
    setRunning(false);
    setTime(start);
  };

  const totalSeconds = Math.ceil(time / 1000);
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;

  const formattedTime =
    `${String(mins).padStart(2, "0")}:` + `${String(secs).padStart(2, "0")}`;

  const progress =
    start > 0 ? Math.min(100, Math.max(0, (1 - time / start) * 100)) : 100;

  return (
    <div className="flex w-full flex-col gap-4 py-4">
      {/* Countdown and controls */}
      <div className="flex items-center justify-between gap-3">
        <span
          className="
          text-5xl font-extrabold leading-none
          tracking-tighter tabular-nums text-hero
        "
        >
          {formattedTime}
        </span>

        <div className="flex shrink-0 items-center gap-2">
          {/* Reset */}
          <button
            type="button"
            onClick={reset}
            disabled={!running && time === start}
            aria-label="Reset timer"
            className="
              grid size-11 place-items-center
              rounded-full border border-border
              bg-background text-foreground
              transition-transform active:scale-90
              disabled:opacity-30
            "
          >
            <RotateCcw size={20} />
          </button>

          {/* Play / Pause */}
          <button
            type="button"
            onClick={() => {
              if (running) {
                pause();
              } else {
                void startTimer();
              }
            }}
            disabled={time === 0}
            aria-label={running ? "Pause timer" : "Start timer"}
            className="
              grid size-14 place-items-center
              rounded-full bg-primary text-primary-foreground
              transition-transform active:scale-90
              disabled:opacity-30
            "
          >
            {running ? (
              <Pause size={23} fill="currentColor" />
            ) : (
              <Play size={23} fill="currentColor" className="ml-0.5" />
            )}
          </button>
        </div>
      </div>

      {/* Timer progress */}
      <div
        role="progressbar"
        aria-label="Timer progress"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-1.5 w-full overflow-hidden rounded-full bg-secondary"
      >
        <div
          className="
            h-full rounded-full bg-hero
            transition-[width] duration-200 ease-linear
          "
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
