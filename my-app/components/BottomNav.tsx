"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, BookOpen, Flower2 } from "lucide-react";

const navigation = [
  {
    href: "/",
    icon: House,
  },
  {
    href: "/puranas",
    icon: BookOpen,
  },
  {
    href: "/sadhana",
    icon: Flower2,
  },
];

export default function BottomNav() {
  const pathname = usePathname();

  const isReaderPage = /^\/puranas\/[^/]+\/[^/]+\/?$/.test(pathname);

  if (isReaderPage) return null;
  return (
    <nav
      aria-label="Main navigation"
      className="
        fixed inset-x-0 bottom-8 z-40
        rounded-full
        mx-auto w-full max-w-xs
        border-t border-border bg-background
        px-5 pt-3 pb-[calc(1rem+env(safe-area-inset-bottom))]
      "
    >
      <div className="grid grid-cols-3">
        {navigation.map(({ href, icon: Icon }) => {
          const active =
            href === "/"
              ? pathname === "/"
              : pathname === href || pathname.startsWith(`${href}/`);

          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`
                flex flex-col items-center gap-1
                transition-colors
                ${
                  active
                    ? "text-foreground font-bold"
                    : "text-muted-foreground font-medium"
                }
              `}
            >
              <Icon size={24} strokeWidth={active ? 2.5 : 1.5} />
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
