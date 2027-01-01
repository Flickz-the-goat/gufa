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
import type { ListType } from "@/components/shared/List";
import styles from "./BooksPage.module.css";

interface Book {
  id: number;
  name: string;
}

const PAGE_SIZE = 6;

// Preserve the existing collection / title / volume naming convention.
function parseBookName(name: string) {
  const parts = name
    .split("/")
    .map((part) => part.trim())
    .filter(Boolean);
  const collection = parts.length > 1 ? parts.slice(0, -1).join(" / ") : "";
  const title = parts[parts.length - 1] ?? name;
  const volume = title.match(/^(.+?)\s+(\d+)$/);

  return {
    collection,
    title,
    volumeName: volume?.[1],
    volumeNumber: volume?.[2],
  };
}

// Quiet, theme-specific linework, like a motif stamped into the cover.
function CoverArtwork() {
  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={styles.coverArt}
    >
      <g className={styles.bauhaus}>
        <circle cx="80" cy="80" r="67" />
        <circle cx="80" cy="80" r="43" />
        <path d="M80 0V160 M0 80H160 M13 13H80V80H147V147H80" />
        <path d="M13 147L147 13" strokeDasharray="3 5" />
      </g>
      <g className={styles.lotus}>
        <circle cx="80" cy="80" r="70" />
        <path d="M80 133C47 98 46 58 80 15C114 58 113 98 80 133Z" />
        <path d="M80 133C35 119 16 78 23 43C64 45 92 85 80 133Z" />
        <path d="M80 133C125 119 144 78 137 43C96 45 68 85 80 133Z" />
        <path d="M80 133C44 145 14 125 5 90C40 81 68 97 80 133Z" />
        <path d="M80 133C116 145 146 125 155 90C120 81 92 97 80 133Z" />
        <path d="M80 15V145" strokeDasharray="3 4" />
      </g>
      <g className={styles.archive}>
        <path d="M9 151V85C9 62 24 49 44 48C48 30 65 27 80 8C95 27 112 30 116 48C136 49 151 62 151 85V151Z" />
        <path d="M17 143V86C17 66 30 57 51 55C55 40 66 36 80 20C94 36 105 40 109 55C130 57 143 66 143 86V143Z" />
        <circle cx="80" cy="91" r="26" />
        <path d="M80 53L118 91L80 129L42 91Z M42 91H118 M80 53V129" />
        <path d="M9 151L17 143 M151 151L143 143" />
      </g>
    </svg>
  );
}

function BookCover({ book, index }: { book: ListType; index: number }) {
  const { collection, title, volumeName, volumeNumber } = parseBookName(
    book.name,
  );
  const inverse = index % 4 === 1 || index % 4 === 2;
  const volumeScale = Math.min(
    58,
    116 / Math.max(1, volumeNumber?.length ?? 1),
  );

  return (
    <Link
      href={book.endpoint}
      aria-label={book.name}
      className={`@container hero-sky ${styles.cover} ${
        inverse ? styles.ink : styles.paper
      }`}
    >
      <CoverArtwork />

      {collection && <p className={styles.collection}>{collection}</p>}

      <div className={styles.coverContent}>
        {volumeNumber ? (
          <>
            <h2 className={styles.volumeName}>{volumeName}</h2>
            <span
              className={styles.volumeNumber}
              style={{ fontSize: `clamp(2.65rem, ${volumeScale}cqw, 6.8rem)` }}
            >
              {volumeNumber}
            </span>
          </>
        ) : (
          <h2 className={styles.bookTitle}>{title}</h2>
        )}
      </div>
    </Link>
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
    <section
      className={`@container mx-auto flex w-full max-w-lg flex-col gap-5 px-3 py-4 ${styles.page}`}
    >
      <header className={styles.header}>
        <Link href="/" className={styles.backLink}>
          <ArrowLeft size={17} strokeWidth={2} />
          Home
        </Link>

        <h1 className={styles.heading}>PURANAS</h1>

        <p className={styles.intro}>The Puranas are the source of knowledge.</p>
      </header>

      <div className={styles.search}>
        <Search size={20} strokeWidth={1.8} aria-hidden="true" />

        <input
          type="search"
          value={query}
          placeholder="Search scriptures"
          aria-label="Search scriptures"
          onChange={(event) => {
            setQuery(event.target.value);
            setCurrentPage(1);
          }}
          className={styles.searchInput}
        />

        {query && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => {
              setQuery("");
              setCurrentPage(1);
            }}
            className={styles.clearSearch}
          >
            <X size={18} strokeWidth={1.8} />
          </button>
        )}
      </div>

      {loading ? (
        <p role="status" className={styles.status}>
          Loading scriptures...
        </p>
      ) : error ? (
        <p role="alert" className={`${styles.status} ${styles.error}`}>
          {error}
        </p>
      ) : visibleBooks.length === 0 ? (
        <p role="status" className={styles.status}>
          No scriptures found.
        </p>
      ) : (
        <section aria-label="Scriptures" className={styles.catalog}>
          {visibleBooks.map((book, index) => (
            <BookCover key={book.id} book={book} index={index} />
          ))}
        </section>
      )}

      {!loading && !error && totalPages > 1 && (
        <nav aria-label="Scripture pagination" className={styles.pagination}>
          <p className={styles.pageLabel} aria-live="polite" aria-atomic="true">
            {activePage}
            <span> / {totalPages}</span>
          </p>

          <div className={styles.pageControls}>
            <button
              type="button"
              disabled={activePage === 1}
              aria-label="Previous page"
              onClick={() => setCurrentPage(Math.max(1, activePage - 1))}
              className={styles.pagePrevious}
            >
              <ChevronLeft size={24} strokeWidth={1.9} />
            </button>

            <button
              type="button"
              disabled={activePage === totalPages}
              aria-label="Next page"
              onClick={() =>
                setCurrentPage(Math.min(totalPages, activePage + 1))
              }
              className={styles.pageNext}
            >
              <ChevronRight size={24} strokeWidth={1.9} />
            </button>
          </div>
        </nav>
      )}
    </section>
  );
}
