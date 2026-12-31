"use client";

import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import { apiUrl } from "@/lib/api-url";
import Link from "next/link";
import { ChevronLeft, ChevronRight, List } from "lucide-react";
import { useStatus } from "@/lib/status_context";

interface Translation {
  id: number;
  text_id: number;
  translation: string;
}

interface TextEntry {
  id: number;
  page_id: number;
  type: "title" | "speaker" | "text";
  text: string;
  translation: Translation | null;
}

interface PageContent {
  page_id: number;
  book_id: number;
  page_number: number;
  content: TextEntry[];
}

export default function Page() {
  const { page_id } = useParams<{ page_id: string }>();

  const [page, setPage] = useState<PageContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { updateStatus } = useStatus();

  useEffect(() => {
    const controller = new AbortController();

    async function fetchPage() {
      setLoading(true);
      setError("");
      setPage(null);

      try {
        const response = await fetch(apiUrl(`/pages/${page_id}/content`), {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Failed to load page");
        }

        const data: PageContent = await response.json();

        if (controller.signal.aborted) return;

        setPage(data);
      } catch (err) {
        if (controller.signal.aborted) return;

        setError(err instanceof Error ? err.message : "Something went wrong.");
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchPage();

    return () => controller.abort();
  }, [page_id]);

  useEffect(() => {
    if (!page || page.page_id !== Number(page_id)) return;

    updateStatus({
      book_id: page.book_id,
      page_num: page.page_number,
      endpoint: window.location.pathname,
    });
  }, [page, page_id, updateStatus]);

  if (error) {
    return (
      <div className="flex min-h-[60dvh] items-center justify-center">
        <p className="text-sm text-destructive">{error}</p>
      </div>
    );
  }

  if (!page || loading) {
    return (
      <div className="flex min-h-[60dvh] items-center justify-center">
        <p className="text-sm text-muted-foreground">Loading page...</p>
      </div>
    );
  }

  const previousPage = Number(page_id) - 1;
  const nextPage = Number(page_id) + 1;

  return (
    <section className="px-3 bg-background text-foreground">
      {/* Scripture */}
      <article className="space-y-8 pb-20 pt-4">
        {page.content.map((entry) => {
          if (entry.type === "title") {
            return (
              <h2
                key={entry.id}
                className="
                  border-b border-hero pb-5 text-center
                  font-scripture text-2xl font-semibold
                  leading-relaxed
                "
              >
                {entry.text}
              </h2>
            );
          }

          if (entry.type === "speaker") {
            return (
              <p
                key={entry.id}
                className="text-center font-scripture text-xl font-semibold text-hero"
              >
                {entry.text}
              </p>
            );
          }

          return (
            <section
              key={entry.id}
              className="space-y-4 border-b border-border pb-7 last:border-0"
            >
              {/* Sanskrit */}
              <p
                lang="sa"
                className="font-scripture text-2xl leading-[1.9] text-foreground"
              >
                {entry.text}
              </p>

              {/* English translation */}
              {entry.translation && (
                <p
                  lang="en"
                  className="font-reading text-base leading-[1.85] text-muted-foreground"
                >
                  {entry.translation.translation}
                </p>
              )}
            </section>
          );
        })}
      </article>

      {/* Page navigation — above the main BottomNav */}
      <footer
        className="
        pointer-events-none fixed inset-x-0
        bottom-8
        z-30 mx-auto flex w-full max-w-lg
        items-center justify-between px-5
      "
      >
        {/* Previous page */}
        {page.page_number > 1 ? (
          <Link
            href={`/puranas/${page.book_id}/${previousPage}`}
            aria-label="Previous page"
            className="
            pointer-events-auto grid size-14 place-items-center
            rounded-full bg-primary text-primary-foreground
            shadow-lg transition-transform active:scale-90
          "
          >
            <ChevronLeft size={26} />
          </Link>
        ) : (
          <button
            type="button"
            disabled
            aria-label="Previous page"
            className="
            grid size-14 place-items-center rounded-full
            bg-primary text-primary-foreground opacity-30
          "
          >
            <ChevronLeft size={26} />
          </button>
        )}

        {/* Next page */}
        <Link
          href={`/puranas/${page.book_id}/${nextPage}`}
          aria-label="Next page"
          className="
            pointer-events-auto flex h-14 items-center justify-center
            gap-3 rounded-full bg-primary px-5 text-primary-foreground
            shadow-lg transition-transform active:scale-90
          "
        >
          <span className="whitespace-nowrap text-sm font-bold">
            Page {page.page_number}
          </span>

          <ChevronRight size={26} className="shrink-0" />
        </Link>
      </footer>
    </section>
  );
}
