import BigCard from "@/components/BigCard";
import DayView from "@/components/DayView";
import MediumCard from "@/components/MediumCard";
import SectionTitle from "@/components/SectionTitle";
import Calendar from "@/components/Calendar";
import MiniCard from "@/components/MiniCard";

export default function Home() {
  return (
    <section className="flex flex-col gap-8">
    <BigCard />

    <div className="flex flex-col gap-3 w-full">
    <SectionTitle text="My Spaces"/>
    <div className="flex gap-4">
    <MediumCard name="Puranas" time_prakriti="Kapha-1" endpoint="/puranas"/>
    <MediumCard name="Sadhana" time_prakriti="Vata-1" endpoint="/sadhana"/>
    </div>
    <div className="flex gap-4">
    <MiniCard name="Day" endpoint="/day"/>
    <MiniCard name="Spill" endpoint="/spill"/>
    </div>
    </div>
    <DayView />
    <Calendar />
    </section>
  );
}
