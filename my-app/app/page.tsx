import BigCard from "@/components/BigCard";
import DayView from "@/components/DayView";
import Calendar from "@/components/Calendar";

export default function Home() {
  return (
    <section className="flex flex-col gap-8 bg-background text-foreground">
      <BigCard />
      <DayView />
      <Calendar />
    </section>
  );
}
