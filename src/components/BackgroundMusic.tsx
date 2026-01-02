import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface BackgroundMusicProps {
  isPlaying: boolean;
}

const BackgroundMusic = ({ isPlaying }: BackgroundMusicProps) => {
  const [isMuted, setIsMuted] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Create audio element with Happy Birthday melody
    const audio = new Audio();
    // Using a royalty-free happy birthday tune
    audio.src = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3";
    audio.loop = true;
    audio.volume = 0.5;
    audioRef.current = audio;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (isPlaying && audioRef.current && !isMuted) {
      // Try to play with fade in
      audioRef.current.volume = 0;
      const playPromise = audioRef.current.play();
      
      if (playPromise) {
        playPromise
          .then(() => {
            setHasInteracted(true);
            // Fade in
            let volume = 0;
            const fadeInterval = setInterval(() => {
              if (audioRef.current && volume < 0.5) {
                volume += 0.05;
                audioRef.current.volume = Math.min(volume, 0.5);
              } else {
                clearInterval(fadeInterval);
              }
            }, 100);
          })
          .catch((e) => {
            console.log("Audio autoplay prevented:", e);
          });
      }
    }
  }, [isPlaying, isMuted]);

  const toggleMute = () => {
    if (audioRef.current) {
      if (isMuted) {
        audioRef.current.volume = 0.5;
        audioRef.current.play().catch(console.log);
      } else {
        audioRef.current.volume = 0;
      }
      setIsMuted(!isMuted);
    }
  };

  const handleFirstInteraction = () => {
    if (!hasInteracted && audioRef.current && isPlaying) {
      audioRef.current.play().then(() => {
        setHasInteracted(true);
        audioRef.current!.volume = 0.5;
      }).catch(console.log);
    }
  };

  return (
    <>
      {/* Click anywhere to start music overlay */}
      <AnimatePresence>
        {isPlaying && !hasInteracted && (
          <motion.div
            className="fixed inset-0 bg-foreground/50 backdrop-blur-sm z-50 flex items-center justify-center cursor-pointer"
            onClick={handleFirstInteraction}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="text-center px-8 py-6 bg-card/90 rounded-2xl shadow-2xl"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
            >
              <Volume2 className="w-12 h-12 text-primary mx-auto mb-4" />
              <p className="font-script text-2xl text-foreground mb-2">Tap to Start the Celebration!</p>
              <p className="font-body text-sm text-muted-foreground">With music 🎵</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mute toggle button */}
      {isPlaying && hasInteracted && (
        <motion.button
          onClick={toggleMute}
          className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-card/80 backdrop-blur-sm border border-border flex items-center justify-center text-foreground hover:bg-card transition-colors romantic-shadow"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </motion.button>
      )}
    </>
  );
};

export default BackgroundMusic;