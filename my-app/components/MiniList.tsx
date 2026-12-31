import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { sadhana_list } from "@/lists/sadhana_list";
import { mini_sadhana_list } from "@/lists/mini_sadhana_list";

// Geometric artwork for primary practices
function PracticeSymbol({ index }: { index: number }) {
  return (
    <svg
      viewBox="0 0 160 140"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.5"
      aria-hidden="true"
      className="
        w-full max-w-44
        transition-transform duration-500
        group-hover:scale-95
      "
    >
      {index % 2 === 0 ? (
        <>
          <path d="M80 8 L10 88 H150 Z" />
          <path d="M80 30 L10 110 H150 Z" />
          <path d="M80 52 L10 132 H150 Z" />
        </>
      ) : (
        <>
          <path d="M10 118 A70 70 0 0 1 150 118" />
          <path d="M28 118 A52 52 0 0 1 132 118" />
          <path d="M46 118 A34 34 0 0 1 114 118" />
          <path d="M64 118 A16 16 0 0 1 96 118" />
        </>
      )}
    </svg>
  );
}

export default function SadhanaPage() {
  return (
    <section className="@container mx-auto flex w-full max-w-xl flex-col gap-6 py-4">
      {/* Header */}
      <header className="space-y-3">
        <Link
          href="/"
          className="
            flex w-fit items-center gap-2
            text-sm font-semibold
          "
        >
          <ArrowLeft size={18} />
          Home
        </Link>

        <h1
          className="
            font-display text-hero
            text-[clamp(3rem,13cqw,6rem)]
            leading-none tracking-tight
          "
        >
          SADHANA
        </h1>
      </header>

      {/* Primary Sadhanas */}
      <section className="grid grid-cols-2 gap-2.5">
        {sadhana_list.map((item, index) => {
          const inverse = index % 2 !== 0;

          const words = item.name.trim().split(/\s+/);

          const longestWord = Math.max(...words.map((word) => word.length));

          const titleSize = Math.min(23, 160 / longestWord);

          return (
            <Link
              key={item.id}
              href={item.endpoint}
              className={`
                @container group relative isolate
                flex aspect-[2/3] min-h-52 flex-col
                overflow-hidden rounded-sm border p-3

                transition-transform duration-300
                active:scale-[0.97]

                ${
                  inverse
                    ? "border-[#141210] bg-[#141210] text-[#F3E9D7]"
                    : "border-[#141210]/15 bg-[#F3E9D7] text-[#141210]"
                }
              `}
            >
              {/* Practice title */}
              <h2
                className="
                  font-display uppercase tracking-tight
                  leading-[0.92] pb-[0.4em]
                "
                style={{
                  fontSize: `clamp(1.125rem, ${titleSize}cqw, 3rem)`,
                }}
              >
                <span className="block origin-top scale-y-[1.25]">
                  {words.map((word, i) => (
                    <span key={i} className="block">
                      {word}
                    </span>
                  ))}
                </span>
              </h2>

              {/* Abstract geometric artwork */}
              <div
                className={`
                  flex min-h-0 flex-1
                  items-center justify-center px-2
                  ${inverse ? "text-[#F3E9D7]" : "text-[#D52D08]"}
                `}
              >
                <PracticeSymbol index={index} />
              </div>

              {/* Navigation */}
              <div className="flex justify-end pt-1">
                <ArrowRight
                  size={30}
                  strokeWidth={2.5}
                  className="
                    transition-transform duration-300
                    group-hover:translate-x-1
                  "
                />
              </div>
            </Link>
          );
        })}
      </section>

      {/* Secondary Sadhanas */}
      <section className="space-y-3">
        <h2
          className="
            font-display uppercase text-hero
            text-2xl tracking-tight
          "
        >
          More Sadhanas
        </h2>

        <div className="border-t border-border">
          {mini_sadhana_list.map((item) => (
            <Link
              key={item.id}
              href={item.endpoint}
              className="
                group flex min-h-12 items-center
                justify-between gap-3
                border-b border-border py-3

                text-lg font-extrabold tracking-tight
                transition-colors
                hover:text-hero
              "
            >
              <span>{item.name}</span>

              <ArrowRight
                size={22}
                strokeWidth={2.2}
                className="
                  shrink-0 transition-transform
                  duration-300
                  group-hover:translate-x-1
                "
              />
            </Link>
          ))}
        </div>
      </section>
    </section>
  );
}
