import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Smile, Lock, Unlock, Sparkles, ArrowRight } from 'lucide-react';

export default function JokesSection({ jokes, onNext }) {
  const [revealedIds, setRevealedIds] = useState([]);

  const toggleReveal = (id) => {
    if (revealedIds.includes(id)) {
      setRevealedIds(revealedIds.filter((item) => item !== id));
    } else {
      setRevealedIds([...revealedIds, id]);
    }
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-16 relative">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl w-full text-center space-y-8 z-10"
      >
        {/* Section Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card border border-rose-500/30 text-rose-300 text-xs font-medium">
            <Smile size={14} />
            <span>Chapter 3: Laughs & Secret Jokes</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-serif text-white tracking-tight">
            Funny Moments & Inside Jokes 🤫
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-lg mx-auto font-light">
            Tap on any secret mystery card below to reveal the joke!
          </p>
        </div>

        {/* Jokes Scratch Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4">
          {jokes.map((joke) => {
            const isRevealed = revealedIds.includes(joke.id);

            return (
              <motion.div
                key={joke.id}
                whileTap={{ scale: 0.98 }}
                onClick={() => toggleReveal(joke.id)}
                className={`glass-panel p-6 rounded-3xl border transition-all duration-500 cursor-pointer text-left relative overflow-hidden flex flex-col justify-between min-h-[160px] ${
                  isRevealed
                    ? 'border-amber-400/40 bg-slate-900/80 shadow-amber-500/10 shadow-xl'
                    : 'border-rose-500/20 hover:border-rose-500/40 hover:bg-slate-900/60 shadow-lg'
                }`}
              >
                {/* Header Badge */}
                <div className="flex items-center justify-between">
                  <span className="text-2xl">{joke.emoji || '🤭'}</span>
                  <div className={`px-2.5 py-1 rounded-full text-xs font-medium flex items-center gap-1.5 transition-colors ${
                    isRevealed ? 'bg-amber-400/20 text-amber-300' : 'bg-rose-500/15 text-rose-300'
                  }`}>
                    {isRevealed ? <Unlock size={12} /> : <Lock size={12} />}
                    <span>{isRevealed ? 'Unlocked!' : 'Tap to reveal'}</span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="my-3">
                  {!isRevealed ? (
                    <div className="space-y-1">
                      <span className="text-xs text-rose-300/80 font-medium uppercase tracking-wider">
                        {joke.category || 'Secret Memory'}
                      </span>
                      <p className="text-white text-base font-semibold font-serif">
                        {joke.teaser}
                      </p>
                    </div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4 }}
                      className="space-y-2"
                    >
                      <p className="text-amber-100 text-sm sm:text-base font-medium leading-relaxed">
                        {joke.reveal}
                      </p>
                    </motion.div>
                  )}
                </div>

                {/* Footer status */}
                <div className="text-[11px] text-slate-400 flex items-center justify-between border-t border-white/5 pt-2">
                  <span>{joke.category}</span>
                  {isRevealed && <Sparkles size={12} className="text-amber-300 animate-pulse" />}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Next Section Button */}
        <div className="pt-6">
          <button
            onClick={onNext}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 text-white font-medium shadow-xl hover:shadow-rose-500/30 transition-all duration-300 active:scale-95"
          >
            <span>Next: A Heartfelt Message</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </motion.div>
    </section>
  );
}
