import Image from "next/image";

interface DiyaProps {
  score: number;
}

export default function Fire({ score }: DiyaProps) {
  const intensity = Math.min(100, Math.max(0, score)) / 100;

  const flameScale = 0.1 + intensity;
  const glow = 100 * intensity;

  return (
    <div className="relative isolate w-full">
      {/* Animated flame */}
      <Image
        src="/flame.gif"
        alt=""
        width={380}
        height={352}
        unoptimized
        className="
          absolute bottom-[75%] left-[49%] w-[65%]
          z-50
          origin-[50%_96%]
          transition-all duration-700 ease-out
        "
        style={{
          transform: `translateX(-50%) scale(${flameScale})`,
          filter: `drop-shadow(0 0 ${glow}px #ff9200)`,
        }}
      />

      {/* Brass diya */}
      <Image
        src="/diya.png"
        alt="Tapasya diya"
        width={1536}
        height={1024}
        className="relative h-auto w-full"
      />
    </div>
  );
}
