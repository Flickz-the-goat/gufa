'use client'
import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import { apiUrl } from "@/lib/api-url";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Text } from "lucide-react";
import { useStatus } from "@/lib/status_context";

interface Translation
 {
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

export default function Page(){
  const {page_id} = useParams<{page_id: string}>()

  const [page, setPage] = useState<PageContent | null>(null);
  const [loading, setLoading] = useState<boolean>(true)
  const {updateStatus} = useStatus()

  useEffect(() => {
    const controller = new AbortController();

    async function fetchPage() {
      try {
        const response = await fetch(
          apiUrl(`/pages/${page_id}/content`),
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to load page");
        }

        const data: PageContent = await response.json();

        if (controller.signal.aborted) return;

        setPage(data);

      } catch (err) {
        if (controller.signal.aborted) return;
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
  if (!page) return;

  updateStatus({
    book_id: page.book_id,
    page_num: page.page_number,
    endpoint: window.location.pathname,
  });

}, [page, page_id, updateStatus]);

  if(!page || loading){
    return (
     <div className="min-h-screen bg-[#151e2c] flex items-center justify-center">
        <p className="text-gray-400">Loading page...</p>
      </div>
    )
  }
  const previousPage = Number(page_id) - 1;
  const nextPage = Number(page_id) + 1;

  return (
    <>
      <article className="py-6 space-y-8">
        {page.content.map((entry) => {
          if (entry.type === "title") {
            return (
              <h2
                key={entry.id}
                className="text-2xl font-medium text-center border-b border-white/15 pb-4"
              >
                {entry.text}
              </h2>
            );
          }

          if (entry.type === "speaker") {
            return (
              <p
                key={entry.id}
                className="text-xl font-medium text-amber-500 text-center"
              >
                {entry.text}
              </p>
            );
          }

          return (
            <section
              key={entry.id}
              className="space-y-5 border-b border-white/15 pb-8 last:border-0"
            >
              {/* Sanskrit */}
              <p className="font-serif text-2xl leading-[1.9] text-gray-100">
                {entry.text}
              </p>

              {/* Translation */}
              {entry.translation && (
                <p className="text-base leading-7 text-gray-400">
                  {entry.translation.translation}
                </p>
              )}
            </section>
          );
        })}
      </article>

      <footer className="fixed bottom-0 left-0 z-30 w-full border-t border-white/15 bg-[#151e2c]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-5 py-3">

        <div className="flex gap-2">
          <Link
            href={`/puranas/${page.book_id}`}
            className="flex items-center text-sm font-medium text-gray-200/10 border rounded-lg p-2 size-8"
          >
          <Text className="size-4"/>
          </Link>
        {
          page.page_number !== 1 && (<Link
            href={`/puranas/${page.book_id}/${previousPage}`}
            aria-label="Previous page"
            className="flex size-8 items-center gap-2 rounded-lg border border-gray-400 p-2 text-gray-400"
          >
            <ChevronLeft size={20} />
          </Link>
          )
        }
        </div>

          {/* Page number */}
          <span className="text-sm text-gray-400">
            Page {page.page_number}
          </span>

          {/* Next */}
          <Link
            href={`/puranas/${page.book_id}/${nextPage}`}
            aria-label="Next page"
            className="flex size-8 items-center gap-2 rounded-lg bg-amber-500 p-2 text-amber-500"
          >
            <ChevronRight className="size-4 stroke-black" />
          </Link>

        </div>
      </footer>
    </>
  );
}


