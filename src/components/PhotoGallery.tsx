import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ChevronLeft, ChevronRight } from "lucide-react";
import memory1 from "@/assets/memory-1.jpg";
import memory2 from "@/assets/memory-2.jpg";
import memory3 from "@/assets/memory-3.jpg";
import memory4 from "@/assets/memory-4.jpg";
import memory5 from "@/assets/memory-5.jpg";
import memory6 from "@/assets/memory-6.jpg";
import memory7 from "@/assets/memory-7.jpg";
import memory8 from "@/assets/memory-8.jpg";

interface PhotoGalleryProps {
  onComplete: () => void;
}

const photos = [
  {
    id: 1,
    src: memory1,
    caption: "Shopping dates with you are my favorite 💕",
  },
  {
    id: 2,
    src: memory2,
    caption: "Your smile makes my heart skip a beat 🌟",
  },
  {
    id: 3,
    src: memory3,
    caption: "Under the palms, with my you 🌴❤️",
  },
  {
    id: 4,
    src: memory4,
    caption: "The most beautiful girl at every festival ✨",
  },
  {
    id: 5,
    src: memory5,
    caption: "That gorgeous smile I fell in love with 💖",
  },
  {
    id: 6,
    src: memory6,
    caption: "Looking stunning as always 😍",
  },
  {
    id: 7,
    src: memory7,
    caption: "Forever holding your hand 💑",
  },
  {
    id: 8,
    src: memory8,
    caption: "My beautiful ❤️",
  },
];

const PhotoGallery = ({ onComplete }: PhotoGalleryProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        if (prev === photos.length - 1) {
          clearInterval(interval);
          setTimeout(onComplete, 3000);
          return prev;
        }
        return prev + 1;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [onComplete]);

  const goToNext = () => {
    if (currentIndex < photos.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const goToPrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <div className="min-h-screen night-gradient flex flex-col items-center justify-center relative overflow-hidden px-4 py-8">
      {/* Header */}
      <motion.div
        className="text-center mb-8 z-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="font-script text-4xl md:text-5xl text-primary mb-2 text-glow">
          Our Memories
        </h2>
        <p className="font-elegant text-lg text-primary-foreground/70 italic">
          Moments I treasure forever
        </p>
      </motion.div>

      {/* Photo container */}
      <div className="relative w-full max-w-md aspect-[3/4] z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            className="absolute inset-0"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative w-full h-full rounded-2xl overflow-hidden romantic-shadow">
              {/* Photo frame */}
              <div className="absolute inset-0 bg-gradient-to-br from-romantic-gold/20 to-primary/20 p-2 rounded-2xl">
                <img
                  src={photos[currentIndex].src}
                  alt={`Memory ${currentIndex + 1}`}
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>

              {/* Caption overlay */}
              <motion.div
                className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-foreground/80 to-transparent p-4 rounded-b-2xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <p className="font-elegant text-lg text-primary-foreground text-center italic">
                  {photos[currentIndex].caption}
                </p>
              </motion.div>

              {/* Heart decorations */}
              <motion.div
                className="absolute top-4 right-4"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <Heart className="text-primary fill-primary" size={28} />
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation buttons */}
        <button
          onClick={goToPrev}
          disabled={currentIndex === 0}
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-card/80 backdrop-blur-sm flex items-center justify-center text-foreground disabled:opacity-30 transition-opacity z-20"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={goToNext}
          disabled={currentIndex === photos.length - 1}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-10 h-10 rounded-full bg-card/80 backdrop-blur-sm flex items-center justify-center text-foreground disabled:opacity-30 transition-opacity z-20"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Dots indicator */}
      <div className="flex gap-2 mt-6 z-10">
        {photos.map((_, index) => (
          <motion.button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? "bg-primary w-6"
                : "bg-primary-foreground/30"
            }`}
            whileHover={{ scale: 1.2 }}
          />
        ))}
      </div>
    </div>
  );
};

export default PhotoGallery;
