import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";
import birthdayCake from "@/assets/birthday-cake.png";
import cakeKnife from "@/assets/cake-knife.png";

interface CakeCeremonyProps {
  onComplete: () => void;
}

const CakeCeremony = ({ onComplete }: CakeCeremonyProps) => {
  const [stage, setStage] = useState<"cake" | "candles" | "blowout" | "knife" | "cutting" | "feeding" | "complete">("cake");
  const [knifePosition, setKnifePosition] = useState({ x: 50, y: 80 });
  const [isCut, setIsCut] = useState(false);
  const [cutProgress, setCutProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const cakeRef = useRef<HTMLDivElement>(null);
  const lastY = useRef(0);

  useEffect(() => {
    const timers: NodeJS.Timeout[] = [];
    
    timers.push(setTimeout(() => setStage("candles"), 3000));
    timers.push(setTimeout(() => setStage("blowout"), 6000));
    timers.push(setTimeout(() => setStage("knife"), 9000));

    return () => timers.forEach(clearTimeout);
  }, []);

  const handlePointerMove = (e: React.PointerEvent) => {
    if (stage !== "cutting" || isCut) return;

    const container = containerRef.current;
    const cake = cakeRef.current;
    if (!container || !cake) return;

    const containerRect = container.getBoundingClientRect();
    const cakeRect = cake.getBoundingClientRect();
    
    const x = ((e.clientX - containerRect.left) / containerRect.width) * 100;
    const y = ((e.clientY - containerRect.top) / containerRect.height) * 100;
    
    setKnifePosition({ x, y });

    // Check if knife is moving through cake area
    const isOverCake = (
      e.clientX >= cakeRect.left + cakeRect.width * 0.3 &&
      e.clientX <= cakeRect.left + cakeRect.width * 0.7 &&
      e.clientY >= cakeRect.top + cakeRect.height * 0.2 &&
      e.clientY <= cakeRect.top + cakeRect.height * 0.8
    );

    if (isOverCake && e.clientY > lastY.current) {
      setCutProgress(prev => {
        const newProgress = Math.min(prev + 2, 100);
        if (newProgress >= 100) {
          setIsCut(true);
          setTimeout(() => setStage("feeding"), 1500);
        }
        return newProgress;
      });
    }
    
    lastY.current = e.clientY;
  };

  const handleStartCutting = () => {
    if (stage === "knife") {
      setStage("cutting");
    }
  };

  useEffect(() => {
    if (stage === "feeding") {
      setTimeout(() => {
        setStage("complete");
        setTimeout(onComplete, 3000);
      }, 4000);
    }
  }, [stage, onComplete]);

  return (
    <div 
      ref={containerRef}
      className="min-h-screen dreamy-gradient flex flex-col items-center justify-center relative overflow-hidden px-4"
      onPointerMove={handlePointerMove}
    >
      {/* Background glow */}
      <motion.div
        className="absolute w-96 h-96 rounded-full bg-primary/10 blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      <AnimatePresence mode="wait">
        {/* Cake */}
        <motion.div
          ref={cakeRef}
          className="relative z-10"
          initial={{ y: 200, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, type: "spring", stiffness: 80 }}
        >
          <motion.img
            src={birthdayCake}
            alt="Birthday Cake"
            className="w-64 md:w-80 h-auto drop-shadow-2xl"
            animate={isCut ? { x: [-5, 5, -5, 5, 0] } : {}}
            transition={{ duration: 0.5 }}
          />

          {/* Cut line indicator */}
          {stage === "cutting" && !isCut && (
            <motion.div
              className="absolute left-1/2 top-0 w-1 bg-romantic-gold rounded-full"
              style={{ 
                height: `${cutProgress}%`,
                transform: "translateX(-50%)",
                boxShadow: "0 0 10px rgba(212, 175, 55, 0.8)"
              }}
              initial={{ height: 0 }}
            />
          )}

          {/* Candles */}
          {(stage === "candles") && (
            <div className="absolute top-4 left-1/2 -translate-x-1/2 flex gap-6">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="relative"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.2 }}
                >
                  <div className="w-2 h-8 bg-gradient-to-t from-romantic-rose to-romantic-roseLight rounded-full" />
                  <motion.div
                    className="absolute -top-4 left-1/2 -translate-x-1/2 w-3 h-5 bg-gradient-to-t from-romantic-gold to-yellow-300 rounded-full"
                    animate={{ 
                      scaleY: [1, 0.8, 1],
                      opacity: [1, 0.8, 1]
                    }}
                    transition={{ duration: 0.3, repeat: Infinity }}
                  />
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Knife */}
        {(stage === "knife" || stage === "cutting") && (
          <motion.img
            src={cakeKnife}
            alt="Cake Knife"
            className="w-32 md:w-40 drop-shadow-xl z-20 cursor-grab active:cursor-grabbing"
            style={{
              position: "absolute",
              left: `${knifePosition.x}%`,
              top: `${knifePosition.y}%`,
              transform: "translate(-50%, -50%) rotate(45deg)",
              pointerEvents: stage === "cutting" ? "none" : "auto",
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={handleStartCutting}
            onTouchStart={handleStartCutting}
            drag={stage === "cutting"}
            dragConstraints={containerRef}
          />
        )}
      </AnimatePresence>

      {/* Instructions */}
      <motion.div
        className="mt-8 text-center z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        {stage === "cake" && (
          <p className="font-elegant text-xl text-foreground/80 italic">
            Here comes the birthday cake...
          </p>
        )}
        {stage === "candles" && (
          <p className="font-elegant text-xl text-foreground/80 italic animate-pulse-love">
            ✨ Make a wish! ✨
          </p>
        )}
        {stage === "blowout" && (
          <motion.p 
            className="font-elegant text-xl text-foreground/80 italic"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 0.5, repeat: 3 }}
          >
            🎉 Wish granted! 🎉
          </motion.p>
        )}
        {stage === "knife" && (
          <p className="font-elegant text-xl text-foreground/80 italic animate-pulse-love">
            Hold the knife & cut the cake 🎂
          </p>
        )}
        {stage === "cutting" && !isCut && (
          <p className="font-elegant text-xl text-foreground/80 italic">
            Drag down to cut! 🔪
          </p>
        )}
        {isCut && stage !== "feeding" && (
          <motion.p 
            className="font-elegant text-xl text-primary italic"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
          >
            🎉 Perfect cut! 🎉
          </motion.p>
        )}
        {stage === "feeding" && (
          <motion.div
            className="flex flex-col items-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="font-script text-3xl text-primary">Open your mouth 😋</p>
            <motion.div
              className="w-16 h-16 bg-gradient-to-br from-amber-700 to-amber-900 rounded-lg shadow-lg"
              animate={{ 
                y: [0, -100, -200],
                scale: [1, 0.8, 0],
                opacity: [1, 1, 0]
              }}
              transition={{ duration: 2, delay: 1 }}
            />
            <Heart className="text-primary fill-primary animate-pulse-love" size={40} />
          </motion.div>
        )}
        {stage === "complete" && (
          <motion.p 
            className="font-script text-3xl text-primary"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            Yummy! 🥰
          </motion.p>
        )}
      </motion.div>
    </div>
  );
};

export default CakeCeremony;