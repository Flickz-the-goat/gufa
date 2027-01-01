"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Search,
  X,
} from "lucide-react";

import { apiUrl } from "@/lib/api-url";
import BookCover from "@/components/puranas/BookCover";
import type { Book } from "@/lib/books/types";
import type { ListItem } from "@/lib/list-item";
import styles from "../BooksPage.module.css";

const PAGE_SIZE = 6;

export default function BooksPage({ collection }: { collection: { id: string; name: string } }) {
  const [books, setBooks] = useState<ListItem[]>([]);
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
            endpoint: `/puranas/${book.id}?name=${encodeURIComponent(book.name)}&collection_id=${encodeURIComponent(collection.id)}`,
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
  }, [collection.id]);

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
        <Link href="/collections" className={styles.backLink}>
          <ArrowLeft size={17} strokeWidth={2} />
          Collections
        </Link>

        <h1 className={styles.heading}>BOOKS</h1>

        <p className={styles.intro}>{collection.name}</p>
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
