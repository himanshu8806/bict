import { motion } from "framer-motion";
import { Heart } from "lucide-react";

interface FloatingHeartsProps {
  count?: number;
}

const FloatingHearts = ({ count = 15 }: FloatingHeartsProps) => {
  const hearts = Array.from({ length: count }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 5,
    duration: 3 + Math.random() * 4,
    size: 16 + Math.random() * 24,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute text-primary"
          style={{
            left: `${heart.left}%`,
            bottom: "-50px",
          }}
          initial={{ y: 0, opacity: 0.7 }}
          animate={{
            y: "-100vh",
            opacity: [0.7, 1, 0.7, 0],
            rotate: [0, 10, -10, 0],
            scale: [1, 1.2, 0.9, 1],
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: "easeOut",
          }}
        >
          <Heart
            size={heart.size}
            fill="currentColor"
            className="drop-shadow-lg"
          />
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingHearts;