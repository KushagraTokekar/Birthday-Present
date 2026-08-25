import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Heart, Sparkles, ArrowRight } from 'lucide-react';

export default function LetterSection({ letterData, onNext }) {
  const [isOpen, setIsOpen] = useState(false);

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
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card border border-rose-500/30 text-rose-300 text-xs font-medium">
            <Mail size={14} />
            <span>Chapter 4: A Heartfelt Message</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-serif text-white tracking-tight">
            Just For You 💌
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-lg mx-auto font-light">
            {!isOpen ? 'Tap the wax seal on the envelope below to open your letter.' : 'Read with love ❤️'}
          </p>
        </div>

        {/* Animated Envelope Container */}
        <div className="relative pt-4">
          <AnimatePresence mode="wait">
            {!isOpen ? (
              /* Closed Envelope View */
              <motion.div
                key="closed"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={() => setIsOpen(true)}
                className="max-w-md mx-auto glass-panel p-8 sm:p-12 rounded-3xl border border-rose-500/40 shadow-2xl cursor-pointer hover:border-rose-400 transition-all duration-300 group relative overflow-hidden flex flex-col items-center justify-center space-y-6"
              >
                {/* Envelope Flap Simulation */}
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-rose-500 via-pink-600 to-amber-500 flex items-center justify-center text-white shadow-xl shadow-rose-500/30 group-hover:scale-110 transition-transform duration-300">
                  <Heart size={36} className="fill-white animate-pulse" />
                </div>

                <div className="space-y-2 text-center">
                  <h3 className="text-xl font-bold text-white font-serif">
                    {letterData.salutation}
                  </h3>
                  <p className="text-xs text-rose-300 font-medium">
                    Tap to Break Wax Seal & Unfold Letter ✨
                  </p>
                </div>

                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-500/20 text-rose-200 text-xs font-semibold border border-rose-500/30">
                  <Sparkles size={12} />
                  <span>Personal & Confidential</span>
                </div>
              </motion.div>
            ) : (
              /* Unfolded Letter View */
              <motion.div
                key="open"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="glass-panel p-8 sm:p-12 rounded-3xl border border-amber-300/30 shadow-2xl text-left space-y-6 relative overflow-hidden bg-slate-900/90"
              >
                {/* Background watermark */}
                <div className="absolute top-4 right-4 opacity-10 text-amber-200 pointer-events-none">
                  <Heart size={140} />
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-amber-200 font-serif border-b border-amber-300/20 pb-4">
                  {letterData.salutation}
                </h3>

                <div className="space-y-4 text-slate-200 text-base sm:text-lg leading-relaxed font-light font-serif">
                  {letterData.paragraphs.map((p, idx) => (
                    <p key={idx} className="leading-relaxed">
                      {p}
                    </p>
                  ))}
                </div>

                <div className="pt-6 border-t border-amber-300/20 flex flex-col items-end space-y-1">
                  <span className="text-amber-200/80 text-sm font-serif italic">
                    {letterData.closing}
                  </span>
                  <span className="text-2xl sm:text-3xl text-rose-300 font-cursive font-bold text-glow-rose">
                    {letterData.signature}
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Next Section Button */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="pt-6"
          >
            <button
              onClick={onNext}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-amber-400 via-rose-500 to-pink-600 text-white font-medium shadow-xl shadow-rose-500/25 hover:shadow-rose-500/40 transition-all duration-300 active:scale-95"
            >
              <span>The Grand Birthday Surprise 🎂</span>
              <ArrowRight size={18} />
            </button>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
