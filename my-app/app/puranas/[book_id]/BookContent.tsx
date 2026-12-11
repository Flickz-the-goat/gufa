"use client"
import List, { ListType } from "@/components/List";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";
import { apiUrl } from "@/lib/api-url";
import { useSearchParams, useParams } from "next/navigation";

interface Page {
  id: number;
  book_id: number;
  page_number: number;
}

export default function BookContent() {
  const { book_id } = useParams<{book_id: string}>();
  const searchParams = useSearchParams();
  const book_name = searchParams.get("name");

  const [pages, setPages] = useState<ListType[]>()
  const [loading, setLoading] = useState<boolean>(true)

   useEffect(() => {
      const controller = new AbortController();

      async function fetchPages() {
        try {
          const response = await fetch(
            apiUrl(`/books/${book_id}/pages`),
            { signal: controller.signal }
          );

          if (!response.ok) {
            throw new Error("Failed to fetch pages");
          }

          const data = await response.json();
          if (controller.signal.aborted) return;

          const pages_list: ListType[] = []
          data.pages.map((page: Page) => {
            pages_list.push({
              id: page.id, 
              name: `Page ${page.id}`,
              endpoint: `/puranas/${page.book_id}/${page.page_number}`
            })
          })

          setPages(pages_list)

        } finally {
          if (!controller.signal.aborted) {
            setLoading(false);
          }
        }
      }

      fetchPages();
    }, [book_id]);

  if(!pages || loading){
    return (
      <div></div>
    )
  }

  return (
    <section>
        <Link
          href="/puranas"
          className="flex w-fit items-center gap-2 my-4 text-sm font-medium text-gray-400 transition-colors hover:text-white"
        >
          <ArrowLeft size={14} />
          Puranas
        </Link>


    <List list={pages} list_name={`${book_name}`}   list_desc="" search={true}/>

    </section>
  )
}
