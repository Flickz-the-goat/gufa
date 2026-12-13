"use client";
import { useLogs } from "@/lib/log_context";
import Fire from "./Fire";
import { CtaCard } from "@/components/CtaCard";

export default function BigCard(){
  const {average_score} = useLogs();
  const getStatus = () => {
    if(average_score <= 20){
        return "Burning low"
    }
    else if (average_score <= 50){
        return "Burning a bit"
    }
    else if (average_score <= 75){
        return "Burning bright"
    }
    else {
      return "Blue, like baba ji's fire"
    }
  }

  const status = getStatus()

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
      <span className="text-xs font-semibold">{status}</span>
      </div>
    </div>
    </div>

    <CtaCard score={average_score}/>
    </div>
  )
}
