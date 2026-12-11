import List from "@/components/List";
import Link from "next/link";
import { sadhana_list } from "@/lists/sadhana_list";
import { ArrowLeft } from "lucide-react";

export default function SadhanaPage(){
  return (
    <section>
        <Link
          href="/"
          className="flex w-fit items-center gap-2 my-4 text-sm font-medium text-gray-400 transition-colors hover:text-white"
        >
          <ArrowLeft size={14} />
          Home
        </Link>


    <List list={sadhana_list} list_name="Sadhana's" list_desc="Tapasya is a niyama"/>
    </section>
  )
}
