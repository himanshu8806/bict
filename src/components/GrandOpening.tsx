import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Heart, Sparkles } from "lucide-react";
import FloatingHearts from "./FloatingHearts";

interface GrandOpeningProps {
  onComplete: () => void;
}

const GrandOpening = ({ onComplete }: GrandOpeningProps) => {
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    // Fire confetti multiple times
    const fireConfetti = () => {
      const count = 200;
      const defaults = {
        origin: { y: 0.7 },
        colors: ["#e63946", "#f8b4c0", "#d4af37", "#ffffff"],
      };

      function fire(particleRatio: number, opts: confetti.Options) {
        confetti({
          ...defaults,
          ...opts,
          particleCount: Math.floor(count * particleRatio),
        });
      }

      fire(0.25, { spread: 26, startVelocity: 55 });
      fire(0.2, { spread: 60 });
      fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
      fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
      fire(0.1, { spread: 120, startVelocity: 45 });
    };

    // Initial confetti burst
    fireConfetti();
    
    // Additional bursts
    const timeout1 = setTimeout(() => {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { x: 0.1, y: 0.6 },
        colors: ["#e63946", "#f8b4c0", "#d4af37"],
      });
    }, 500);

    const timeout2 = setTimeout(() => {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { x: 0.9, y: 0.6 },
        colors: ["#e63946", "#f8b4c0", "#d4af37"],
      });
    }, 1000);

    const timeout3 = setTimeout(() => setShowText(true), 1500);
    const timeout4 = setTimeout(() => onComplete(), 8000);

    return () => {
      clearTimeout(timeout1);
      clearTimeout(timeout2);
      clearTimeout(timeout3);
      clearTimeout(timeout4);
    };
  }, [onComplete]);

  return (
    <div className="min-h-screen night-gradient flex items-center justify-center relative overflow-hidden">
      <FloatingHearts count={20} />

      {/* Glowing background circles */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full bg-primary/20 blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      <AnimatePresence>
        {showText && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-center z-20 px-4"
          >
            {/* Decorative sparkles */}
            <motion.div
              className="flex justify-center gap-4 mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <Sparkles className="text-romantic-gold animate-sparkle" size={32} />
              <Heart className="text-primary fill-primary animate-pulse-love" size={36} />
              <Sparkles className="text-romantic-gold animate-sparkle delay-200" size={32} />
            </motion.div>

            <motion.h1
              className="font-script text-5xl md:text-8xl text-primary mb-4 text-glow animate-pulse-love"
              initial={{ y: 50 }}
              animate={{ y: 0 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
            >
              Happy Birthday
            </motion.h1>

            <motion.h2
              className="font-script text-6xl md:text-9xl gold-text mb-6"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, type: "spring", stiffness: 100 }}
            >
              Aditi ❤️
            </motion.h2>

            <motion.div
              className="flex items-center justify-center gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              <Heart className="text-primary fill-primary" size={24} />
              <span className="text-primary-foreground font-elegant text-xl italic">
                You make my world brighter every day
              </span>
              <Heart className="text-primary fill-primary" size={24} />
            </motion.div>

            {/* Floating hearts around text */}
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-primary"
                style={{
                  left: `${20 + i * 12}%`,
                  top: `${30 + (i % 3) * 20}%`,
                }}
                animate={{
                  y: [-10, 10, -10],
                  rotate: [-5, 5, -5],
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 3,
                  delay: i * 0.3,
                  repeat: Infinity,
                }}
              >
                <Heart size={20 + i * 4} fill="currentColor" className="opacity-60" />
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default GrandOpening;