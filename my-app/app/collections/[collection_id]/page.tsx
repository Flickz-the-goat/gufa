import { Suspense } from "react";
import { notFound } from "next/navigation";
import { collections } from "@/lib/books/collections";
import BooksPage from "./BooksPage";
import styles from "../BooksPage.module.css";

export function generateStaticParams() {
  return collections.map(({ id }) => ({ collection_id: id }));
}

async function CollectionBooks({ params }: Pick<PageProps<"/collections/[collection_id]">, "params">) {
  const { collection_id } = await params;
  const collection = collections.find(({ id }) => id === collection_id);
  if (!collection) notFound();

  return <BooksPage collection={collection} />;
}

export default function CollectionPage({ params }: PageProps<"/collections/[collection_id]">) {
  return (
    <Suspense fallback={<p role="status" className={styles.status}>Loading collection…</p>}>
      <CollectionBooks params={params} />
    </Suspense>
  );
}
