import { ArrowUpLeft } from "lucide-react";

export function CtaCard() {
  return (
    <button
      className="
        w-full rounded-full
        bg-amber-500 px-5 py-3
        text-left text-lg font-semibold text-black
        active:scale-[0.90]
        transition-all duration-300
        flex justify-between items-center
      "
    >
      <span>Feed the fire</span>
      <ArrowUpLeft />
    </button>
  );
}
