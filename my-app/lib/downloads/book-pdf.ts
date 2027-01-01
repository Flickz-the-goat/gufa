import type { Book, PageContent, TextEntry } from "@/lib/books/types";
import { displayPdf } from "./display-pdf";
import { PAGE_HEIGHT, PAGE_WIDTH, pdfStyles } from "./pdf-layout";

const BACKGROUND = "#111827";

function createElement(
  tag: string,
  className: string,
  text?: string
): HTMLElement {
  const element = document.createElement(tag);
  element.className = className;

  if (text) element.textContent = text;

  return element;
}

function renderEntry(entry: TextEntry): HTMLElement {
  const wrapper = document.createElement("div");

  if (entry.type === "title") {
    wrapper.className = "pdf-title";
    wrapper.textContent = entry.text;
  }

  if (entry.type === "speaker") {
    wrapper.className = "pdf-speaker";
    wrapper.textContent = entry.text;
  }

  if (entry.type === "text") {
    wrapper.className = "pdf-text-entry";

    wrapper.appendChild(
      createElement("div", "pdf-sanskrit", entry.text)
    );

    if (entry.translation?.translation) {
      wrapper.appendChild(
        createElement(
          "div",
          "pdf-translation",
          entry.translation.translation
        )
      );
    }
  }

  return wrapper;
}

function createPdfPage(footerText: string) {
  const section = createElement("section", "pdf-page");
  const content = createElement("div", "pdf-content");

  section.appendChild(content);

  section.appendChild(
    createElement("div", "pdf-footer", footerText)
  );

  return { section, content };
}

export async function generateBookPdf(
  book: Book,
  pages: PageContent[],
  pdfWindow: Window,
  onRenderProgress?: (current: number, total: number) => void
) {
  const { default: html2canvas } = await import("html2canvas-pro");
  const { jsPDF } = await import("jspdf");

  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
    compress: true,
  });

  const container = document.createElement("div");

  container.className = "pdf-document";

  container.style.cssText = `
    position: absolute;
    top: 0;
    left: 0;
    z-index: -1;
    pointer-events: none;
    width: ${PAGE_WIDTH}px;
  `;

  const style = document.createElement("style");

  style.textContent = pdfStyles;
  container.appendChild(style);
  document.body.appendChild(container);

  let pdfPageCount = 0;

  // Capture only one physical PDF page at a time.
  async function addPageToPdf(section: HTMLElement) {
    if (pdfWindow.closed) {
      throw new Error("The PDF tab was closed.");
    }

    await document.fonts.ready;

    const canvas = await html2canvas(section, {
      scale: 1.5,
      useCORS: true,
      backgroundColor: BACKGROUND,
      width: PAGE_WIDTH,
      height: PAGE_HEIGHT,
      windowWidth: PAGE_WIDTH,
      windowHeight: PAGE_HEIGHT,
      logging: false,
    });

    try {
      const image = canvas.toDataURL("image/jpeg", 0.95);

      if (pdfPageCount > 0) {
        pdf.addPage();
      }

      pdf.addImage(
        image,
        "JPEG",
        0,
        0,
        pdf.internal.pageSize.getWidth(),
        pdf.internal.pageSize.getHeight()
      );

      pdfPageCount++;
    } finally {
      // Release canvas memory after each page.
      canvas.width = 0;
      canvas.height = 0;
    }

    section.remove();
  }

  try {
    await document.fonts.load(
      '25px "Noto Sans Devanagari"',
      "श्रीमद्देवीभागवतम्"
    );

    await document.fonts.ready;

    // Cover page
    const cover = createElement(
      "section",
      "pdf-page pdf-cover"
    );

    const frame = createElement("div", "pdf-cover-frame");

    const inner = createElement("div", "pdf-cover-inner");

    // Separate the book title and Skandha number.
    const [bookTitle, ...volumeParts] = book.name.split("/");

    const volume = volumeParts.join("/").trim();
    inner.append(
      createElement(
        "div",
        "pdf-cover-invocation",
        "॥ श्रीः ॥"
      ),
      createElement(
        "div",
        "pdf-cover-sanskrit",
        "श्रीमद्देवीभागवतम्"
      ),
      createElement(
        "h1",
        "pdf-cover-title",
        bookTitle.trim()
      ),
      createElement(
        "div",
        "pdf-cover-rule"
      ),
      createElement(
        "div",
        "pdf-cover-volume",
        volume
      ),
      createElement(
        "div",
        "pdf-cover-subtitle",
        "Original Sanskrit\n& English Translation"
      )
    );
    frame.appendChild(inner);
    cover.appendChild(frame);
    container.appendChild(cover);
    await addPageToPdf(cover);

    // Render each original book page.
    for (let i = 0; i < pages.length; i++) {
      const page = pages[i];

      onRenderProgress?.(i + 1, pages.length);

      const footerText = `Page ${page.page_number}`;

      let current = createPdfPage(footerText);

      container.appendChild(current.section);

      for (const entry of page.content) {
        const entryElement = renderEntry(entry);

        current.content.appendChild(entryElement);

        await document.fonts.ready;

        // Check whether the entry fits on this PDF page.
        if (
          current.content.scrollHeight >
          current.content.clientHeight
        ) {
          entryElement.remove();

          if (!current.content.children.length) {
            throw new Error(
              `Entry ${entry.id} is too large to fit on a PDF page.`
            );
          }

          // Save the completed physical PDF page.
          await addPageToPdf(current.section);

          // Start a continuation page.
          current = createPdfPage(
            `${footerText} (continued)`
          );

          container.appendChild(current.section);

          current.content.appendChild(entryElement);

          if (
            current.content.scrollHeight >
            current.content.clientHeight
          ) {
            throw new Error(
              `Entry ${entry.id} is too large to fit on a PDF page.`
            );
          }
        }
      }

      // Save the final physical page for this book page.
      await addPageToPdf(current.section);
    }

    pdf.setProperties({
      title: book.name,
    });

    const pdfBlob = pdf.output("blob");

    console.log(`Generated ${pdfPageCount} PDF pages`);

    // Display the PDF in the already opened tab.
    displayPdf(pdfBlob, book, pdfWindow);

  } finally {
    container.remove();
  }
}
