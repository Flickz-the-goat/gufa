"use client";
import { useEffect, useState } from "react";
import { apiUrl } from "@/lib/api-url";
import List, { ListType } from "@/components/List";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface Book {
  id: number;
  name: string;
}

export default function BooksPage() {
  const [books, setBooks] = useState<ListType[]>();
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchBooks() {
      try {
        const response = await fetch(apiUrl(`/books`), {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Failed to fetch books");
        }

        const data = await response.json();
        const book_names: ListType[] = [];
        data.books.map((book: Book) => {
          book_names.push({
            id: book.id,
            name: book.name,
            endpoint: `/puranas/${book.id}?name=${encodeURIComponent(book.name)}`,
          });
        });

        setBooks(book_names);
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

    fetchBooks();

    return () => controller.abort();
  }, []);

  if (!books || loading) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        {error ? `${error}` : "Loading..."}
      </div>
    );
  }

  return (
    <section>
      <Link
        href="/"
        className="flex w-fit items-center gap-2 my-4 text-sm font-medium text-primary transition-colors hover:text-white"
      >
        <ArrowLeft size={14} />
        Home
      </Link>
      <List
        list={books}
        list_name="Purana's"
        list_desc="The puranas are the source of knowledge"
        search={true}
      />
    </section>
  );
}
