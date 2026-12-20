export interface Translation {
  id: number;
  text_id: number;
  translation: string;
}

export interface TextEntry {
  id: number;
  page_id: number;
  type: "title" | "speaker" | "text";
  text: string;
  translation: Translation | null;
}

export interface PageContent {
  page_id: number;
  book_id: number;
  page_number: number;
  content: TextEntry[];
}

interface Book {
  id: number;
  name: string;
}

const PAGE_WIDTH = 794;
const PAGE_HEIGHT = 1123;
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

function displayPdf(
  blob: Blob,
  book: Book,
  pdfWindow: Window
) {
  if (pdfWindow.closed) {
    throw new Error("The PDF tab was closed.");
  }

  if (!blob.size) {
    throw new Error("The generated PDF is empty.");
  }

  const pdfUrl = URL.createObjectURL(blob);

  const doc = pdfWindow.document;

  doc.title = book.name;

  doc.body.replaceChildren();

  doc.body.style.cssText = `
    margin: 0;
    height: 100vh;
    display: flex;
    flex-direction: column;
    background: #111827;
    color: white;
    font-family: Arial, sans-serif;
  `;

  // Toolbar
  const toolbar = doc.createElement("div");

  toolbar.style.cssText = `
    padding: 12px 20px;
    display: flex;
    align-items: center;
    gap: 20px;
    background: #1f2937;
    flex-shrink: 0;
  `;

  // Book title
  const title = doc.createElement("span");
  title.textContent = book.name;
  title.style.flex = "1";

  // Download fallback
  const downloadLink = doc.createElement("a");

  downloadLink.href = pdfUrl;
  downloadLink.download =
    book.name.replace(/[\\/:*?"<>|]/g, "_") + ".pdf";

  downloadLink.textContent = "Download PDF";
  downloadLink.style.color = "#f59e0b";

  // Open directly in browser PDF viewer
  const openLink = doc.createElement("a");

  openLink.href = pdfUrl;
  openLink.target = "_blank";
  openLink.rel = "noopener";
  openLink.textContent = "Open PDF";
  openLink.style.color = "#f59e0b";

  toolbar.append(title, downloadLink, openLink);

  // Embedded native PDF viewer
  const iframe = doc.createElement("iframe");

  iframe.title = book.name;

  iframe.style.cssText = `
    width: 100%;
    flex: 1;
    min-height: 0;
    border: none;
    display: block;
  `;

  doc.body.append(toolbar, iframe);

  iframe.src = pdfUrl;

  console.log("PDF generated:", {
    size: blob.size,
    type: blob.type,
    url: pdfUrl,
  });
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

  style.textContent = `
    .pdf-document {
      background: #111827;
      color: #f5efe5;
      font-family: "Lora", Georgia, serif;
    }

    .pdf-page {
      width: ${PAGE_WIDTH}px;
      height: ${PAGE_HEIGHT}px;
      box-sizing: border-box;
      padding: 42px 48px 38px;
      background: #111827;
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }

    /* Interior page header */

    .pdf-header {
      font-family: "Lora", Georgia, serif;
      font-size: 10px;
      letter-spacing: 3px;
      text-align: center;
      color: #c8a66a;
      padding-bottom: 12px;
      margin-bottom: 20px;
      border-bottom: 1px solid #374151;
      flex-shrink: 0;
    }

    .pdf-content {
      flex: 1;
      min-height: 0;
      display: flow-root;
      overflow: hidden;
    }

    /* Chapter headings */

    .pdf-title {
      font-family: "Noto Serif Devanagari", serif !important;
      font-size: 23px;
      font-weight: 600;
      text-align: center;
      line-height: 1.65;
      padding: 10px 0 12px;
      margin: 12px 0 20px;
      color: #e3c58b;
      border-bottom: 1px solid #374151;
    }

    /* Speaker headings */

    .pdf-speaker {
      font-family: "Noto Serif Devanagari", serif !important;
      font-size: 19px;
      font-weight: 600;
      text-align: center;
      color: #d4af72;
      margin: 20px 0 16px;
      line-height: 1.5;
    }

    /* Shloka container */

    .pdf-text-entry {
      margin: 0 0 18px;
      padding-bottom: 12px;
      border-bottom: 1px solid #263244;
    }

    /* Original Sanskrit */

    .pdf-sanskrit {
      font-family: "Noto Serif Devanagari", serif !important;
      font-weight: 400;
      font-size: 20px;
      line-height: 1.55;
      color: #f5efe5;
      white-space: pre-wrap;
      overflow-wrap: break-word;
      letter-spacing: 0;
    }

    /* English translation */

    .pdf-translation {
      font-family: "Lora", Georgia, serif !important;
      font-weight: 400;
      font-size: 15px;
      line-height: 1.55;
      color: #c4cbd5;
      margin-top: 8px;
      white-space: pre-wrap;
      overflow-wrap: break-word;
      letter-spacing: 0;
    }

    /* Footer */

    .pdf-footer {
      font-family: "Lora", Georgia, serif;
      text-align: center;
      color: #9ca3af;
      font-size: 11px;
      padding-top: 12px;
      border-top: 1px solid #374151;
      margin-top: 16px;
      flex-shrink: 0;
    }

    /* Cover page */

    .pdf-cover {
      padding: 42px;
    }

    .pdf-cover-frame {
      flex: 1;
      border: 1px solid #ad8951;
      padding: 18px;
      display: flex;
      box-sizing: border-box;
    }

    .pdf-cover-inner {
      flex: 1;
      border: 1px solid #675638;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 40px;
    }

    .pdf-cover-invocation {
      font-family: "Noto Serif Devanagari", serif;
      font-size: 26px;
      color: #d4af72;
      margin-bottom: 45px;
    }

    .pdf-cover-sanskrit {
      font-family: "Noto Serif Devanagari", serif;
      font-size: 36px;
      font-weight: 600;
      color: #e3c58b;
      line-height: 1.6;
      margin-bottom: 30px;
    }

    .pdf-cover-title {
      font-family: "Lora", Georgia, serif !important;
      font-size: 44px;
      font-weight: 600;
      line-height: 1.35;
      color: #f5ebd8;
      margin: 0;
    }

    .pdf-cover-rule {
      width: 180px;
      height: 1px;
      background: #ad8951;
      margin: 30px 0;
    }

    .pdf-cover-volume {
      font-family: "Lora", Georgia, serif;
      font-size: 22px;
      font-weight: 400;
      letter-spacing: 4px;
      text-transform: uppercase;
      color: #d4af72;
    }

    .pdf-cover-subtitle {
      font-family: "Lora", Georgia, serif;
      font-size: 15px;
      line-height: 1.8;
      color: #b5beca;
      margin-top: 55px;
      white-space: pre-line;
    }
  `;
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

