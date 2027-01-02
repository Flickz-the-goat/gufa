"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { Flower, Book, Home } from "lucide-react";

const navigation = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/collections", label: "Puranas", icon: "books" },
  { href: "/sadhana", label: "Sadhana", icon: "sadhana" },
] as const;

type IconName = (typeof navigation)[number]["icon"];

function NavIcon({ name, active }: { name: IconName; active: boolean }) {
  return (
    <div aria-hidden="true" className="size-6">
      {/* Rounded cave */}
      {name === "home" && <Home />}

      {/* Books */}
      {name === "books" && <Book />}

      {/* Lotus */}
      {name === "sadhana" && <Flower />}
    </div>
  );
}
export default function BottomNav() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  const isReaderPage = /^\/puranas\/[^/]+\/[^/]+\/?$/.test(pathname);

  if (isReaderPage) return null;

  return (
    <motion.nav
      aria-label="Main navigation"
      className="
        fixed inset-x-0 bottom-0 z-40
        border-t border-border bg-background
      "
      initial={reduceMotion ? false : { y: "110%" }}
      animate={{
        y: reduceMotion ? "0%" : ["110%", "-6%", "2%", "0%"],
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.65,
        delay: reduceMotion ? 0 : 0.1,
        times: [0, 0.55, 0.78, 1],
        ease: ["easeIn", "easeOut", "easeInOut"],
      }}
    >
      <div
        className="
        mx-auto grid w-full max-w-xl grid-cols-3
        px-4 pt-2
        pb-[calc(0.65rem+env(safe-area-inset-bottom))]
      "
      >
        {navigation.map(({ href, label, icon }) => {
          const active =
            href === "/"
              ? pathname === "/"
              : pathname === href ||
                pathname.startsWith(`${href}/`) ||
                (icon === "books" && pathname.startsWith("/puranas/"));

          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`
                relative flex min-h-16 flex-col
                items-center justify-center gap-1
                pb-2 transition-colors

                ${
                  active
                    ? "text-hero"
                    : "text-muted-foreground hover:text-foreground"
                }
              `}
            >
              {/* Icon and label */}
              <motion.div
                className="flex flex-col items-center gap-1.5"
                whileTap={reduceMotion ? undefined : { scale: 0.85, y: 2 }}
                transition={{
                  type: "spring",
                  stiffness: 450,
                  damping: 20,
                }}
              >
                <NavIcon name={icon} active={active} />

                {/*   <span */}
                {/*     className={` */}
                {/*       text-xs tracking-tight */}
                {/*       ${active ? "font-extrabold" : "font-semibold"} */}
                {/*     `} */}
                {/*   > */}
                {/*     {label} */}
                {/*   </span> */}
              </motion.div>

              {/* Sliding active underline */}
              {active && (
                <motion.span
                  layoutId={
                    reduceMotion ? undefined : "gufa-navigation-indicator"
                  }
                  className="
                    absolute bottom-0 left-1/2
                    h-[3px] w-12 -translate-x-1/2
                    bg-hero
                  "
                  transition={{
                    type: "spring",
                    stiffness: 380,
                    damping: 25,
                  }}
                />
              )}
            </Link>
          );
        })}
      </div>
    </motion.nav>
  );
}
