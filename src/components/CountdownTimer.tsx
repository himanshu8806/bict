import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import FloatingHearts from "./FloatingHearts";

interface CountdownTimerProps {
  targetDate: Date;
  onComplete: () => void;
}

const CountdownTimer = ({ targetDate, onComplete }: CountdownTimerProps) => {
  const calculateTimeLeft = () => {
    const now = new Date().getTime();
    const target = targetDate.getTime();
    const difference = target - now;

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
      minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
      seconds: Math.floor((difference % (1000 * 60)) / 1000),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft);

  useEffect(() => {
    // Check immediately if already past
    const now = new Date().getTime();
    const target = targetDate.getTime();
    if (target - now <= 0) {
      onComplete();
      return;
    }

    const interval = setInterval(() => {
      const newTimeLeft = calculateTimeLeft();
      
      if (newTimeLeft.days === 0 && newTimeLeft.hours === 0 && 
          newTimeLeft.minutes === 0 && newTimeLeft.seconds === 0) {
        clearInterval(interval);
        onComplete();
        return;
      }

      setTimeLeft(newTimeLeft);
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate, onComplete]);

  const timeUnits = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <div className="min-h-screen night-gradient flex flex-col items-center justify-center px-4 relative overflow-hidden">
      <FloatingHearts count={10} />
      
      {/* Sparkle decorations */}
      <motion.div
        className="absolute top-20 left-10 text-romantic-gold"
        animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <Sparkles size={24} />
      </motion.div>
      <motion.div
        className="absolute top-32 right-16 text-romantic-gold"
        animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
      >
        <Sparkles size={20} />
      </motion.div>
      <motion.div
        className="absolute bottom-40 left-20 text-romantic-gold"
        animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity, delay: 1 }}
      >
        <Sparkles size={28} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center z-20"
      >
        <motion.div
          className="flex items-center justify-center gap-2 mb-6"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Heart className="text-primary fill-primary" size={28} />
          <span className="text-romantic-gold font-elegant text-lg tracking-widest uppercase">
            Something magical is coming
          </span>
          <Heart className="text-primary fill-primary" size={28} />
        </motion.div>

        <h1 className="font-script text-5xl md:text-7xl text-primary-foreground mb-2 text-glow">
          Aditi's Birthday
        </h1>
        <p className="text-romantic-goldLight font-elegant text-xl mb-12 italic">
          The countdown to your special day...
        </p>

        <div className="flex gap-3 md:gap-6 justify-center mb-12">
          {timeUnits.map((unit, index) => (
            <motion.div
              key={unit.label}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 + 0.5 }}
              className="flex flex-col items-center"
            >
              <motion.div
                className="w-16 h-16 md:w-24 md:h-24 rounded-xl bg-card/10 backdrop-blur-sm border border-romantic-gold/30 flex items-center justify-center mb-2 romantic-shadow"
                animate={{ 
                  boxShadow: [
                    "0 0 20px rgba(212, 175, 55, 0.2)",
                    "0 0 40px rgba(212, 175, 55, 0.4)",
                    "0 0 20px rgba(212, 175, 55, 0.2)",
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <span className="font-body text-2xl md:text-4xl font-semibold text-primary-foreground">
                  {String(unit.value).padStart(2, "0")}
                </span>
              </motion.div>
              <span className="text-romantic-goldLight font-body text-xs md:text-sm uppercase tracking-wider">
                {unit.label}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="text-primary-foreground/70 font-elegant text-lg"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          3rd January 2026 • 12:00 AM IST
        </motion.p>
      </motion.div>
    </div>
  );
};

export default CountdownTimer;