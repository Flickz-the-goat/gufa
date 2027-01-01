import Link from "next/link";
import type { ListItem } from "@/lib/list-item";
import styles from "./BookCover.module.css";

// Preserve the existing collection / title / volume naming convention.
function parseBookName(name: string) {
  const parts = name
    .split("/")
    .map((part) => part.trim())
    .filter(Boolean);
  const collection = parts.length > 1 ? parts.slice(0, -1).join(" / ") : "";
  const title = parts[parts.length - 1] ?? name;
  const volume = title.match(/^(.+?)\s+(\d+)$/);

  return {
    collection,
    title,
    volumeName: volume?.[1],
    volumeNumber: volume?.[2],
  };
}

// Quiet, theme-specific linework, like a motif stamped into the cover.
function CoverArtwork() {
  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={styles.coverArt}
    >
      <g className={styles.bauhaus}>
        <circle cx="80" cy="80" r="67" />
        <circle cx="80" cy="80" r="43" />
        <path d="M80 0V160 M0 80H160 M13 13H80V80H147V147H80" />
        <path d="M13 147L147 13" strokeDasharray="3 5" />
      </g>
      <g className={styles.lotus}>
        <circle cx="80" cy="80" r="70" />
        <path d="M80 133C47 98 46 58 80 15C114 58 113 98 80 133Z" />
        <path d="M80 133C35 119 16 78 23 43C64 45 92 85 80 133Z" />
        <path d="M80 133C125 119 144 78 137 43C96 45 68 85 80 133Z" />
        <path d="M80 133C44 145 14 125 5 90C40 81 68 97 80 133Z" />
        <path d="M80 133C116 145 146 125 155 90C120 81 92 97 80 133Z" />
        <path d="M80 15V145" strokeDasharray="3 4" />
      </g>
      <g className={styles.archive}>
        <path d="M9 151V85C9 62 24 49 44 48C48 30 65 27 80 8C95 27 112 30 116 48C136 49 151 62 151 85V151Z" />
        <path d="M17 143V86C17 66 30 57 51 55C55 40 66 36 80 20C94 36 105 40 109 55C130 57 143 66 143 86V143Z" />
        <circle cx="80" cy="91" r="26" />
        <path d="M80 53L118 91L80 129L42 91Z M42 91H118 M80 53V129" />
        <path d="M9 151L17 143 M151 151L143 143" />
      </g>
    </svg>
  );
}

export default function BookCover({ book, index }: { book: ListItem; index: number }) {
  const { collection, title, volumeName, volumeNumber } = parseBookName(
    book.name,
  );
  const inverse = index % 4 === 1 || index % 4 === 2;
  const volumeScale = Math.min(
    58,
    116 / Math.max(1, volumeNumber?.length ?? 1),
  );

  return (
    <Link
      href={book.endpoint}
      aria-label={book.name}
      className={`@container hero-sky ${styles.cover} ${
        inverse ? styles.ink : styles.paper
      }`}
    >
      <CoverArtwork />

      {collection && <p className={styles.collection}>{collection}</p>}

      <div className={styles.coverContent}>
        {volumeNumber ? (
          <>
            <h2 className={styles.volumeName}>{volumeName}</h2>
            <span
              className={styles.volumeNumber}
              style={{ fontSize: `clamp(2.65rem, ${volumeScale}cqw, 6.8rem)` }}
            >
              {volumeNumber}
            </span>
          </>
        ) : (
          <h2 className={styles.bookTitle}>{title}</h2>
        )}
      </div>
    </Link>
  );
}
