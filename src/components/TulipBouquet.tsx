import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import tulipBouquet from "@/assets/tulip-bouquet.png";
import { useEffect } from "react";

interface TulipBouquetProps {
  onComplete: () => void;
}

const TulipBouquet = ({ onComplete }: TulipBouquetProps) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 8000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="min-h-screen dreamy-gradient flex flex-col items-center justify-center relative overflow-hidden px-4">
      {/* Sparkle decorations */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-romantic-gold"
          style={{
            left: `${10 + i * 12}%`,
            top: `${20 + (i % 4) * 15}%`,
          }}
          animate={{
            scale: [0, 1, 0],
            opacity: [0, 1, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 2,
            delay: i * 0.3,
            repeat: Infinity,
          }}
        >
          <Sparkles size={16 + (i % 3) * 8} />
        </motion.div>
      ))}

      {/* Bouquet */}
      <motion.div
        className="relative z-10"
        initial={{ y: 300, opacity: 0, scale: 0.5 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ 
          duration: 1.5, 
          type: "spring", 
          stiffness: 50,
          damping: 15
        }}
      >
        <motion.div
          animate={{ 
            y: [-5, 5, -5],
            rotate: [-2, 2, -2]
          }}
          transition={{ 
            duration: 4, 
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <motion.img
            src={tulipBouquet}
            alt="Tulip Bouquet"
            className="w-72 md:w-96 h-auto drop-shadow-2xl"
            initial={{ scale: 0.8 }}
            animate={{ scale: [0.95, 1.05, 0.95] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
        </motion.div>

        {/* Glow effect */}
        <motion.div
          className="absolute inset-0 bg-primary/10 rounded-full blur-3xl -z-10"
          animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      </motion.div>

      {/* Text */}
      <motion.div
        className="mt-10 text-center z-10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <motion.div
          className="flex items-center justify-center gap-3 mb-4"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Heart className="text-primary fill-primary" size={24} />
          <span className="font-script text-4xl md:text-5xl text-primary text-glow">
            For You
          </span>
          <Heart className="text-primary fill-primary" size={24} />
        </motion.div>

        <motion.p
          className="font-elegant text-xl md:text-2xl text-foreground/80 italic max-w-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
        >
          For the most beautiful girl in my life 💐
        </motion.p>

        <motion.p
          className="font-body text-sm text-muted-foreground mt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3 }}
        >
          Each tulip represents a moment I fell more in love with you
        </motion.p>
      </motion.div>
    </div>
  );
};

export default TulipBouquet;