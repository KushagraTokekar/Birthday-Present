import React from 'react';
import { Sparkles, Heart, Smile, Mail, Gift } from 'lucide-react';

export default function StoryProgress({ activeStep, totalSteps, onSelectStep, stepsList }) {
  if (activeStep === 0) return null; // Hide on landing page

  const icons = [
    <Sparkles size={14} />,
    <Heart size={14} />,
    <Smile size={14} />,
    <Mail size={14} />,
    <Gift size={14} />
  ];

  return (
    <div className="fixed top-4 left-4 right-20 sm:left-1/2 sm:-translate-x-1/2 sm:right-auto z-40 max-w-md w-full px-3">
      <div className="glass-panel rounded-full px-4 py-2 flex items-center justify-between shadow-xl border border-rose-500/20">
        <div className="flex items-center gap-1.5 sm:gap-2">
          {stepsList.map((step, idx) => {
            if (idx === 0) return null; // Skip landing in dots
            const isActive = activeStep === idx;
            const isCompleted = activeStep > idx;

            return (
              <button
                key={idx}
                onClick={() => onSelectStep(idx)}
                className={`relative flex items-center justify-center p-1.5 rounded-full transition-all duration-300 ${
                  isActive
                    ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white scale-110 shadow-lg shadow-rose-500/30'
                    : isCompleted
                    ? 'bg-rose-500/20 text-rose-300 hover:bg-rose-500/40'
                    : 'bg-white/5 text-slate-500 hover:text-slate-300'
                }`}
                title={step.title}
              >
                {icons[idx]}
              </button>
            );
          })}
        </div>

        {/* Current Step Label */}
        <div className="text-xs font-medium text-rose-200/90 truncate ml-2">
          <span className="text-amber-300 font-semibold mr-1">Ch. {activeStep}:</span>
          {stepsList[activeStep]?.shortTitle || ''}
        </div>
      </div>
    </div>
  );
}
