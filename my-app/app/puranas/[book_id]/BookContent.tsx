"use client";
import type { ListItem } from "@/lib/list-item";
import List from "@/components/shared/List";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";
import { apiUrl } from "@/lib/api-url";
import { useSearchParams, useParams } from "next/navigation";

import { deviBhagvatam } from "@/lib/books/collections";
import type { BookPage } from "@/lib/books/types";

export default function BookContent() {
  const { book_id } = useParams<{ book_id: string }>();
  const searchParams = useSearchParams();
  const collectionId = searchParams.get("collection_id") || deviBhagvatam.id;
  const book_name = searchParams.get("name");

  const [pages, setPages] = useState<ListItem[]>();
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchPages() {
      try {
        const response = await fetch(apiUrl(`/books/${book_id}/pages`), {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Failed to fetch pages");
        }

        const data = await response.json();
        if (controller.signal.aborted) return;

        const pages_list: ListItem[] = [];
        data.pages.map((page: BookPage) => {
          pages_list.push({
            id: page.id,
            name: `Page ${page.id}`,
            endpoint: `/puranas/${page.book_id}/${page.page_number}`,
          });
        });

        setPages(pages_list);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchPages();
  }, [book_id]);

  if (!pages || loading) {
    return <div></div>;
  }

  return (
    <section>
      <Link
        href={`/collections/${encodeURIComponent(collectionId)}`}
        className="flex w-fit items-center gap-2 my-4 text-sm font-medium text-primary transition-colors hover:text-white px-3"
      >
        <ArrowLeft size={14} />
        Books
      </Link>

      <List
        list={pages}
        list_name={`${book_name?.split("/")[0]}`}
        list_desc=""
        search={true}
      />
    </section>
  );
}
