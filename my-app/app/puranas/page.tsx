"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Search,
  X,
} from "lucide-react";

import { apiUrl } from "@/lib/api-url";
import type { ListType } from "@/components/List";
import { motion, useReducedMotion, type Variants } from "framer-motion";

const bookEntrance: Variants = {
  hidden: {
    rotateY: 0,
    transition: { duration: 0 },
  },

  visible: (delay: number) => ({
    rotateY: [0, -25, 4, 0],

    transition: {
      delay,
      duration: 0.75,
      times: [0, 0.42, 0.82, 1],
      ease: [
        "easeOut", // Flap open
        "easeIn", // Slam shut
        "easeOut", // Small recoil
      ],
    },
  }),
};
interface Book {
  id: number;
  name: string;
}

const PAGE_SIZE = 6;

// Extract the book collection and volume from its existing name
function parseBookName(name: string) {
  const parts = name.split("/").map((part) => part.trim());

  const collection = parts.length > 1 ? parts.slice(0, -1).join(" / ") : "";

  const title = parts[parts.length - 1];

  const volume = title.match(/^(.+?)\s+(\d+)$/);

  return {
    collection,
    title,
    volumeName: volume?.[1],
    volumeNumber: volume?.[2],
  };
}

function BookCover({ book, index }: { book: ListType; index: number }) {
  const reduceMotion = useReducedMotion();

  const { collection, title, volumeName, volumeNumber } = parseBookName(
    book.name,
  );

  const inverse = index % 4 === 1 || index % 4 === 2;

  // Deterministic random-looking delay
  const delay =
    0.15 + (Math.abs(Math.sin((index + 1) * 91.73) * 10000) % 1) * 0.7;
  return (
    <motion.div
      className="min-w-0"
      style={{
        transformOrigin: "left center",
        transformPerspective: 900,
      }}
      custom={delay}
      variants={bookEntrance}
      initial={reduceMotion ? false : "hidden"}
      animate={reduceMotion ? { rotateY: 0 } : "hidden"}
      whileInView={reduceMotion ? undefined : "visible"}
      viewport={{ once: true, amount: 0.25 }}
    >
      {/* Independent hover and press animation */}
      <motion.div
        className="h-full"
        style={{
          transformOrigin: "left center",
          transformPerspective: 900,
        }}
        initial={false}
        whileHover={
          reduceMotion
            ? undefined
            : {
                rotateY: -17,
                y: -4,
              }
        }
        whileTap={
          reduceMotion
            ? undefined
            : {
                rotateY: -28,
                scale: 0.98,
              }
        }
        transition={{
          type: "spring",
          stiffness: 350,
          damping: 22,
          mass: 0.8,
        }}
      >
        <Link
          href={book.endpoint}
          aria-label={book.name}
          className={`
            @container group relative isolate
            flex h-full min-h-48 flex-col justify-between
            gap-4 overflow-hidden rounded-sm border
            py-3 pl-6 pr-3

            ${
              inverse
                ? "border-[#141210] bg-[#141210] text-[#F3E9D7]"
                : "border-[#141210]/15 bg-[#F3E9D7] text-[#141210]"
            }
          `}
        >
          {/* Book spine */}
          <div
            aria-hidden="true"
            className="
              absolute inset-y-0 left-2 w-px
              bg-current opacity-25
            "
          />

          {/* Collection */}
          {collection && (
            <p className="text-xs font-bold leading-tight">{collection}</p>
          )}

          {/* Volume typography */}
          {volumeNumber ? (
            <div className="flex flex-col gap-1">
              <h2
                className="
                  font-display uppercase
                  text-[clamp(1.1rem,16cqw,2rem)]
                  leading-none tracking-tight
                "
              >
                {volumeName}
              </h2>

              <span
                className={`
                  font-display
                  text-[clamp(3.5rem,48cqw,7rem)]
                  leading-[0.85] tracking-tighter

                  ${inverse ? "text-[#F3E9D7]" : "text-[#D52D08]"}
                `}
              >
                {volumeNumber}
              </span>
            </div>
          ) : (
            <h2
              className="
                font-display uppercase
                text-[clamp(1.5rem,18cqw,2.5rem)]
                leading-none tracking-tight
                [overflow-wrap:anywhere]
              "
            >
              {title}
            </h2>
          )}

          {/* Arrow */}
          <div className="flex justify-end">
            <ArrowRight
              size={26}
              strokeWidth={2.5}
              className="
                transition-transform duration-200
                group-hover:translate-x-1
              "
            />
          </div>
        </Link>
      </motion.div>
    </motion.div>
  );
}
export default function BooksPage() {
  const [books, setBooks] = useState<ListType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // Fetch books
  useEffect(() => {
    const controller = new AbortController();

    async function fetchBooks() {
      try {
        const response = await fetch(apiUrl("/books"), {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Failed to fetch books");
        }

        const data: { books: Book[] } = await response.json();

        if (controller.signal.aborted) return;

        setBooks(
          data.books.map((book) => ({
            id: book.id,
            name: book.name,
            endpoint: `/puranas/${book.id}?name=${encodeURIComponent(book.name)}`,
          })),
        );
      } catch (error) {
        if (controller.signal.aborted) return;

        setError(
          error instanceof Error ? error.message : "Unable to load books",
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void fetchBooks();

    return () => controller.abort();
  }, []);

  // Search
  const filteredBooks = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return books.filter((book) =>
      book.name.toLowerCase().includes(normalizedQuery),
    );
  }, [books, query]);

  // Pagination
  const totalPages = Math.max(1, Math.ceil(filteredBooks.length / PAGE_SIZE));

  const activePage = Math.min(currentPage, totalPages);

  const visibleBooks = filteredBooks.slice(
    (activePage - 1) * PAGE_SIZE,
    activePage * PAGE_SIZE,
  );

  return (
    <section className="@container mx-auto flex w-full max-w-xl flex-col gap-5 py-4">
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
          PURANAS
        </h1>

        <p className="text-sm font-semibold leading-snug">
          The Puranas are the source of knowledge.
        </p>
      </header>

      {/* Search */}
      <div
        className="
          flex items-center gap-3
          rounded-sm border border-border
          px-3 py-3.5

          focus-within:border-foreground
          transition-colors
        "
      >
        <Search size={20} className="shrink-0" />

        <input
          type="search"
          value={query}
          placeholder="Search scriptures"
          aria-label="Search scriptures"
          onChange={(event) => {
            setQuery(event.target.value);
            setCurrentPage(1);
          }}
          className="
            min-w-0 w-full bg-transparent
            text-sm font-semibold outline-none
            placeholder:text-muted-foreground
            [&::-webkit-search-cancel-button]:hidden
          "
        />

        {query && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => {
              setQuery("");
              setCurrentPage(1);
            }}
          >
            <X size={18} />
          </button>
        )}
      </div>

      {/* Catalog status and contents */}
      {loading ? (
        <p className="py-12 text-center text-sm text-muted-foreground">
          Loading scriptures...
        </p>
      ) : error ? (
        <p className="py-12 text-center text-sm text-destructive">{error}</p>
      ) : visibleBooks.length === 0 ? (
        <p className="py-12 text-center text-sm text-muted-foreground">
          No scriptures found.
        </p>
      ) : (
        <section className="grid grid-cols-2 gap-2.5">
          {visibleBooks.map((book, index) => (
            <BookCover key={book.id} book={book} index={index} />
          ))}
        </section>
      )}

      {/* Pagination */}
      {!loading && !error && totalPages > 1 && (
        <div
          className="
            flex items-center justify-between
            border-t border-border pt-4
          "
        >
          <p className="text-sm font-bold tabular-nums">
            {activePage}
            <span className="text-muted-foreground"> / {totalPages}</span>
          </p>

          <div className="flex gap-2">
            <button
              type="button"
              disabled={activePage === 1}
              aria-label="Previous page"
              onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
              className="
                grid size-11 place-items-center
                rounded-sm border border-border
                transition-transform active:scale-90
                disabled:opacity-25
              "
            >
              <ChevronLeft size={24} />
            </button>

            <button
              type="button"
              disabled={activePage === totalPages}
              aria-label="Next page"
              onClick={() =>
                setCurrentPage((page) => Math.min(totalPages, page + 1))
              }
              className="
                grid size-11 place-items-center
                rounded-sm bg-primary text-primary-foreground
                transition-transform active:scale-90
                disabled:opacity-25
              "
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
