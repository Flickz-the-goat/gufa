import CollectionFolder from "@/components/puranas/CollectionFolder";
import { collections } from "@/lib/books/collections";
import styles from "./BooksPage.module.css";

export default function CollectionsPage() {
  return (
    <section
      className={`@container mx-auto flex w-full max-w-lg flex-col gap-5 px-3 py-4 ${styles.page}`}
    >
      <header className={styles.header}>
        <h1 className={styles.heading}>PURANAS</h1>
      </header>
      <ul className="grid gap-5">
        {collections.map((collection) => (
          <li key={collection.id}>
            <CollectionFolder collection={collection} />
          </li>
        ))}
      </ul>
    </section>
  );
}
