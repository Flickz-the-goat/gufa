import Fire from "./Fire";
import { CtaCard } from "@/components/CtaCard";

export default function BigCard(){
  const score = 100
  return (
    <div className="space-y-2">
    <div className="flex px-2 py-6 rounded-3xl bg-gray-200/10 border border-gray-200/20 mt-2">
    <div>
    <Fire score={score} />
    </div>
    <div className="flex flex-col gap-3 py-2">
      <div>
        <h1 className="text-3xl font-extrabold">Tapasya Fire</h1>
        <p className="text-sm text-gray-200">We feed the fire everyday!</p>
      </div>
      <div className="space-x-2">
      <span className="text-xs rounded-full border-gray-200/30 border px-2 py-1">Streak</span>
      <span className="text-xs font-semibold">Status</span>
      </div>
    </div>
    </div>

    <CtaCard score={score}/>
    </div>
  )
}
