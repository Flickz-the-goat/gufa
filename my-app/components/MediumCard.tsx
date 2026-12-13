"use client";
import { PrakritiType, usePrakriti } from "@/lib/prakriti_context";
import Link from "next/link"

interface CardProps {
  name: string,
  endpoint: string,
  time_prakriti: PrakritiType,
}

export default function MediumCard({ name, endpoint, time_prakriti }: CardProps) {
  const { timePrakriti } = usePrakriti()
  const isActive = timePrakriti == time_prakriti

  return (
    <Link href={endpoint} className="min-h-fit flex-1">
      <button
        className={`items-center flex flex-row px-4 py-6 
          text-2xl font-bold rounded-3xl w-full justify-center border
          active:scale-[0.90] transition-all duration-500
          ${isActive
            ? "bg-white/15 text-white border-white/30"
            : "bg-gray-200/10 text-gray-200 border-transparent"}`}
      >
        {name}
      </button>
    </Link>
  )
}
