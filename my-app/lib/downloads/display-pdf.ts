import type { Book } from "@/lib/books/types";

export function displayPdf(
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
