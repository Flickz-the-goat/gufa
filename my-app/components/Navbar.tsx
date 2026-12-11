import { Menu } from "lucide-react";

export default function Navbar(){
  return (
    <nav className="
    sticky min-w-full z-50 py-4 px-4
    border-gray-200/50 border-b
    ">
    <div
    className="flex gap-4 items-center justify-between"
    >
  <h1 className="text-xl font-bold">Gufa</h1>

    <button className="p-2 border-amber-500 rounded-md">
      <Menu />
    </button>

    </div>
    </nav>
  )
}
