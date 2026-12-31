"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { Landmark, MoonStar, Sun } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useIsPresent,
  useReducedMotion,
  type Variants,
} from "framer-motion";

const themes = [
  {
    id: "dark",
    name: "Himalayan Modernism",
    icon: Sun,
  },
  {
    id: "astral",
    name: "Indigo Astral",
    icon: MoonStar,
  },
  {
    id: "light",
    name: "Ritual Archive",
    icon: Landmark,
  },
] as const;

type ThemeId = (typeof themes)[number]["id"];

// Unfold the narrow icon rail directly below the navbar trigger.
const panelVariants: Variants = {
  collapsed: {
    clipPath: "inset(0% 0% 100% 0%)",
    pointerEvents: "none",
    transition: {
      clipPath: { duration: 0.24, ease: [0.55, 0, 0.85, 0.3] },
      staggerChildren: 0.018,
      staggerDirection: -1,
    },
  },
  expanded: {
    clipPath: "inset(0% 0% 0% 0%)",
    pointerEvents: "auto",
    transition: {
      clipPath: { duration: 0.36, ease: [0.16, 1, 0.3, 1] },
      delayChildren: 0.09,
      staggerChildren: 0.045,
    },
  },
};

const optionVariants: Variants = {
  collapsed: {
    opacity: 0,
    y: -6,
    transition: { duration: 0.13, ease: "easeIn" },
  },
  expanded: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 380, damping: 32 },
  },
};

function ThemePanel({
  id,
  activeId,
  onSelect,
  reduced,
}: {
  id: string;
  activeId: ThemeId;
  onSelect: (theme: ThemeId) => void;
  reduced: boolean;
}) {
  const isPresent = useIsPresent();

  return (
    <motion.div
      id={id}
      role="group"
      aria-label="Appearance themes"
      aria-hidden={!isPresent || undefined}
      variants={panelVariants}
      initial={reduced ? false : "collapsed"}
      animate="expanded"
      exit={
        reduced
          ? { opacity: 0, pointerEvents: "none", transition: { duration: 0 } }
          : "collapsed"
      }
      className="
        absolute right-0 top-[calc(100%_+_0.5rem_-_1px)] z-[60]
        w-9 origin-top-right
        overflow-hidden 
        bg-background p-1 text-foreground
      "
    >
      {themes.map((option) => {
        const Icon = option.icon;
        const selected = activeId === option.id;

        return (
          <motion.button
            key={option.id}
            type="button"
            variants={optionVariants}
            tabIndex={isPresent ? 0 : -1}
            aria-label={option.name}
            aria-pressed={selected}
            title={option.name}
            onClick={() => onSelect(option.id)}
            className={`
              grid h-9 w-full place-items-center rounded-sm
              transition-colors hover:bg-accent hover:text-accent-foreground
              focus-visible:bg-accent focus-visible:text-accent-foreground
              ${selected ? "bg-accent text-accent-foreground" : ""}
            `}
          >
            <Icon size={22} strokeWidth={1.7} />
          </motion.button>
        );
      })}
    </motion.div>
  );
}

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const reduced = Boolean(useReducedMotion());
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    setMounted(true);
  }, []);

  const active = mounted
    ? (themes.find((option) => option.id === theme) ?? themes[0])
    : themes[0];
  const ActiveIcon = active.icon;

  useEffect(() => {
    if (!open) return;

    const handlePointer = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !rootRef.current?.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointer);
    document.addEventListener("keydown", handleKey);

    return () => {
      document.removeEventListener("pointerdown", handlePointer);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  const selectTheme = (id: ThemeId) => {
    setTheme(id);
    setOpen(false);
    buttonRef.current?.focus();
  };

  return (
    <div ref={rootRef} className="relative">
      {/* Keep the button the same 36px size as the existing Navbar controls. */}
      <button
        ref={buttonRef}
        type="button"
        disabled={!mounted}
        onClick={() => setOpen((value) => !value)}
        aria-label={`Choose theme. Current: ${active.name}`}
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        className="relative z-[62] grid size-9 place-items-center disabled:cursor-default"
      >
        <AnimatePresence initial={false}>
          {open && (
            <motion.span
              aria-hidden="true"
              key="active-tab"
              initial={reduced ? false : { opacity: 0 }}
              animate={{
                opacity: 1,
                transition: { duration: reduced ? 0 : 0.12 },
              }}
              exit={{
                opacity: 0,
                transition: {
                  delay: reduced ? 0 : 0.13,
                  duration: reduced ? 0 : 0.1,
                },
              }}
              className="
                pointer-events-none absolute inset-0 rounded-t-sm
                  bg-background
              "
            />
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={active.id}
            initial={reduced ? false : { opacity: 0, rotate: -18, scale: 0.85 }}
            animate={{
              opacity: 1,
              rotate: 0,
              scale: 1,
              transition: { duration: reduced ? 0 : 0.16 },
            }}
            exit={{
              opacity: 0,
              rotate: reduced ? 0 : 18,
              scale: reduced ? 1 : 0.85,
              transition: { duration: reduced ? 0 : 0.12 },
            }}
            className="relative grid place-items-center"
          >
            <ActiveIcon size={23} strokeWidth={1.7} />
          </motion.span>
        </AnimatePresence>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.span
            key="nav-connector"
            aria-hidden="true"
            initial={reduced ? false : { scaleY: 0, opacity: 0 }}
            animate={{
              scaleY: 1,
              opacity: 1,
              transition: { duration: reduced ? 0 : 0.11, ease: "easeOut" },
            }}
            exit={{
              scaleY: 0,
              opacity: 0,
              transition: {
                delay: reduced ? 0 : 0.13,
                duration: reduced ? 0 : 0.11,
              },
            }}
            className="
              pointer-events-none absolute right-0 top-[calc(100%_-_1px)]
              z-[61] h-[10px] w-9 origin-top
              bg-background
            "
          />
        )}

        {open && (
          <ThemePanel
            key="theme-panel"
            id={menuId}
            activeId={active.id}
            onSelect={selectTheme}
            reduced={reduced}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
