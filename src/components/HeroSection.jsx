import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart, ChevronDown } from 'lucide-react';

export default function HeroSection({ herName, title, subtitle, date, onStart }) {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative px-4 py-12 text-center overflow-hidden">
      {/* Decorative Glowing Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 sm:w-96 sm:h-96 bg-rose-600/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-64 h-64 bg-amber-500/15 rounded-full blur-[90px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl w-full z-10 space-y-8"
      >
        {/* Birthday Badge */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-rose-500/30 text-rose-300 text-xs sm:text-sm font-medium tracking-wide shadow-lg"
        >
          <Sparkles size={14} className="text-amber-300 animate-spin" style={{ animationDuration: '6s' }} />
          <span>A Special Gift For You</span>
          <Heart size={14} className="text-rose-400 fill-rose-400 animate-pulse" />
        </motion.div>

        {/* Name Title */}
        <div className="space-y-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white font-serif"
          >
            Happy Birthday,
            <span className="block mt-2 bg-gradient-to-r from-rose-300 via-pink-400 to-amber-200 bg-clip-text text-transparent text-glow-rose drop-shadow-md">
              {herName}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-base sm:text-xl text-slate-300 font-light max-w-lg mx-auto leading-relaxed"
          >
            {subtitle}
          </motion.p>
        </div>

        {/* Date Card */}
        {date && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="inline-block px-5 py-2 rounded-2xl glass-card text-amber-200 text-xs sm:text-sm font-medium border border-amber-500/20"
          >
            🗓️ {date} — Make A Wish!
          </motion.div>
        )}

        {/* Start Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="pt-4"
        >
          <button
            onClick={onStart}
            className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500 text-white font-semibold text-base sm:text-lg shadow-xl shadow-rose-500/25 hover:shadow-rose-500/40 hover:scale-105 active:scale-95 transition-all duration-300"
          >
            <span>Begin The Journey</span>
            <Sparkles size={18} className="group-hover:rotate-12 transition-transform duration-300" />
            <div className="absolute inset-0 rounded-full bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          </button>
          
          <p className="text-xs text-slate-400 mt-3 font-light">
            🎵 Turn on sound for the best experience
          </p>
        </motion.div>
      </motion.div>

      {/* Down indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-slate-500"
      >
        <ChevronDown size={24} />
      </motion.div>
    </section>
  );
}
