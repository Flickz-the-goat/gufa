import { apiUrl } from "@/lib/api-url";
import { generateBookPdf } from "./book-pdf";
import type { Book, BookPage, PageContent } from "@/lib/books/types";

interface DownloadProgress {
  current: number;
  total: number;
  status: string;
}

export async function downloadBook(
  book: Book,
  onProgress: (progress: DownloadProgress) => void,
  pdfWindow: Window
) {
  const pagesResponse = await fetch(
    apiUrl(`/books/${book.id}/pages`)
  );

  if (!pagesResponse.ok) {
    throw new Error("Failed to fetch book pages");
  }

  const pagesData = await pagesResponse.json();

  const pages: BookPage[] = pagesData.pages;

  if (!pages.length) {
    throw new Error("This book has no pages");
  }

  pages.sort((a, b) => a.page_number - b.page_number);

  // Testing: fetch only the first five pages.
  //const selectedPages = pages.slice(0, 5);

  const selectedPages = pages;

  const total = selectedPages.length;

  const content: PageContent[] = [];

  for (let i = 0; i < total; i++) {
    const page = selectedPages[i];

    onProgress({
      current: i,
      total,
      status: `Fetching page ${i + 1} of ${total}`,
    });

    const response = await fetch(
      apiUrl(`/pages/${page.id}/content`)
    );

    if (!response.ok) {
      throw new Error(
        `Failed to fetch page ${page.page_number}`
      );
    }

    const pageContent: PageContent = await response.json();

    content.push(pageContent);
  }

  content.sort((a, b) => a.page_number - b.page_number);

  onProgress({
    current: 0,
    total,
    status: "Building PDF...",
  });

  await generateBookPdf(
    book,
    content,
    pdfWindow,
    (current, total) => {
      onProgress({
        current,
        total,
        status: `Rendering book page ${current} of ${total}`,
      });
    }
  );

  onProgress({
    current: total,
    total,
    status: "PDF ready",
  });
}
