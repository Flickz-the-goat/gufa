'use client'

import { useState, useRef } from "react";
import Link from "next/link";
import { Menu, X, Trash2 } from "lucide-react";
import { useStatus } from "@/lib/status_context";
import List, { ListType } from "@/components/List";
import SectionTitle from "@/components/SectionTitle";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState<number | null>(null);

  const { status, deleteStatus } = useStatus();

  const pressTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const longPressTriggered = useRef(false);

  const list: ListType[] = [
    {
      id: "sadhana",
      name: "Sadhana",
      endpoint: "/sadhana",
    },
    {
      id: "puranas",
      name: "Puranas",
      endpoint: "/puranas",
    },
    {
      id: "downloads",
      name: "Downloads",
      endpoint: "/downloads"
    }
  ];

  const startPress = (bookId: number) => {
    longPressTriggered.current = false;

    pressTimer.current = setTimeout(() => {
      longPressTriggered.current = true;
      setSelectedBook(bookId);
    }, 500);
  };

  const cancelPress = () => {
    if (pressTimer.current) {
      clearTimeout(pressTimer.current);
      pressTimer.current = null;
    }
  };

  const handleDelete = (bookId: number) => {
    deleteStatus(bookId);
    setSelectedBook(null);
  };

  return (
    <>
      <nav className="sticky top-0 min-w-full z-50 py-4 px-4 border-gray-200/50 border-b bg-[#151e2c]">
        <div className="flex gap-4 items-center justify-between">
          <Link href="/" className="text-xl font-bold">
            Gufa
          </Link>

          <button
            onClick={() => {
              setOpen(!open);
              setSelectedBook(null);
            }}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {open && (
        <div
          className="fixed inset-0 z-40 bg-[#151e2c] overflow-y-auto"
          onClick={() => setSelectedBook(null)}
        >
          <div className="px-5 pt-24 pb-10 space-y-10">

            {/* Navigation */}
            <List
              list={list}
              list_desc=""
              list_name="Main"
            />

            {/* Quick Jump */}
            <section className="space-y-2">
              <SectionTitle text="Quick Jump" />

              <div className="flex flex-wrap gap-3 mx-2">
                {Object.values(status).map((item) => (
                  <div key={item.book_id} className="relative">

                    <Link
                      href={item.endpoint}
                      onClick={(e) => {
                        if (longPressTriggered.current) {
                          e.preventDefault();
                          longPressTriggered.current = false;
                          return;
                        }

                        setOpen(false);
                      }}
                      onTouchStart={() => startPress(item.book_id)}
                      onTouchEnd={cancelPress}
                      onTouchMove={cancelPress}
                      onContextMenu={(e) => {
                        e.preventDefault();
                        setSelectedBook(item.book_id);
                      }}
                      onMouseDown={() => startPress(item.book_id)}
                      onMouseUp={cancelPress}
                      onMouseLeave={cancelPress}
                      className="flex items-center justify-center size-11 rounded-lg bg-amber-500 text-black font-semibold text-sm select-none"
                    >
                      {item.page_num}
                    </Link>

                    {/* Long Press Menu */}
                    {selectedBook === item.book_id && (
                      <div
                        className="px-2 flex items-center absolute top-13 left-0 z-50 w-32 rounded-lg border border-white/10 bg-[#252936] shadow-xl"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <p className="text-sm text-gray-400 px-2 py-1">
                          Page {item.page_num}
                        </p>

                        <button
                          onClick={() => handleDelete(item.book_id)}
                          className="flex-1 flex justify-end items-center gap-2 w-full rounded-md py-2 text-sm text-red-400 hover:bg-white/5"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    )}

                  </div>
                ))}
              </div>

              {Object.keys(status).length === 0 && (
                <p className="text-sm text-gray-500 mx-2">
                  No reading history yet.
                </p>
              )}
            </section>

          </div>
        </div>
      )}
    </>
  );
}

