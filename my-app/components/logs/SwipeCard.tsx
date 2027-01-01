import { motion, useMotionValue, useTransform, type Variants } from "framer-motion";
import { Check, X } from "lucide-react";

const SWIPE_THRESHOLD = 100;

const cardVariants: Variants = {
  initial: {
    opacity: 0,
    scale: 0.95,
    y: 8,
  },

  visible: {
    opacity: 1,
    scale: 1,
    x: 0,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 24,
    },
  },

  exit: (direction: number) => ({
    x: direction * 350,
    opacity: 0,
    transition: {
      duration: 0.22,
      ease: "easeIn",
    },
  }),
};

interface SwipeCardProps {
  name: string;
  disabled: boolean;
  onSwipe: (completed: boolean) => void;
}

export default function SwipeCard({ name, disabled, onSwipe }: SwipeCardProps) {
  const x = useMotionValue(0);

  const rotate = useTransform(x, [-200, 0, 200], [-15, 0, 15]);

  const completedOpacity = useTransform(x, [0, 100], [0, 1]);
  const incompleteOpacity = useTransform(x, [-100, 0], [1, 0]);

  return (
    <motion.div
      variants={cardVariants}
      initial="initial"
      animate="visible"
      exit="exit"
      drag={disabled ? false : "x"}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.9}
      dragMomentum={false}
      onDragEnd={(_, info) => {
        if (info.offset.x > SWIPE_THRESHOLD) {
          onSwipe(true);
        } else if (info.offset.x < -SWIPE_THRESHOLD) {
          onSwipe(false);
        }
      }}
      style={{ x, rotate }}
      className="
        relative flex h-56 cursor-grab touch-pan-y select-none
        flex-col items-center justify-center overflow-hidden
        rounded-xl border border-border bg-secondary
        px-6 text-center active:cursor-grabbing
      "
    >
      {/* Swipe indicators */}
      <motion.span
        aria-hidden="true"
        style={{ opacity: completedOpacity }}
        className="
          absolute left-4 top-4 rounded-full border-2
          border-primary p-1
          text-primary
        "
      >
        <Check />
      </motion.span>

      <motion.span
        aria-hidden="true"
        style={{ opacity: incompleteOpacity }}
        className="
          absolute right-4 top-4 rounded-full border-2
          border-destructive p-1
          text-destructive
        "
      >
        <X />
      </motion.span>

      <h3 className="text-3xl font-extrabold tracking-tight text-foreground">
        {name}
      </h3>
    </motion.div>
  );
}
