"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, ChevronLeft, Search } from "lucide-react";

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
  heroImage?: string;
}

const PAGE_SIZE = 10;

export default function List({
  list,
  list_name,
  list_desc,
  search,
  heroImage,
}: ListProps) {
  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredList = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return list.filter((item) =>
      item.name.toLowerCase().includes(normalizedQuery),
    );
  }, [list, query]);

  const totalPages = Math.max(1, Math.ceil(filteredList.length / PAGE_SIZE));

  const activePage = Math.min(currentPage, totalPages);

  const visibleItems = filteredList.slice(
    (activePage - 1) * PAGE_SIZE,
    activePage * PAGE_SIZE,
  );

  return (
    <section className="@container flex w-full flex-col gap-4 px-3">
      {/* Hero */}
      <div
        className={`relative isolate overflow-hidden ${
          heroImage ? "pb-[20cqw]" : ""
        }`}
      >
        <h1
          className="
            font-display text-hero uppercase
            text-[clamp(3rem,20cqw,8rem)]
            leading-none tracking-tight
          "
        >
          {list_name}
        </h1>

        {heroImage && (
          <div className="pointer-events-none absolute bottom-0 right-0 z-10 h-[85%] w-[90%]">
            <Image
              src={heroImage}
              alt=""
              fill
              sizes="(max-width: 512px) 90vw, 460px"
              className="object-contain object-right-bottom"
            />
          </div>
        )}
      </div>

      {list_desc && (
        <p className="text-sm font-medium text-muted-foreground">{list_desc}</p>
      )}

      {/* Search */}
      {search && (
        <div className="relative">
          <Search
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground"
          />

          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Search"
            aria-label="Search list items"
            className="
              w-full rounded-full border border-foreground
              bg-transparent py-3 pl-11 pr-4
              text-sm font-semibold text-foreground
              outline-none placeholder:text-muted-foreground
              focus-visible:ring-2 focus-visible:ring-ring
            "
          />
        </div>
      )}

      {/* List */}
      <div className="flex flex-col border-t border-border">
        {visibleItems.map((item) => (
          <Link
            href={item.endpoint}
            key={item.id}
            className="
              group flex min-h-12 items-center justify-between
              gap-4 border-b border-border py-3.5
              text-xl font-bold text-foreground
              transition-colors hover:bg-secondary
            "
          >
            <span>{item.name}</span>

            <ChevronRight
              size={20}
              className="shrink-0 transition-transform group-hover:translate-x-1"
            />
          </Link>
        ))}

        {visibleItems.length === 0 && (
          <p className="py-10 text-center text-sm text-muted-foreground">
            No items found.
          </p>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between pb-4">
          <span className="text-sm font-medium text-muted-foreground">
            Page {activePage} of {totalPages}
          </span>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setCurrentPage(Math.max(1, activePage - 1))}
              disabled={activePage === 1}
              aria-label="Previous page"
              className="
                grid size-10 place-items-center rounded-full
                border border-border transition-transform active:scale-90
                disabled:cursor-not-allowed disabled:opacity-30
              "
            >
              <ChevronLeft size={20} />
            </button>

            <button
              type="button"
              onClick={() =>
                setCurrentPage(Math.min(totalPages, activePage + 1))
              }
              disabled={activePage === totalPages}
              aria-label="Next page"
              className="
                grid size-10 place-items-center rounded-full
                bg-primary text-primary-foreground
                transition-transform active:scale-90
                disabled:cursor-not-allowed disabled:opacity-30
              "
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
