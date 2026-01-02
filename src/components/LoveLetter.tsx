import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Feather } from "lucide-react";

interface LoveLetterProps {
  onComplete: () => void;
}

const letterLines = [
  "My Dearest Aditi,",
  "",
  "On this special day, as you turn 22,",
  "I want you to know how incredibly lucky I am",
  "to have you in my life.",
  "",
  "You are not just my girlfriend,",
  "you are my best friend, my confidant,",
  "and the person who makes every day brighter.",
  "",
  "Your smile lights up my darkest days,",
  "your laugh is my favorite melody,",
  "and your love is my greatest treasure.",
  "",
  "As you begin this new chapter of your life,",
  "I promise to be by your side,",
  "cherishing every moment we share.",
  "",
  "Happy 22nd Birthday, my love.",
  "Here's to many more beautiful years together.",
  "",
  "Forever Yours,",
  "Your Himanshu ❤️",
];

const LoveLetter = ({ onComplete }: LoveLetterProps) => {
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleLines((prev) => {
        if (prev >= letterLines.length) {
          clearInterval(interval);
          setTimeout(onComplete, 4000);
          return prev;
        }
        return prev + 1;
      });
    }, 400);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="min-h-screen blush-gradient flex flex-col items-center justify-center relative overflow-hidden px-4 py-12">
      {/* Floating feathers */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-romantic-gold/40"
          style={{
            left: `${15 + i * 18}%`,
            top: `${10 + (i % 3) * 30}%`,
          }}
          animate={{
            y: [0, -30, 0],
            rotate: [0, 15, -15, 0],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 5,
            delay: i * 0.5,
            repeat: Infinity,
          }}
        >
          <Feather size={24 + i * 4} />
        </motion.div>
      ))}

      {/* Letter container */}
      <motion.div
        className="relative z-10 w-full max-w-lg"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        {/* Paper background */}
        <div className="bg-romantic-cream rounded-lg shadow-2xl p-8 md:p-12 relative overflow-hidden">
          {/* Paper texture overlay */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1IiBoZWlnaHQ9IjUiPgo8cmVjdCB3aWR0aD0iNSIgaGVpZ2h0PSI1IiBmaWxsPSIjZmZmIj48L3JlY3Q+CjxyZWN0IHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGZpbGw9IiNmMGYwZjAiPjwvcmVjdD4KPC9zdmc+')] opacity-50" />

          {/* Decorative corner hearts */}
          <Heart className="absolute top-4 left-4 text-primary/20 fill-primary/20" size={20} />
          <Heart className="absolute top-4 right-4 text-primary/20 fill-primary/20" size={20} />
          <Heart className="absolute bottom-4 left-4 text-primary/20 fill-primary/20" size={20} />
          <Heart className="absolute bottom-4 right-4 text-primary/20 fill-primary/20" size={20} />

          {/* Letter content */}
          <div className="relative z-10 font-elegant text-foreground/90 leading-relaxed">
            <AnimatePresence>
              {letterLines.slice(0, visibleLines).map((line, index) => (
                <motion.p
                  key={index}
                  className={`${
                    index === 0
                      ? "font-script text-2xl text-primary mb-4"
                      : index >= letterLines.length - 2
                      ? "font-script text-xl text-primary mt-4"
                      : "text-lg"
                  } ${line === "" ? "h-4" : ""}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  {line}
                </motion.p>
              ))}
            </AnimatePresence>

            {/* Writing cursor */}
            {visibleLines < letterLines.length && (
              <motion.span
                className="inline-block w-0.5 h-5 bg-primary ml-1"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.8, repeat: Infinity }}
              />
            )}
          </div>
        </div>

        {/* Wax seal */}
        <motion.div
          className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-primary flex items-center justify-center shadow-lg"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
        >
          <Heart className="text-primary-foreground fill-primary-foreground" size={28} />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default LoveLetter;