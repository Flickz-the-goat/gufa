import BigCard from "@/components/BigCard";
import DayView from "@/components/DayView";
import Calendar from "@/components/Calendar";
import HomeScenery from "@/components/HomeScenery";
import HomeIntro from "@/components/HomeIntro";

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
