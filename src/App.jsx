import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { birthdayData } from './config/birthdayData';

// Components
import ParticleCanvas from './components/ParticleCanvas';
import AudioPlayer from './components/AudioPlayer';
import StoryProgress from './components/StoryProgress';

// Sections
import HeroSection from './components/HeroSection';
import GreetingSection from './components/GreetingSection';
import JokesSection from './components/JokesSection';
import LetterSection from './components/LetterSection';
import SurpriseSection from './components/SurpriseSection';

export default function App() {
  const [activeStep, setActiveStep] = useState(0);
  const [isAudioStarted, setIsAudioStarted] = useState(false);

  const stepsList = [
    { title: "Landing", shortTitle: "Start" },
    { title: "Birthday Greeting", shortTitle: "Wishes" },
    { title: "Inside Jokes", shortTitle: "Jokes" },
    { title: "Heartfelt Letter", shortTitle: "Letter" },
    { title: "Grand Surprise", shortTitle: "Surprise" }
  ];

  const handleStart = () => {
    setIsAudioStarted(true);
    setActiveStep(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectStep = (stepIdx) => {
    setActiveStep(stepIdx);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNextStep = () => {
    if (activeStep < stepsList.length - 1) {
      setActiveStep((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleRestart = () => {
    setActiveStep(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen text-slate-100 selection:bg-rose-500 selection:text-white">
      {/* Background Particle Canvas */}
      <ParticleCanvas />

      {/* Floating Audio Controller */}
      <AudioPlayer
        audioTrack={birthdayData.musicTrack}
        isStarted={isAudioStarted}
      />

      {/* Story Progress Navigation Bar */}
      <StoryProgress
        activeStep={activeStep}
        totalSteps={stepsList.length}
        onSelectStep={handleSelectStep}
        stepsList={stepsList}
      />

      {/* Main Interactive Content */}
      <main className="relative z-10">
        <AnimatePresence mode="wait">
          {activeStep === 0 && (
            <motion.div
              key="hero"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <HeroSection
                herName={birthdayData.herName}
                title={birthdayData.birthdayTitle}
                subtitle={birthdayData.subtitle}
                date={birthdayData.birthdayDate}
                onStart={handleStart}
              />
            </motion.div>
          )}

          {activeStep === 1 && (
            <motion.div
              key="greeting"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
            >
              <GreetingSection
                greetingData={birthdayData.greeting}
                onNext={handleNextStep}
              />
            </motion.div>
          )}

          {activeStep === 2 && (
            <motion.div
              key="jokes"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
            >
              <JokesSection
                jokes={birthdayData.insideJokes}
                onNext={handleNextStep}
              />
            </motion.div>
          )}

          {activeStep === 3 && (
            <motion.div
              key="letter"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
            >
              <LetterSection
                letterData={birthdayData.personalLetter}
                onNext={handleNextStep}
              />
            </motion.div>
          )}

          {activeStep === 4 && (
            <motion.div
              key="surprise"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <SurpriseSection
                surpriseData={birthdayData.finalSurprise}
                herName={birthdayData.herName}
                onRestart={handleRestart}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-6 text-center text-xs text-slate-500 font-light border-t border-white/5">
        <p>Created with ❤️ just for {birthdayData.herName}</p>
      </footer>
    </div>
  );
}
