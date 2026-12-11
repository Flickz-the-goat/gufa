import { ArrowUpLeft } from "lucide-react";

export function CtaCard({ score }: { score: number }) {
  const colors = [
    "#E7B82D", // 0 - Yellow
    "#C78E2B", // 0.4 - Gold
    "#D96B25", // 0.7 - Orange
    "#D94D70", // 0.85 - Pink
    "#477FC9", // 1 - Blue
  ];

  const colorIndex =
    score >= 100 ? 4 :
    score >= 85 ? 3 :
    score >= 70 ? 2 :
    score >= 40 ? 1 : 0;

  return (
    <button
      style={{ backgroundColor: colors[colorIndex] }}
      className="w-full rounded-full px-5 py-3 text-left text-lg font-semibold text-black active:scale-[0.95] transition-all duration-500 flex justify-between items-center"
    >
      <span>Feed the fire</span>
      <ArrowUpLeft />
    </button>
  );
}
