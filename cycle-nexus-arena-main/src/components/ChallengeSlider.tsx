import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Challenge } from '@/data/contestsData';
import ChallengeCard from './ChallengeCard';
import { Button } from './ui/button';

interface ChallengeSliderProps {
  challenges: Challenge[];
  title: string;
  autoScroll?: boolean;
}

const ChallengeSlider = ({ challenges, title, autoScroll = true }: ChallengeSliderProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!autoScroll) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % challenges.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [autoScroll, challenges.length]);

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? challenges.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % challenges.length);
  };

  const currentChallenge = challenges[currentIndex];

  return (
    <div className="relative mb-12">
      {/* Title */}
      <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
        {title}
      </h2>

      {/* Slider Container */}
      <div className="relative max-w-2xl mx-auto">
        {/* Navigation Buttons */}
        <Button
          onClick={handlePrevious}
          variant="outline"
          size="icon"
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-20 bg-card/30 backdrop-blur-xl border-border/50 hover:bg-card/50"
        >
          <ChevronLeft className="w-6 h-6" />
        </Button>

        <Button
          onClick={handleNext}
          variant="outline"
          size="icon"
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-20 bg-card/30 backdrop-blur-xl border-border/50 hover:bg-card/50"
        >
          <ChevronRight className="w-6 h-6" />
        </Button>

        {/* Single Card Sliding Window */}
        <div className="overflow-hidden px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ 
                duration: 0.3,
                ease: 'easeInOut'
              }}
            >
              <ChallengeCard challenge={currentChallenge} index={0} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Progress Indicators */}
        <div className="flex justify-center gap-2 mt-6">
          {challenges.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-2 rounded-full transition-all ${
                currentIndex === index
                  ? 'w-8 bg-primary shadow-glow'
                  : 'w-2 bg-muted hover:bg-muted-foreground/50'
              }`}
            />
          ))}
        </div>

        {/* Challenge Counter */}
        <div className="text-center mt-4 text-sm text-muted-foreground">
          {currentIndex + 1} / {challenges.length}
        </div>
      </div>
    </div>
  );
};

export default ChallengeSlider;
