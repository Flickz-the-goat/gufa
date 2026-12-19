"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  ChevronLeft,
  Search,
} from "lucide-react";
import SectionTitle from "./SectionTitle";

export interface ListType {
  id: string | number;
  name: string;
  endpoint: string;
}

interface ListProps {
  list: ListType[];
  list_name: string;
  list_desc: string;
  search?: boolean;
}

const PAGE_SIZE = 10;

export default function List({
  list,
  list_name,
  list_desc,
  search,
}: ListProps) {
  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredList = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return list.filter((item) =>
      item.name.toLowerCase().includes(normalizedQuery)
    );
  }, [list, query]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredList.length / PAGE_SIZE)
  );

  const activePage = Math.min(currentPage, totalPages);

  const visibleItems = filteredList.slice(
    (activePage - 1) * PAGE_SIZE,
    activePage * PAGE_SIZE
  );

  return (
    <section className="w-full space-y-2">
     <SectionTitle text={list_name} />
      <p className="px-2 text-sm text-gray-400">{list_desc}</p>

      {search && (
        <div className="relative my-4">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-amber-500"
          />

          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Search"
            aria-label="Search list items"
            className="w-full rounded-md border border-amber-500 bg-transparent py-3 pl-10 pr-4 text-white outline-none placeholder:text-amber-500 focus:ring-1 focus:ring-amber-500"
          />
        </div>
      )}

 
      <div className="mt-2 flex flex-col">
        {visibleItems.map((item) => (
          <Link
            href={item.endpoint}
            key={item.id}
            className="flex items-center justify-between border-b border-gray-200/15 px-2 py-4 text-2xl font-semibold text-white transition-colors hover:bg-white/5"
          >
            <span>{item.name}</span>
            <ChevronRight size={20} className="text-gray-400" />
          </Link>
        ))}

        {visibleItems.length === 0 && (
          <p className="py-10 text-center text-sm text-gray-400">
            No items found.
          </p>
        )}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-gray-200/15 py-4 mb-4">
          <span className="text-sm text-gray-400">
            Page {activePage} of {totalPages}
          </span>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() =>
                setCurrentPage((page) => Math.max(1, page - 1))
              }
              disabled={activePage === 1}
              aria-label="Previous page"
              className="flex size-10 items-center justify-center rounded-md border border-gray-200/15 text-white transition-colors hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              type="button"
              onClick={() =>
                setCurrentPage((page) =>
                  Math.min(totalPages, page + 1)
                )
              }
              disabled={activePage === totalPages}
              aria-label="Next page"
              className="flex size-10 items-center justify-center rounded-md border 
              text-black bg-amber-500 transition-colors disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

