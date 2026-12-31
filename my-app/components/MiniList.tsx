import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ListType } from "./List";

interface ListProps {
  list: ListType[];
  list_name: string;
  list_desc?: string;
}

export default function MiniList({ list, list_name, list_desc }: ListProps) {
  return (
    <section className="flex w-full flex-col gap-3">
      <h2 className="text-xs font-bold uppercase tracking-[0.2em]">
        {list_name}
      </h2>

      {list_desc && (
        <p className="text-sm text-muted-foreground">{list_desc}</p>
      )}

      <div className="flex flex-col border-t border-border">
        {list.map((item) => (
          <Link
            href={item.endpoint}
            key={item.id}
            className="
              group flex min-h-12 items-center justify-between
              gap-4 border-b border-border py-3.5
              text-base font-bold text-foreground
              transition-colors hover:bg-secondary
            "
          >
            <span>{item.name}</span>

            <ArrowRight
              size={20}
              className="shrink-0 transition-transform group-hover:translate-x-1"
            />
          </Link>
        ))}

        {list.length === 0 && (
          <p className="py-8 text-center text-sm text-muted-foreground">
            No items found.
          </p>
        )}
      </div>
    </section>
  );
}
