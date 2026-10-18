import React, { useState, useEffect } from 'react';
import { X, Play, RotateCcw, CheckCircle, Zap, Wind, ArrowRight } from 'lucide-react';
import type { Habit } from '../types/habit';
import { playLevelUpSound, ambientSound } from '../utils/audio';
import confetti from 'canvas-confetti';

interface PanicModalProps {
  isOpen: boolean;
  onClose: () => void;
  habits: Habit[];
  onCompleteHabit: (habitId: string) => void;
  onAddXp: (amount: number) => void;
}

type Step = 'breathe' | 'select' | 'sprint' | 'victory';

export const PanicModal: React.FC<PanicModalProps> = ({
  isOpen,
  onClose,
  habits,
  onCompleteHabit,
  onAddXp,
}) => {
  const [step, setStep] = useState<Step>('breathe');
  const [selectedHabitId, setSelectedHabitId] = useState<string>(habits[0]?.id || '');
  
  // Breathing state
  const [breathPhase, setBreathPhase] = useState<'Inhale' | 'Hold' | 'Exhale'>('Inhale');
  const [breathSeconds, setBreathSeconds] = useState<number>(4);
  const [breathCyclesLeft, setBreathCyclesLeft] = useState<number>(3);

  // Sprint state (120 seconds)
  const [sprintSeconds, setSprintSeconds] = useState<number>(120);
  const [isSprintRunning, setIsSprintRunning] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  // Reset when opened
  useEffect(() => {
    if (isOpen) {
      setStep('breathe');
      setBreathPhase('Inhale');
      setBreathSeconds(4);
      setBreathCyclesLeft(3);
      setSprintSeconds(120);
      setIsSprintRunning(false);
      if (habits.length > 0) {
        setSelectedHabitId(habits[0].id);
      }
    } else {
      ambientSound.stop();
    }
  }, [isOpen, habits]);

  // Breathing timer cycle (4-7-8 method)
  useEffect(() => {
    if (!isOpen || step !== 'breathe') return;

    const timer = setInterval(() => {
      setBreathSeconds((prev) => {
        if (prev > 1) return prev - 1;

        if (breathPhase === 'Inhale') {
          setBreathPhase('Hold');
          return 7;
        } else if (breathPhase === 'Hold') {
          setBreathPhase('Exhale');
          return 8;
        } else {
          // Exhale finished
          if (breathCyclesLeft > 1) {
            setBreathCyclesLeft((c) => c - 1);
            setBreathPhase('Inhale');
            return 4;
          } else {
            // Done breathing!
            setStep('select');
            return 4;
          }
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen, step, breathPhase, breathCyclesLeft]);

  // Sprint timer
  useEffect(() => {
    if (!isSprintRunning || step !== 'sprint') return;

    const timer = setInterval(() => {
      setSprintSeconds((prev) => {
        if (prev <= 1) {
          setIsSprintRunning(false);
          ambientSound.stop();
          handleSprintFinish();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isSprintRunning, step]);

  const handleStartSprint = () => {
    setIsSprintRunning(true);
    if (soundEnabled) {
      ambientSound.start('binaural40');
    }
  };

  const handleSprintFinish = () => {
    ambientSound.stop();
    if (selectedHabitId) {
      onCompleteHabit(selectedHabitId);
    }
    onAddXp(75);
    playLevelUpSound();
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 },
    });
    setStep('victory');
  };

  const selectedHabit = habits.find((h) => h.id === selectedHabitId) || habits[0];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl p-6 overflow-hidden">
        
        {/* Glow backdrop */}
        <div className="absolute -top-24 -right-24 w-60 h-60 bg-rose-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-60 h-60 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={() => {
            ambientSound.stop();
            onClose();
          }}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Phase 1: Physiological Breathing Reset */}
        {step === 'breathe' && (
          <div className="text-center py-4">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-semibold mb-3">
              <Zap className="w-3.5 h-3.5" />
              <span>Phase 1: Nervous System Reset</span>
            </div>

            <h2 className="text-2xl font-bold text-white mb-1">Break The Resistance</h2>
            <p className="text-sm text-slate-400 max-w-xs mx-auto mb-8">
              Procrastination is an amygdala hijack. Synchronize your breathing to clear mental fog.
            </p>

            {/* Breathing Animation Circle */}
            <div className="relative w-52 h-52 mx-auto flex items-center justify-center my-6">
              <div
                className={`absolute inset-0 rounded-full bg-gradient-to-tr from-rose-500/30 via-purple-500/30 to-indigo-500/30 transition-all duration-1000 ${
                  breathPhase === 'Inhale'
                    ? 'scale-110 opacity-90'
                    : breathPhase === 'Hold'
                    ? 'scale-105 opacity-80'
                    : 'scale-75 opacity-40'
                }`}
              />
              <div className="relative z-10 text-center">
                <span className="text-sm font-semibold uppercase tracking-widest text-indigo-300 block mb-1">
                  {breathPhase}
                </span>
                <span className="text-5xl font-mono font-extrabold text-white">
                  {breathSeconds}s
                </span>
                <span className="text-xs text-slate-400 block mt-2">
                  {breathCyclesLeft} cycles remaining
                </span>
              </div>
            </div>

            <div className="flex justify-between items-center mt-6 pt-4 border-t border-slate-800 text-xs text-slate-400">
              <span className="flex items-center">
                <Wind className="w-4 h-4 mr-1 text-slate-400" />
                4-7-8 Neuro Breathing
              </span>
              <button
                onClick={() => setStep('select')}
                className="text-indigo-400 hover:text-indigo-300 font-medium"
              >
                Skip to 2-Min Sprint &rarr;
              </button>
            </div>
          </div>
        )}

        {/* Phase 2: Select Micro-Habit */}
        {step === 'select' && (
          <div className="py-2">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-semibold mb-3">
              <Zap className="w-3.5 h-3.5" />
              <span>Phase 2: The 2-Minute Rule</span>
            </div>

            <h2 className="text-2xl font-bold text-white mb-1">Shrink The Inertia</h2>
            <p className="text-sm text-slate-400 mb-6">
              You do not need to finish the whole task. You only need to do 2 minutes of it right now.
            </p>

            <div className="mb-5">
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Choose the habit you are avoiding:
              </label>
              <select
                value={selectedHabitId}
                onChange={(e) => setSelectedHabitId(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-indigo-500"
              >
                {habits.map((h) => (
                  <option key={h.id} value={h.id}>
                    #{h.number} - {h.name}
                  </option>
                ))}
              </select>
            </div>

            {selectedHabit && (
              <div className="p-4 rounded-xl bg-indigo-950/40 border border-indigo-800/40 mb-6">
                <span className="text-xs uppercase font-semibold text-indigo-400 tracking-wider block mb-1">
                  Your 2-Minute Micro-Action:
                </span>
                <p className="text-base font-semibold text-white">
                  "{selectedHabit.microStep || 'Start with just 2 minutes of relaxed effort'}"
                </p>
                <p className="text-xs text-slate-400 mt-2">
                  Once your brain starts, dopamine pathways take over and resistance dissolves.
                </p>
              </div>
            )}

            <button
              onClick={() => {
                setSprintSeconds(120);
                setStep('sprint');
              }}
              className="w-full py-3.5 px-4 rounded-xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:opacity-95 text-white shadow-lg shadow-indigo-600/30 flex items-center justify-center space-x-2 transition"
            >
              <span>Launch 120-Second Sprint</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Phase 3: The 120-Second Sprint */}
        {step === 'sprint' && (
          <div className="text-center py-4">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold mb-3">
              <Zap className="w-3.5 h-3.5" />
              <span>Phase 3: The Sprint</span>
            </div>

            <h2 className="text-xl font-bold text-white mb-1">{selectedHabit?.name}</h2>
            <p className="text-xs text-indigo-300 mb-6">
              "{selectedHabit?.microStep || 'Focus only for 2 minutes'}"
            </p>

            {/* Sprint Timer Display */}
            <div className="w-44 h-44 rounded-full border-4 border-indigo-500/40 mx-auto flex flex-col items-center justify-center my-4 bg-slate-950 shadow-inner">
              <span className="text-4xl font-mono font-extrabold text-white">
                {Math.floor(sprintSeconds / 60)}:
                {String(sprintSeconds % 60).padStart(2, '0')}
              </span>
              <span className="text-[11px] text-slate-400 mt-1">
                {isSprintRunning ? 'Momentum Flowing' : 'Ready When You Are'}
              </span>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center space-x-3 my-4">
              {!isSprintRunning ? (
                <button
                  onClick={handleStartSprint}
                  className="px-6 py-2.5 rounded-xl font-bold bg-emerald-600 hover:bg-emerald-500 text-white flex items-center space-x-2 shadow-lg shadow-emerald-900/40 transition"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>Start 2 Mins</span>
                </button>
              ) : (
                <button
                  onClick={() => {
                    setIsSprintRunning(false);
                    ambientSound.stop();
                  }}
                  className="px-5 py-2.5 rounded-xl font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700"
                >
                  Pause
                </button>
              )}

              <button
                onClick={() => {
                  setSprintSeconds(120);
                  setIsSprintRunning(false);
                  ambientSound.stop();
                }}
                className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 border border-slate-700"
                title="Reset timer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            {/* Audio Toggle */}
            <div className="flex items-center justify-center space-x-2 text-xs text-slate-400 mb-6">
              <input
                type="checkbox"
                id="soundToggle"
                checked={soundEnabled}
                onChange={(e) => {
                  setSoundEnabled(e.target.checked);
                  if (!e.target.checked) ambientSound.stop();
                  else if (isSprintRunning) ambientSound.start('binaural40');
                }}
                className="rounded text-indigo-600"
              />
              <label htmlFor="soundToggle" className="cursor-pointer">
                Play 40Hz Gamma Wave for Cognitive Drive
              </label>
            </div>

            <button
              onClick={handleSprintFinish}
              className="w-full py-2.5 rounded-xl font-semibold bg-indigo-600 hover:bg-indigo-500 text-white text-xs flex items-center justify-center space-x-1.5 transition"
            >
              <CheckCircle className="w-4 h-4" />
              <span>I Finished / Kept Going! Mark Done (+75 XP)</span>
            </button>
          </div>
        )}

        {/* Phase 4: Victory */}
        {step === 'victory' && (
          <div className="text-center py-6">
            <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-10 h-10" />
            </div>

            <h2 className="text-2xl font-bold text-white mb-2">Inertia Destroyed!</h2>
            <p className="text-sm text-slate-300 max-w-sm mx-auto mb-4">
              You just proved that starting is the hardest part. You broke the cycle of procrastination.
            </p>

            <div className="inline-block px-4 py-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-sm font-bold mb-6">
              +75 XP Awarded & Habit Logged
            </div>

            <button
              onClick={() => {
                ambientSound.stop();
                onClose();
              }}
              className="w-full py-3 rounded-xl font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30 transition"
            >
              Return to Superhuman Dashboard
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
