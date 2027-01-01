"use client";

import { Landmark, MoonStar } from "lucide-react";
import { useTheme } from "next-themes";
import { useState } from "react";
import styles from "./ThemeToggle.module.css";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [hasSwitched, setHasSwitched] = useState(false);

  return (
    <button
      type="button"
      onClick={() => {
        setHasSwitched(true);
        setTheme(theme === "light" ? "astral" : "light");
      }}
      data-switched={hasSwitched || undefined}
      className="grid size-9 place-items-center focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <span className="in-[.light]:hidden">
        <Landmark className={styles.icon} aria-hidden="true" size={23} strokeWidth={1.7} />
        <span className="sr-only">Switch to Ritual Archive</span>
      </span>
      <span className="hidden in-[.light]:block">
        <MoonStar className={styles.icon} aria-hidden="true" size={23} strokeWidth={1.7} />
        <span className="sr-only">Switch to Indigo Astral</span>
      </span>
    </button>
  );
}
