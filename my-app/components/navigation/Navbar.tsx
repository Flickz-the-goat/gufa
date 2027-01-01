"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight, Trash2 } from "lucide-react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { useStatus } from "@/lib/status_context";
import ThemeToggle from "./ThemeToggle";

const navigation = [
  { name: "Sadhana", endpoint: "/sadhana" },
  { name: "Puranas", endpoint: "/collections" },
  { name: "Downloads", endpoint: "/downloads" },
];

const menuVariants: Variants = {
  hidden: {
    x: "0%",
    y: "-100%",
  },

  visible: {
    y: ["-100%", "0%", "-4%", "0%"],

    transition: {
      duration: 0.5,
      times: [0, 0.55, 0.78, 1],
      ease: [[0.6, 0, 1, 0.5], "easeOut", "easeIn"],
    },
  },
  exit: {
    x: "0%",
    y: "-100%",

    transition: {
      duration: 0.3,
      ease: [0.7, 0, 0.85, 0.3],
    },
  },
};

const containerVariants: Variants = {
  hidden: {},
  visible: {},
};

const itemVariants: Variants = {
  hidden: {},
  visible: {},
};
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState<number | null>(null);

  const { status, deleteStatus } = useStatus();
  const pathname = usePathname();

  const pressTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const longPressTriggered = useRef(false);

  const closeMenu = () => {
    setOpen(false);
    setSelectedBook(null);
  };

  const cancelPress = () => {
    if (pressTimer.current) {
      clearTimeout(pressTimer.current);
      pressTimer.current = null;
    }
  };

  const startPress = (bookId: number) => {
    cancelPress();
    longPressTriggered.current = false;

    pressTimer.current = setTimeout(() => {
      longPressTriggered.current = true;
      setSelectedBook(bookId);
    }, 500);
  };

  const handleDelete = (bookId: number) => {
    deleteStatus(bookId);
    setSelectedBook(null);
  };

  useEffect(() => {
    setOpen(false);
    setSelectedBook(null);
  }, [pathname]);

  return (
    <>
      {/* Header */}
      <nav className="bg-background/10 backdrop-blur-xs sticky top-0 z-50 flex items-center justify-between px-5 py-2 text-foreground">
        <Link
          href="/"
          onClick={closeMenu}
          className="text-2xl font-extrabold uppercase tracking-tight"
        >
          Gufa
        </Link>

        <div className="flex gap-2">
          <ThemeToggle />
          <motion.button
            type="button"
            whileHover={{ scale: 1.12, rotate: -8 }}
            whileTap={{ scale: 0.85 }}
            onClick={() => {
              setOpen(!open);
              setSelectedBook(null);
            }}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="grid size-9 place-items-center"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? "close" : "menu"}
                initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
                transition={{ duration: 0.18 }}
              >
                {open ? <X size={26} /> : <Menu size={26} />}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>
      </nav>

      {/* Animated Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="
              fixed inset-y-0 left-1/2 z-40
              w-full max-w-lg -translate-x-1/2
              overflow-y-auto bg-background text-foreground
              px-5 pt-24 pb-28
            "
            onClick={() => setSelectedBook(null)}
          >
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="flex flex-col gap-10"
            >
              {/* Main links */}
              <section>
                {navigation.map((item) => (
                  <motion.div
                    key={item.name}
                    variants={itemVariants}
                    className="border-b border-border"
                  >
                    <Link
                      href={item.endpoint}
                      onClick={closeMenu}
                      className="group flex items-center justify-between gap-3 py-5"
                    >
                      <motion.span
                        whileHover={{ x: 8 }}
                        whileTap={{ scale: 0.96 }}
                        className="
                          font-display uppercase
                          text-[clamp(2.5rem,12vw,4.5rem)]
                          leading-none tracking-tight
                        "
                      >
                        {item.name}
                      </motion.span>

                      <ArrowRight
                        size={28}
                        strokeWidth={1.5}
                        className="
                          shrink-0 transition-transform duration-300
                          group-hover:-rotate-45
                          group-hover:translate-x-1
                        "
                      />
                    </Link>
                  </motion.div>
                ))}
              </section>

              {/* Quick Jump */}
              <motion.section
                variants={itemVariants}
                className="flex flex-col gap-4"
              >
                <div className="flex items-center gap-4">
                  <span className="text-xs font-bold uppercase tracking-[0.2em]">
                    Quick Jump
                  </span>

                  <div className="h-px flex-1 bg-border" />
                </div>

                {Object.values(status).map((item) => (
                  <div key={item.book_id}>
                    <motion.div
                      whileHover={{ x: 5 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <Link
                        href={item.endpoint}
                        onClick={(e) => {
                          if (longPressTriggered.current) {
                            e.preventDefault();
                            e.stopPropagation();
                            longPressTriggered.current = false;
                            return;
                          }

                          closeMenu();
                        }}
                        onPointerDown={(e) => {
                          if (e.button === 0) startPress(item.book_id);
                        }}
                        onPointerUp={cancelPress}
                        onPointerCancel={cancelPress}
                        onPointerLeave={cancelPress}
                        onContextMenu={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          cancelPress();
                          longPressTriggered.current = true;
                          setSelectedBook(item.book_id);
                        }}
                        className="flex items-center justify-between gap-4 select-none"
                      >
                        <span className="flex min-w-0 flex-col gap-1">
                          <span className="wrap-anywhere font-display text-3xl leading-tight">
                            {item.book_name || `Book ${item.book_id}`}
                          </span>
                          <span className="text-sm font-semibold text-muted-foreground">
                            Page {item.page_num}
                          </span>
                        </span>

                        <div className="grid size-11 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                          <ArrowRight size={22} />
                        </div>
                      </Link>
                    </motion.div>

                    {/* Long press actions */}
                    <AnimatePresence>
                      {selectedBook === item.book_id && (
                        <motion.div
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          className="
                            mt-3 flex items-center justify-between
                            rounded-lg border border-border bg-card
                            p-3 text-card-foreground
                          "
                          onClick={(e) => e.stopPropagation()}
                        >
                          <span className="text-sm font-medium">
                            Page {item.page_num}
                          </span>

                          <button
                            type="button"
                            onClick={() => handleDelete(item.book_id)}
                            aria-label="Remove reading history"
                            className="rounded-full p-2 transition hover:bg-secondary"
                          >
                            <Trash2 size={18} />
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}

                {Object.keys(status).length === 0 && (
                  <p className="text-sm text-muted-foreground">
                    No reading history yet.
                  </p>
                )}
              </motion.section>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
