"use client";

import { useEffect, useState } from "react";
import { apiUrl } from "@/lib/api-url";
import { downloadBook } from "@/lib/downloads/download-book";

interface Book {
  id: number;
  name: string;
}

export default function DownloadPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [downloading, setDownloading] = useState<number | null>(null);
  const [progress, setProgress] = useState({
    current: 0,
    total: 0,
    status: "",
  });

  const [downloadError, setDownloadError] = useState<string | null>(null);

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

        const data = await response.json();
        if (controller.signal.aborted) return;

        setBooks(data.books);
      } catch (err) {
        if (controller.signal.aborted) return;

        setError(
          err instanceof Error ? err.message : "Something went wrong"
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

const handleDownload = async (book: Book) => {
  if (downloading !== null) return;

  const pdfWindow = window.open("about:blank", "_blank");

  if (!pdfWindow) {
    setDownloadError("Please allow pop-ups to open the PDF.");
    return;
  }

  try {
    setDownloading(book.id);
    setDownloadError(null);

    const doc = pdfWindow.document;

    doc.title = "Generating PDF...";

    doc.body.style.cssText = `
      background: #111827;
      color: #f9fafb;
      font-family: Arial, sans-serif;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      margin: 0;
    `;

    const message = doc.createElement("h2");

    message.textContent = "Preparing your book...";

    doc.body.replaceChildren(message);

    await downloadBook(
      book,
      (progress) => {
        setProgress(progress);

        if (!pdfWindow.closed) {
          message.textContent = progress.status;
        }
      },
      pdfWindow
    );

  } catch (err) {
    console.error("PDF generation failed:", err);

    const errorMessage =
      err instanceof Error ? err.message : "Download failed";

    setDownloadError(errorMessage);

    if (!pdfWindow.closed) {
      pdfWindow.document.title = "PDF generation failed";

      pdfWindow.document.body.textContent = errorMessage;
    }

  } finally {
    setDownloading(null);
  }
};

  return (
  <section className="mx-auto w-full max-w-3xl px-6 py-4">
    <div className="mb-4">
      <h1 className="text-2xl font-extrabold">
        Download Books
      </h1>
      <p className="mt-2 text-sm text-gray-200/70">
        Download books to read them offline.
      </p>
    </div>

    {loading ? (
      <p className="text-sm text-muted-foreground">
        Loading books...
      </p>
    ) : error ? (
      <p className="text-sm text-red-400">{error}</p>
    ) : books.length === 0 ? (
      <p className="text-sm text-muted-foreground">
        No books available.
      </p>
    ) : (
      <div>
        {books.map((book) => (
          <div key={book.id}>
            <button
              onClick={() => handleDownload(book)}
              disabled={downloading !== null}
              className="group flex w-full items-center justify-between py-4 text-left transition-colors hover:bg-muted/50 disabled:opacity-50"
            >
              <div>
                <h2 className="font-bold text-xl text-clip">
                  {book.name}
                </h2>
              </div>

              <span className="rounded-full border-dotted border-white px-3 py-1 border-2 text-sm text-muted-foreground transition-colors group-hover:text-foreground">
                {downloading === book.id ? "..." : "↓"}
              </span>
            </button>

            {downloading === book.id && (
              <div className="pb-4">
                <div className="flex justify-between text-xs text-gray-200/70 mb-2">
                  <span>{progress.status}</span>
                  <span>
                    {progress.total > 0
                      ? `${progress.current}/${progress.total}`
                      : ""}
                  </span>
                </div>

                <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-500 rounded-full transition-all duration-300"
                    style={{
                      width: `${
                        progress.total
                          ? (progress.current / progress.total) * 100
                          : 0
                      }%`,
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    )}
  </section>
);

}
