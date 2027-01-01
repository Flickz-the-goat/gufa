"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";

const navigation = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/collections", label: "Puranas", icon: "books" },
  { href: "/sadhana", label: "Sadhana", icon: "sadhana" },
] as const;

type IconName = (typeof navigation)[number]["icon"];

function NavIcon({ name, active }: { name: IconName; active: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={active ? 2.3 : 1.8}
      strokeLinejoin={name === "books" ? "miter" : "round"}
      strokeLinecap="round"
      aria-hidden="true"
      className="size-6"
    >
      {/* Rounded cave */}
      {name === "home" && (
        <path
          d="
            M3 21
            C3 15 4.5 10 7.5 6.5
            Q10 3 12 3
            Q15 3 17 7
            C20 11 21 16 21 21
            Z
          "
        />
      )}

      {/* Books */}
      {name === "books" && (
        <>
          <rect x="3" y="4" width="5" height="17" />
          <rect x="9" y="4" width="5" height="17" />
          <rect x="15" y="4" width="6" height="17" />
          <path d="M3 9H8 M9 9H14 M15 9H21" />
        </>
      )}

      {/* Lotus */}
      {name === "sadhana" && (
        <>
          <path d="M12 21C7 16 7 9 12 3C17 9 17 16 12 21Z" />

          <path d="M12 21C5.5 21 2.5 16 2 10C7 11 10 15 12 21Z" />

          <path d="M12 21C18.5 21 21.5 16 22 10C17 11 14 15 12 21Z" />
        </>
      )}
    </svg>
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
              : pathname === href || pathname.startsWith(`${href}/`) ||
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

                <span
                  className={`
                    text-xs tracking-tight
                    ${active ? "font-extrabold" : "font-semibold"}
                  `}
                >
                  {label}
                </span>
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
