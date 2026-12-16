"use client";
import { useLogs } from "@/lib/log_context";
import Fire from "./Fire";
import { CtaCard } from "@/components/CtaCard";
import { useState, useEffect } from "react";
import { getHinduTithi, TithiType } from "@/lib/tithi";

export default function BigCard(){
  const {average_score} = useLogs();
  const [tithi, setTithi] = useState<TithiType>()
  useEffect(() => {
    const getTithi = () => {
     setTithi(getHinduTithi());
    }

    getTithi()
  }, [])

  return (
    <div className="space-y-2">
    <div className="flex px-2 py-6 rounded-3xl bg-gray-200/10 border border-gray-200/20 mt-2">
    <div>
    <Fire score={average_score} />
    </div>
    <div className="flex flex-col gap-3 py-2">
      <div>
        <h1 className="text-3xl font-extrabold">Tapasya Fire</h1>
        <p className="text-sm text-gray-200">We feed the fire everyday!</p>
      </div>
      <div className="space-x-2">
      <span className="text-xs rounded-full border-gray-200/30 border px-2 py-1">{average_score}%</span>
      <span className={`text-xs font-semibold ${
        tithi?.tithiName === "Saptami" || tithi?.tithiName == "Chaturdashi" ? 
          ("bg-amber-500/40") : ("")
      }`}>{tithi?.fullName}</span>
      </div>
    </div>
    </div>

    <CtaCard score={average_score}/>
    </div>
  )
}
