import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Gift, Sparkles, Heart, RotateCcw, PartyPopper, Flame } from 'lucide-react';

export default function SurpriseSection({ surpriseData, herName, onRestart }) {
  const [candlesBlown, setCandlesBlown] = useState(false);
  const [giftOpened, setGiftOpened] = useState(false);

  // Trigger high-end multi-stage canvas confetti & fireworks burst
  const launchFireworks = () => {
    const duration = 4 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 999 };

    function randomInRange(min, max) {
      return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);

      // Left and right bursts
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ['#fb7185', '#fde68a', '#a855f7', '#38bdf8', '#f43f5e']
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ['#fb7185', '#fde68a', '#a855f7', '#38bdf8', '#f43f5e']
      });
    }, 250);
  };

  const handleCakeClick = () => {
    setCandlesBlown(true);
    setGiftOpened(true);
    launchFireworks();
  };

  useEffect(() => {
    // Fire initial gentle burst upon entering the section
    confetti({
      particleCount: 40,
      spread: 70,
      origin: { y: 0.6 }
    });
  }, []);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-16 relative">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl w-full text-center space-y-8 z-10"
      >
        {/* Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card border border-amber-500/30 text-amber-300 text-xs font-medium">
            <Gift size={14} />
            <span>The Grand Birthday Reveal</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-serif text-white tracking-tight">
            Make A Wish, {herName}! 🎂
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-lg mx-auto font-light">
            {!candlesBlown
              ? surpriseData.cakeTitle
              : 'Happy Birthday! Your magical year begins now ✨'}
          </p>
        </div>

        {/* Cake / Gift Interactive Box */}
        <div className="py-4">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleCakeClick}
            className="inline-block relative cursor-pointer group"
          >
            <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-amber-400/40 shadow-2xl shadow-rose-500/20 text-center space-y-4 bg-slate-900/90 relative overflow-hidden">
              {/* Candles Simulation */}
              <div className="flex justify-center items-center gap-4 mb-4">
                {[1, 2, 3].map((candle) => (
                  <div key={candle} className="flex flex-col items-center">
                    {/* Flame */}
                    <div className="relative">
                      {!candlesBlown ? (
                        <motion.div
                          animate={{ scale: [1, 1.2, 1], rotate: [-2, 2, -2] }}
                          transition={{ repeat: Infinity, duration: 0.8 }}
                          className="w-4 h-6 bg-gradient-to-t from-amber-500 via-orange-400 to-yellow-200 rounded-full blur-[1px] shadow-lg shadow-amber-500/80"
                        />
                      ) : (
                        <motion.div
                          initial={{ opacity: 1, y: 0 }}
                          animate={{ opacity: 0, y: -20 }}
                          className="text-slate-400 text-xs font-bold"
                        >
                          💨
                        </motion.div>
                      )}
                    </div>
                    {/* Candle stick */}
                    <div className="w-3 h-10 bg-gradient-to-b from-pink-300 to-rose-400 rounded-sm border border-white/20 mt-1" />
                  </div>
                ))}
              </div>

              {/* Cake graphic icon */}
              <div className="text-6xl sm:text-7xl">
                {!giftOpened ? '🎂' : '🎉'}
              </div>

              <div className="space-y-1">
                <span className="text-xs font-semibold text-amber-300 tracking-wide uppercase">
                  {!candlesBlown ? 'Tap to blow candles & unleash fireworks' : 'Wish Granted! 💫'}
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Revealed Message Container */}
        <AnimatePresence>
          {giftOpened && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="glass-panel p-8 sm:p-10 rounded-3xl border border-rose-500/40 shadow-2xl text-left space-y-6 bg-slate-900/95"
            >
              <div className="flex items-center gap-3 border-b border-rose-500/20 pb-4">
                <div className="p-2 rounded-full bg-rose-500/20 text-rose-300">
                  <PartyPopper size={24} />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold font-serif text-white">
                    Final Birthday Surprise
                  </h3>
                  <span className="text-xs text-rose-300 font-medium">
                    Forever & Always
                  </span>
                </div>
              </div>

              <p className="text-slate-100 text-base sm:text-lg leading-relaxed font-light font-serif">
                {surpriseData.finalMessage}
              </p>

              {/* Wish list bullet points */}
              <div className="space-y-2 pt-2">
                {surpriseData.wishes.map((wish, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-amber-200 font-medium">
                    <span>{wish}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10">
                <button
                  onClick={launchFireworks}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-rose-500/20 border border-rose-500/30 text-rose-200 hover:bg-rose-500/40 transition-colors text-xs font-semibold"
                >
                  <Sparkles size={14} />
                  <span>More Fireworks! ✨</span>
                </button>

                <button
                  onClick={onRestart}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full glass-card border border-slate-700 text-slate-300 hover:text-white transition-colors text-xs font-medium"
                >
                  <RotateCcw size={14} />
                  <span>Replay Story</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
