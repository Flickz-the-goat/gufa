import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface ListProps {
  list: string[];
  list_name: string;
}

function formatName(name: string) {
  return name
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export default function List({ list, list_name }: ListProps) {
  return (
    <section className="w-full space-y-2">
      <p className="text-lg font-semibold tracking-wide text-mauve-50 uppercase">
        {list_name}
      </p>
      <p className="text-gray-400 text-sm">Practice makes perfect</p>

      <div className="flex flex-col mt-2">
        {list.map((item) => (
          <Link
            href={`/sadhana/${item}`}
            key={item}
            className="flex items-center justify-between border-b border-gray-200/15 px-2 py-4 text-2xl font-semibold text-white transition-colors hover:bg-white/5"
          >
            <span>{formatName(item)}</span>
            <ChevronRight size={20} className="text-gray-400" />
          </Link>
        ))}
      </div>
    </section>
  );
}

