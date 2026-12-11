import { ArrowRight } from "lucide-react"
import Link from "next/link"
interface CardProps {
  name: string,
  endpoint: string,
  variant: "primary" | "secondary"
}
export default function MediumCard({name, endpoint, variant}: CardProps){
  return (
    <Link href={endpoint} className="min-h-fit flex-1">
    <button className={`items-center flex flex-row px-4 py-6 text-2xl font-bold rounded-3xl w-full justify-center
      ${variant == "primary" ? 
      ("bg-[#403B32] text-white  border border-gray-200/20")
    : 
      ("text-white  bg-gray-200/10")}`}>

    {name}
    </button>
    </Link>
  )
}
