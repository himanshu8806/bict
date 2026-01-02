import { motion } from "framer-motion";
import { Heart, Sparkles, RotateCcw } from "lucide-react";
import FloatingHearts from "./FloatingHearts";

interface EndingSceneProps {
  onReplay: () => void;
}

const EndingScene = ({ onReplay }: EndingSceneProps) => {
  return (
    <div className="min-h-screen night-gradient flex flex-col items-center justify-center relative overflow-hidden px-4">
      <FloatingHearts count={25} />

      {/* Glowing orbs */}
      <motion.div
        className="absolute w-64 h-64 rounded-full bg-primary/20 blur-3xl"
        style={{ top: "20%", left: "10%" }}
        animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 5, repeat: Infinity }}
      />
      <motion.div
        className="absolute w-48 h-48 rounded-full bg-romantic-gold/20 blur-3xl"
        style={{ bottom: "30%", right: "15%" }}
        animate={{ scale: [1, 1.4, 1], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 4, repeat: Infinity, delay: 1 }}
      />

      {/* Main content */}
      <motion.div
        className="text-center z-20"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, type: "spring" }}
      >
        {/* Sparkle decorations */}
        <motion.div
          className="flex justify-center gap-4 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              animate={{
                y: [-5, 5, -5],
                rotate: [0, 180, 360],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 3,
                delay: i * 0.2,
                repeat: Infinity,
              }}
            >
              <Sparkles className="text-romantic-gold" size={20 + i * 4} />
            </motion.div>
          ))}
        </motion.div>

        {/* Main message */}
        <motion.h1
          className="font-script text-5xl md:text-7xl text-primary mb-4 text-glow"
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          Happy 22nd Birthday
        </motion.h1>

        <motion.h2
          className="font-script text-6xl md:text-8xl gold-text mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          Aditiii ❤️
        </motion.h2>

        {/* Hearts ring */}
        <motion.div
          className="flex justify-center gap-3 mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          {[...Array(7)].map((_, i) => (
            <motion.div
              key={i}
              animate={{
                y: [-3, 3, -3],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 2,
                delay: i * 0.1,
                repeat: Infinity,
              }}
            >
              <Heart
                className="text-primary fill-primary"
                size={20 + Math.abs(3 - i) * 4}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Subtitle */}
        <motion.p
          className="font-elegant text-xl md:text-2xl text-primary-foreground/80 italic max-w-md mx-auto mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          May this year bring you endless joy, love, and beautiful memories.
          I love you more than words can say.
        </motion.p>

        {/* Replay button */}
        <motion.button
          onClick={onReplay}
          className="inline-flex items-center gap-2 px-8 py-4 bg-primary/20 backdrop-blur-sm border border-primary/40 rounded-full text-primary-foreground font-body text-lg hover:bg-primary/30 transition-all duration-300 romantic-shadow"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2 }}
        >
          <RotateCcw size={20} />
          Replay Celebration
        </motion.button>

        {/* Footer */}
        <motion.p
          className="text-primary-foreground/40 text-sm mt-12 font-body"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
        >
          Made with 💖 for Aditi
        </motion.p>
      </motion.div>
    </div>
  );
};

export default EndingScene;