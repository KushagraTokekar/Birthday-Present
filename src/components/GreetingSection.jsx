import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Quote, ArrowRight } from 'lucide-react';

export default function GreetingSection({ greetingData, onNext }) {
  const [hearts, setHearts] = useState([]);

  const triggerHeartShower = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const newHearts = Array.from({ length: 8 }).map((_, i) => ({
      id: Date.now() + i,
      x: rect.left + rect.width / 2 + (Math.random() - 0.5) * 120,
      y: rect.top - 10,
      scale: Math.random() * 0.8 + 0.6
    }));
    setHearts((prev) => [...prev, ...newHearts]);

    setTimeout(() => {
      setHearts((prev) => prev.filter((h) => !newHearts.includes(h)));
    }, 2000);
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-16 relative">
      {/* Heart shower elements */}
      <div className="fixed inset-0 pointer-events-none z-30 overflow-hidden">
        <AnimatePresence>
          {hearts.map((h) => (
            <motion.div
              key={h.id}
              initial={{ opacity: 1, x: h.x, y: h.y, scale: h.scale }}
              animate={{ opacity: 0, y: h.y - 300, x: h.x + (Math.random() - 0.5) * 80 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2, ease: "easeOut" }}
              className="absolute text-rose-400"
            >
              <Heart fill="#fb7185" size={24} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl w-full text-center space-y-8 z-10"
      >
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card border border-rose-500/30 text-rose-300 text-xs sm:text-sm font-medium">
          <Sparkles size={14} className="text-amber-300" />
          <span>{greetingData.badge}</span>
        </div>

        {/* Main Title */}
        <h2 className="text-3xl sm:text-5xl font-bold font-serif text-white tracking-tight leading-tight">
          {greetingData.title}
        </h2>

        {/* Glass Card Container */}
        <div className="glass-panel rounded-3xl p-6 sm:p-10 border border-rose-500/20 shadow-2xl relative overflow-hidden text-left space-y-6">
          <div className="absolute top-0 right-0 p-8 opacity-10 text-rose-300 pointer-events-none">
            <Heart size={120} />
          </div>

          <p className="text-slate-200 text-base sm:text-lg leading-relaxed font-light">
            {greetingData.message}
          </p>

          {/* Quote Block */}
          <div className="relative pl-6 border-l-2 border-rose-400/50 my-6 py-1">
            <Quote size={20} className="text-rose-400/60 absolute -top-2 left-1 -translate-x-full" />
            <p className="text-amber-200/90 italic font-serif text-sm sm:text-base leading-relaxed">
              {greetingData.quote}
            </p>
          </div>

          {/* Highlight Pills */}
          <div className="flex flex-wrap gap-2 pt-2">
            {greetingData.highlightPills.map((pill, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-medium"
              >
                {pill}
              </span>
            ))}
          </div>
        </div>

        {/* Interactive Shower Button & Next */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button
            onClick={triggerHeartShower}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full glass-card border border-rose-500/40 text-rose-200 hover:bg-rose-500/20 hover:text-white transition-all duration-300 active:scale-95"
          >
            <Heart size={18} className="fill-rose-400 text-rose-400" />
            <span>Send Love & Hearts 💕</span>
          </button>

          <button
            onClick={onNext}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 text-white font-medium shadow-lg hover:shadow-rose-500/30 transition-all duration-300 active:scale-95"
          >
            <span>Next: Inside Jokes</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </motion.div>
    </section>
  );
}
