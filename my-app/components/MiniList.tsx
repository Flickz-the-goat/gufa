"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  ChevronLeft,
  Search,
} from "lucide-react";
import SectionTitle from "./SectionTitle";
import { ListType } from "./List";

interface ListProps {
  list: ListType[];
  list_name: string;
  list_desc: string;
  search?: boolean;
}

const PAGE_SIZE = 10;

export default function MiniList({
  list,
  list_name,
  list_desc,
  search,
}: ListProps) {

  return (
    <section className="w-full space-y-2">
      <SectionTitle text={list_name} />
      <p className="px-2 text-sm text-gray-400">{list_desc}</p>

      <div className="mt-2 flex flex-col">
        {list.map((item) => (
          <Link
            href={item.endpoint}
            key={item.id}
            className="flex items-center justify-between border-b border-gray-200/15 
            px-2 py-4 text-xl font-semibold text-white transition-colors hover:bg-white/5"
          >
            <span>{item.name}</span>
            <ChevronRight size={20} className="text-gray-400" />
          </Link>
        ))}

        {list.length === 0 && (
          <p className="py-10 text-center text-sm text-gray-400">
            No items found.
          </p>
        )}
      </div>
   </section>
  );
}

