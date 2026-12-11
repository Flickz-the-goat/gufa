import BigCard from "@/components/BigCard";
import { CtaCard } from "@/components/CtaCard";
import MediumCard from "@/components/MediumCard";

export default function Home() {
  return (
    <section className="flex flex-col gap-6">
    <div className="space-y-2">
    <BigCard />
    <CtaCard />
    </div>

    <div className="flex flex-col gap-2 w-full">
    <h2 className="text-sm font-semibold tracking-wide text-mauve-50 uppercase px-2">
          My Spaces
    </h2>   
    <div className="flex gap-4">
    <MediumCard name="Puranas" variant="secondary" endpoint="/puranas"/>
    <MediumCard name="Sadhana" variant="primary" endpoint="/sadhana"/>
    </div>
    </div>
    </section>
  );
}
