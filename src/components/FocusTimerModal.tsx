import React, { useState, useEffect } from 'react';
import { X, Play, Pause, RotateCcw, CheckCircle, Volume2, VolumeX, Sparkles } from 'lucide-react';
import type { Habit } from '../types/habit';
import { playTimerBellSound, ambientSound } from '../utils/audio';
import confetti from 'canvas-confetti';

interface FocusTimerModalProps {
  isOpen: boolean;
  onClose: () => void;
  habits: Habit[];
  defaultHabitId?: string;
  onCompleteHabit: (habitId: string, durationMinutes: number) => void;
  onAddXp: (amount: number) => void;
}

export const FocusTimerModal: React.FC<FocusTimerModalProps> = ({
  isOpen,
  onClose,
  habits,
  defaultHabitId,
  onCompleteHabit,
  onAddXp,
}) => {
  const [selectedHabitId, setSelectedHabitId] = useState<string>(defaultHabitId || habits[0]?.id || '');
  const [durationMinutes, setDurationMinutes] = useState<number>(25);
  const [secondsLeft, setSecondsLeft] = useState<number>(25 * 60);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [ambientMode, setAmbientMode] = useState<'none' | 'brown' | 'binaural40'>('none');

  // When defaultHabitId changes or opened
  useEffect(() => {
    if (isOpen) {
      const activeId = defaultHabitId || habits[0]?.id || '';
      setSelectedHabitId(activeId);
      const habit = habits.find((h) => h.id === activeId);
      const mins = habit?.targetMinutes || 25;
      setDurationMinutes(mins);
      setSecondsLeft(mins * 60);
      setIsRunning(false);
      setAmbientMode('none');
    } else {
      ambientSound.stop();
    }
  }, [isOpen, defaultHabitId, habits]);

  // Handle habit selection change
  const handleHabitChange = (id: string) => {
    setSelectedHabitId(id);
    const habit = habits.find((h) => h.id === id);
    if (habit?.targetMinutes) {
      setDurationMinutes(habit.targetMinutes);
      setSecondsLeft(habit.targetMinutes * 60);
      setIsRunning(false);
      ambientSound.stop();
    }
  };

  const handleDurationPreset = (mins: number) => {
    setDurationMinutes(mins);
    setSecondsLeft(mins * 60);
    setIsRunning(false);
  };

  // Timer tick
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          ambientSound.stop();
          handleFinish(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning]);

  // Handle ambient sound toggle
  const handleAmbientChange = (mode: 'none' | 'brown' | 'binaural40') => {
    setAmbientMode(mode);
    if (mode === 'none') {
      ambientSound.stop();
    } else {
      ambientSound.start(mode);
    }
  };

  const handleTogglePlay = () => {
    if (!isRunning) {
      setIsRunning(true);
      if (ambientMode !== 'none') {
        ambientSound.start(ambientMode);
      }
    } else {
      setIsRunning(false);
      ambientSound.stop();
    }
  };

  const handleReset = () => {
    setIsRunning(false);
    ambientSound.stop();
    setSecondsLeft(durationMinutes * 60);
  };

  const handleFinish = (autoComplete = false) => {
    ambientSound.stop();
    playTimerBellSound();
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    });

    if (selectedHabitId) {
      onCompleteHabit(selectedHabitId, durationMinutes);
    }
    const xpBonus = Math.round(durationMinutes * 3);
    onAddXp(xpBonus);

    if (autoComplete) {
      // Keep open with finish message or close
    }
  };

  const selectedHabit = habits.find((h) => h.id === selectedHabitId);
  const totalSeconds = durationMinutes * 60;
  const progressPercent = totalSeconds > 0 ? ((totalSeconds - secondsLeft) / totalSeconds) * 100 : 0;

  const minutesDisplay = Math.floor(secondsLeft / 60);
  const secondsDisplay = String(secondsLeft % 60).padStart(2, '0');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6 overflow-hidden">
        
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

        {/* Modal Header */}
        <div className="flex items-center space-x-2 text-indigo-400 mb-4">
          <Sparkles className="w-5 h-5" />
          <h2 className="text-lg font-bold text-white m-0">Superhuman Focus Timer</h2>
        </div>

        {/* Habit Selector */}
        <div className="mb-4">
          <label className="block text-xs font-semibold text-slate-400 mb-1">
            Focusing on:
          </label>
          <select
            value={selectedHabitId}
            onChange={(e) => handleHabitChange(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
          >
            {habits.map((h) => (
              <option key={h.id} value={h.id}>
                #{h.number} - {h.name} {h.targetMinutes ? `(${h.targetMinutes}m)` : ''}
              </option>
            ))}
          </select>
        </div>

        {/* Duration Quick Presets */}
        <div className="flex items-center justify-between gap-1 mb-6">
          {[10, 15, 20, 25, 30, 45].map((mins) => (
            <button
              key={mins}
              onClick={() => handleDurationPreset(mins)}
              className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition ${
                durationMinutes === mins
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {mins}m
            </button>
          ))}
        </div>

        {/* Circular Countdown Display */}
        <div className="relative w-52 h-52 mx-auto flex items-center justify-center my-2">
          {/* SVG Progress Ring */}
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="104"
              cy="104"
              r="90"
              stroke="rgba(51, 65, 85, 0.5)"
              strokeWidth="8"
              fill="transparent"
            />
            <circle
              cx="104"
              cy="104"
              r="90"
              stroke="url(#timerGradient)"
              strokeWidth="8"
              strokeDasharray={2 * Math.PI * 90}
              strokeDashoffset={2 * Math.PI * 90 * (1 - progressPercent / 100)}
              strokeLinecap="round"
              fill="transparent"
              className="transition-all duration-300"
            />
            <defs>
              <linearGradient id="timerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>
            </defs>
          </svg>

          {/* Time text in center */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-4xl font-mono font-bold text-white tracking-tight">
              {minutesDisplay}:{secondsDisplay}
            </span>
            <span className="text-xs text-indigo-300 font-medium mt-1">
              {isRunning ? 'In Deep Flow' : 'Ready'}
            </span>
          </div>
        </div>

        {/* Ambient Sound Mode Selector */}
        <div className="mt-4 p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center justify-between text-xs">
          <div className="flex items-center space-x-1.5 text-slate-300">
            {ambientMode === 'none' ? <VolumeX className="w-4 h-4 text-slate-500" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
            <span>Soundscape:</span>
          </div>
          <div className="flex space-x-1">
            <button
              onClick={() => handleAmbientChange('none')}
              className={`px-2 py-1 rounded text-[11px] font-medium transition ${
                ambientMode === 'none' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Mute
            </button>
            <button
              onClick={() => handleAmbientChange('brown')}
              className={`px-2 py-1 rounded text-[11px] font-medium transition ${
                ambientMode === 'brown' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Calming deep rumble for soothing racing thoughts"
            >
              Brown Noise
            </button>
            <button
              onClick={() => handleAmbientChange('binaural40')}
              className={`px-2 py-1 rounded text-[11px] font-medium transition ${
                ambientMode === 'binaural40' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
              title="40Hz Gamma wave for maximum cognitive flow"
            >
              40Hz Focus
            </button>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center space-x-3 mt-6">
          <button
            onClick={handleTogglePlay}
            className={`px-6 py-2.5 rounded-xl font-bold flex items-center space-x-2 text-white shadow-lg transition ${
              isRunning
                ? 'bg-amber-600 hover:bg-amber-500 shadow-amber-900/30'
                : 'bg-indigo-600 hover:bg-indigo-500 shadow-indigo-900/40'
            }`}
          >
            {isRunning ? (
              <>
                <Pause className="w-4 h-4" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-white" />
                <span>Start Flow</span>
              </>
            )}
          </button>

          <button
            onClick={handleReset}
            className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700"
            title="Reset timer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            onClick={() => handleFinish(false)}
            className="px-4 py-2.5 rounded-xl font-semibold bg-emerald-600 hover:bg-emerald-500 text-white text-xs flex items-center space-x-1.5 shadow-md shadow-emerald-900/30 transition"
            title="Mark habit done and claim XP"
          >
            <CheckCircle className="w-4 h-4" />
            <span>Mark Complete</span>
          </button>
        </div>

        {selectedHabit?.microStep && (
          <p className="text-center text-[11px] text-slate-400 mt-4 italic">
            Tip: If feeling blocked, just "{selectedHabit.microStep}"
          </p>
        )}

      </div>
    </div>
  );
};
