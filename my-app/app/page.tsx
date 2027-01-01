import BigCard from "@/components/home/BigCard";
import DayView from "@/components/home/DayView";
import Calendar from "@/components/logs/Calendar";
import HomeScenery from "@/components/home/HomeScenery";
import HomeIntro from "@/components/home/HomeIntro";

export default function Home() {
  return (
    <HomeIntro>
      {/* Full-bleed, stationary background — mounted only on Home. */}
      <HomeScenery />

      {/* Painted after the z-0 backdrop; no new stacking context for the modal. */}
      <div className="relative flex flex-col gap-4 px-3">
        <BigCard />
        <div className="gufa-glass gufa-glass-panel p-3">
          <DayView />
        </div>

        <div className="gufa-glass gufa-glass-panel p-3">
          <Calendar />
        </div>
      </div>
    </HomeIntro>
  );
}
