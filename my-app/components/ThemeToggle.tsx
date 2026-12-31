"use client";

import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { motion } from "framer-motion";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <motion.button
      type="button"
      aria-label="Toggle color theme"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      whileTap={{ scale: 0.85 }}
      whileHover={{ rotate: 15 }}
      className="
        grid size-10 place-items-center
        rounded-full text-foreground
        hover:bg-secondary
        transition-colors
      "
    >
      <Sun size={22} className="hidden dark:block" />
      <Moon size={22} className="dark:hidden" />
    </motion.button>
  );
}
