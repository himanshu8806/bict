import { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import CountdownTimer from "@/components/CountdownTimer";
import GrandOpening from "@/components/GrandOpening";
import TulipBouquet from "@/components/TulipBouquet";
import PhotoGallery from "@/components/PhotoGallery";
import LoveLetter from "@/components/LoveLetter";
import EndingScene from "@/components/EndingScene";
import BackgroundMusic from "@/components/BackgroundMusic";

type CelebrationStage = 
  | "countdown" 
  | "opening" 
  | "bouquet" 
  | "photos" 
  | "letter" 
  | "ending";

const Index = () => {
  // PREVIEW MODE: Changed to "opening" to preview all features
  // Change back to "countdown" when ready to go live
  const [stage, setStage] = useState<CelebrationStage>("opening");
  const [isPlaying, setIsPlaying] = useState(true);

  // Target date: January 3, 2026 at 12:00 AM IST
  // IST is UTC+5:30, so 12:00 AM IST = previous day 6:30 PM UTC
  const targetDate = new Date("2026-01-02T18:30:00.000Z");

  useEffect(() => {
    // Check if we're already past the target date
    const now = new Date();
    if (now >= targetDate) {
      // Already past the birthday - start celebration immediately
      setStage("opening");
      setIsPlaying(true);
    }
  }, []);

  // URL parameter to test celebration (add ?test=true to URL)
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('test') === 'true') {
      setStage("opening");
      setIsPlaying(true);
    }
  }, []);

  const handleCountdownComplete = useCallback(() => {
    setStage("opening");
    setIsPlaying(true);
  }, []);

  const handleOpeningComplete = useCallback(() => {
    setStage("bouquet");
  }, []);

  const handleBouquetComplete = useCallback(() => {
    setStage("photos");
  }, []);

  const handlePhotosComplete = useCallback(() => {
    setStage("letter");
  }, []);

  const handleLetterComplete = useCallback(() => {
    setStage("ending");
  }, []);

  const handleReplay = useCallback(() => {
    setStage("opening");
  }, []);

  return (
    <>
      <BackgroundMusic isPlaying={isPlaying} />
      
      <AnimatePresence mode="wait">
        <motion.div
          key={stage}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {stage === "countdown" && (
            <CountdownTimer 
              targetDate={targetDate} 
              onComplete={handleCountdownComplete} 
            />
          )}
          {stage === "opening" && (
            <GrandOpening onComplete={handleOpeningComplete} />
          )}
          {stage === "bouquet" && (
            <TulipBouquet onComplete={handleBouquetComplete} />
          )}
          {stage === "photos" && (
            <PhotoGallery onComplete={handlePhotosComplete} />
          )}
          {stage === "letter" && (
            <LoveLetter onComplete={handleLetterComplete} />
          )}
          {stage === "ending" && (
            <EndingScene onReplay={handleReplay} />
          )}
        </motion.div>
      </AnimatePresence>
    </>
  );
};

export default Index;