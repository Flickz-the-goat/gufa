export const PAGE_WIDTH = 794;
export const PAGE_HEIGHT = 1123;

export const pdfStyles = `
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
