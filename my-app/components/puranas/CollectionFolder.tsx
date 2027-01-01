import Link from "next/link";
import type { Collection } from "@/lib/books/collections";
import { folderVariants } from "./FolderVariants";
import styles from "./CollectionFolder.module.css";
import ThemeArtwork from "./ThemeArtwork";

export default function CollectionFolder({
  collection,
}: {
  collection: Collection;
}) {
  const variant = folderVariants[collection.variant];

  return (
    <Link
      href={`/collections/${collection.id}`}
      className={`${styles.folder} ${variant?.className ?? ""}`}
      aria-label={collection.name}
    >
      <span className={styles.sheets} aria-hidden="true" />

      <div className={`hero-sky ${styles.pocket}`}>
        {variant && (
          <ThemeArtwork className={styles.print}>
            <variant.Artwork />
          </ThemeArtwork>
        )}
        <h2 className={styles.title}>{collection.name}</h2>
        <span className={styles.action} />
      </div>
    </Link>
  );
}
