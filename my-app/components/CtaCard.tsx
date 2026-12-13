"use client"
import { ArrowUpLeft } from "lucide-react";
import LogModal from "./LogModal";
import { todo_list } from "@/lists/todo_list";
import { useState } from "react";

export function CtaCard({ score }: { score: number }) {
  const [showLog, setShowLog] = useState(false)
  const [disable, setDisabled] = useState(false)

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
    <>
    <button
      style={{ backgroundColor: colors[colorIndex] }}
      className="w-full rounded-full px-5 py-3 text-left text-lg 
      font-semibold text-black active:scale-[0.90] transition-all duration-500 flex justify-between items-center"
      onClick={() => setShowLog(true)}
      disabled={disable}
    >
      <span>Feed the fire</span>
      <ArrowUpLeft />
    </button>
    {
      showLog && (
        <LogModal 
        todoList={todo_list}
        onClose={() => setShowLog(false)}
        onDone={() => setDisabled(true)}
        />
      )
    }
    </>
  );
}
