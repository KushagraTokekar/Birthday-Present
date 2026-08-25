import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Music, Play, Pause } from 'lucide-react';

export default function AudioPlayer({ audioTrack, isStarted, onRequestToggle }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [useSynthFallback, setUseSynthFallback] = useState(false);

  const audioRef = useRef(null);
  const audioCtxRef = useRef(null);
  const synthIntervalRef = useRef(null);

  // Sync state with parent start trigger
  useEffect(() => {
    if (isStarted && !isPlaying) {
      playAudio();
    }
  }, [isStarted]);

  // Web Audio API Synth Fallback (Dreamy soothing arpeggio)
  const startSynthMelody = () => {
    if (synthIntervalRef.current) return;

    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      // Romantic chord notes (frequencies in Hz: C4, E4, G4, B4, C5, A4, F4)
      const chords = [
        [261.63, 329.63, 392.00, 493.88], // Cmaj7
        [220.00, 261.63, 329.63, 392.00], // Am7
        [174.61, 220.00, 261.63, 329.63], // Fmaj7
        [196.00, 246.94, 293.66, 392.00]  // G6
      ];

      let chordIndex = 0;
      let noteIndex = 0;

      const playNote = () => {
        if (!ctx || ctx.state !== 'running') return;
        const chord = chords[chordIndex];
        const freq = chord[noteIndex % chord.length];

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        // Soft bell envelope
        gain.gain.setValueAtTime(0.001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.06, ctx.currentTime + 0.1);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 2.2);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + 2.3);

        noteIndex++;
        if (noteIndex % 8 === 0) {
          chordIndex = (chordIndex + 1) % chords.length;
        }
      };

      synthIntervalRef.current = setInterval(playNote, 500);
      setIsPlaying(true);
    } catch (e) {
      console.warn('Web Audio Synth failed:', e);
    }
  };

  const stopSynthMelody = () => {
    if (synthIntervalRef.current) {
      clearInterval(synthIntervalRef.current);
      synthIntervalRef.current = null;
    }
    if (audioCtxRef.current && audioCtxRef.current.state === 'running') {
      audioCtxRef.current.suspend();
    }
    setIsPlaying(false);
  };

  const playAudio = () => {
    if (audioTrack && audioRef.current && !useSynthFallback) {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          setUseSynthFallback(true);
          startSynthMelody();
        });
    } else {
      setUseSynthFallback(true);
      startSynthMelody();
    }
  };

  const pauseAudio = () => {
    if (audioRef.current && !useSynthFallback) {
      audioRef.current.pause();
    }
    stopSynthMelody();
    setIsPlaying(false);
  };

  const togglePlay = () => {
    if (isPlaying) {
      pauseAudio();
    } else {
      playAudio();
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
    }
    if (audioCtxRef.current) {
      if (!isMuted) {
        audioCtxRef.current.suspend();
      } else {
        audioCtxRef.current.resume();
      }
    }
    setIsMuted(!isMuted);
  };

  return (
    <div className="fixed top-4 right-4 z-50">
      <div className="glass-panel rounded-full px-3 py-2 flex items-center gap-3 shadow-lg border border-rose-500/20 backdrop-blur-md">
        {/* Track info / Equalizer */}
        <div className="flex items-center gap-2 px-1">
          <div className="p-1.5 rounded-full bg-rose-500/20 text-rose-400">
            <Music size={15} className={isPlaying ? "animate-spin" : ""} style={{ animationDuration: '8s' }} />
          </div>

          {/* Equalizer animation bars */}
          <div className="flex items-end gap-0.5 h-3.5 w-6">
            <span className={`w-1 bg-rose-400 rounded-full transition-all duration-300 ${isPlaying ? 'h-3 animate-pulse' : 'h-1'}`}></span>
            <span className={`w-1 bg-amber-300 rounded-full transition-all duration-300 ${isPlaying ? 'h-3.5 animate-bounce' : 'h-1.5'}`}></span>
            <span className={`w-1 bg-pink-400 rounded-full transition-all duration-300 ${isPlaying ? 'h-2 animate-pulse' : 'h-1'}`}></span>
          </div>
        </div>

        {/* Play/Pause toggle */}
        <button
          onClick={togglePlay}
          className="p-2 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 text-white shadow-md hover:scale-105 active:scale-95 transition-all duration-200"
          aria-label={isPlaying ? "Pause music" : "Play music"}
        >
          {isPlaying ? <Pause size={14} /> : <Play size={14} className="ml-0.5" />}
        </button>

        {/* Mute button */}
        <button
          onClick={toggleMute}
          className="p-1.5 text-slate-300 hover:text-rose-300 transition-colors"
          aria-label={isMuted ? "Unmute" : "Mute"}
        >
          {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>

        {/* Hidden Audio Tag for custom file */}
        {audioTrack && (
          <audio
            ref={audioRef}
            src={audioTrack}
            loop
            onError={() => {
              setUseSynthFallback(true);
            }}
          />
        )}
      </div>
    </div>
  );
}
