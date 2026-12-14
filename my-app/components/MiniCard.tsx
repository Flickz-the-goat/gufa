"use client";
import Link from "next/link"

interface CardProps {
  name: string,
  endpoint: string,
}

export default function MiniCard({ name, endpoint }: CardProps) {

  return (
    <Link href={endpoint} className="min-h-fit flex-1">
      <button
        className={`items-center flex flex-row px-4 py-2 
          text-xl font-bold rounded-xl w-full justify-center border
          active:scale-[0.90] transition-all duration-500`}
      >
        {name}
      </button>
    </Link>
  )
}
