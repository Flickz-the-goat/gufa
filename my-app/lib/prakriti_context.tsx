"use client";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type PrakritiType =
  | "Vata-1"
  | "Vata-2"
  | "Pita-1"
  | "Pita-2"
  | "Kapha-1"
  | "Kapha-2";

export interface PrakritiDetails {
  title: string;
  description: string;
  to_do: string;
}

const timePrakritiDetails: Record<PrakritiType, PrakritiDetails> = {
  "Vata-1": {
    title: "Morning Vata",
    description: "Morning vata activity, the mind is moving fast",
    to_do: "Sadhana and Study",
  },
  "Vata-2": {
    title: "Afternoon Vata",
    description: "Things are going to be moving fast",
    to_do: "Stuff that has been stuck and not completing",
  },
  "Kapha-1": {
    title: "Morning Kapha",
    description: "Your mind and body is stable",
    to_do: "Pooja and Workout",
  },
  "Kapha-2": {
    title: "Evening Kapha",
    description: "Your mind and body is stable",
    to_do: "Reflect and Take a Sankalpa for tomorrow",
  },
  "Pita-1": {
    title: "Mid-Day Pita",
    description: "The inner fire is active, it feeds the digestive system",
    to_do: "Both meals of the day",
  },
  "Pita-2": {
    title: "Night Pita",
    description: "The inner fire is active, it feeds the body to repair",
    to_do: "Be asleep",
  },
};

interface PrakritiContextType {
  timePrakriti: PrakritiType;
  prakritiDetails: PrakritiDetails;
  getTimePrakriti: () => PrakritiType;
}

const PrakritiContext = createContext<PrakritiContextType | undefined>(
  undefined
);

function getTimePrakriti(): PrakritiType {
  const hour = new Date().getHours();

  if (hour >= 2 && hour < 6) return "Vata-1";
  if (hour >= 14 && hour < 18) return "Vata-2";
  if (hour >= 10 && hour < 14) return "Pita-1";
  if (hour >= 22 || hour < 2) return "Pita-2";
  if (hour >= 6 && hour < 10) return "Kapha-1";

  return "Kapha-2";
}

export function PrakritiProvider({ children }: { children: ReactNode }) {
  const [timePrakriti, setTimePrakriti] = useState<PrakritiType>("Kapha-2");

  useEffect(() => {
    const updatePrakriti = () => {
      setTimePrakriti(getTimePrakriti());
    };

    updatePrakriti();
  }, []);

  const value: PrakritiContextType = {
    timePrakriti,
    prakritiDetails: timePrakritiDetails[timePrakriti],
    getTimePrakriti,
  };

  return (
    <PrakritiContext.Provider value={value}>
      {children}
    </PrakritiContext.Provider>
  );
}

export function usePrakriti() {
  const context = useContext(PrakritiContext);

  if (!context) {
    throw new Error("usePrakriti must be used inside PrakritiProvider");
  }

  return context;
}
