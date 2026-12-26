import React from 'react';
import type { Habit, HabitHistory } from '../types/habit';
import { getTodayDateString } from '../utils/storage';
import { generateGoogleCalendarUrl } from '../utils/calendar';
import { playHabitCompleteSound, playLevelUpSound } from '../utils/audio';
import confetti from 'canvas-confetti';
import { 
  Check, 
  Timer, 
  Calendar, 
  Sparkles, 
  ArrowRight, 
  Clock, 
  Flame, 
  Plus, 
  Minus, 
  Sun, 
  BookOpen, 
  Moon,
  Pencil
} from 'lucide-react';

interface TodayViewProps {
  habits: Habit[];
  history: HabitHistory;
  onToggleHabitDay: (habitId: string, dateKey: string) => void;
  onUpdateReductionCount: (habitId: string, dateKey: string, newCount: number) => void;
  onStartTimerForHabit: (habitId: string) => void;
  onEditHabit: (habit: Habit) => void;
  onOpenPanic: () => void;
  onAddXp: (amount: number) => void;
}

export const TodayView: React.FC<TodayViewProps> = ({
  habits,
  history,
  onToggleHabitDay,
  onUpdateReductionCount,
  onStartTimerForHabit,
  onEditHabit,
  onOpenPanic,
  onAddXp,
}) => {
  const todayKey = getTodayDateString();
  const todayRecord = history[todayKey] || {};

  // Completed calculation
  const completedHabits = habits.filter((h) => {
    if (h.type === 'reduction') {
      const count = todayRecord[h.id]?.count ?? 0;
      return count >= (h.reductionLimit ?? 1);
    }
    return !!todayRecord[h.id]?.completed;
  });

  const completionPercent = habits.length > 0
    ? Math.round((completedHabits.length / habits.length) * 100)
    : 0;

  // Find "Next Best Action" (first incomplete habit)
  const nextBestHabit = habits.find((h) => {
    if (h.type === 'reduction') {
      const count = todayRecord[h.id]?.count ?? 0;
      return count < (h.reductionLimit ?? 1);
    }
    return !todayRecord[h.id]?.completed;
  });

  const handleToggle = (habit: Habit) => {
    const wasCompleted = !!todayRecord[habit.id]?.completed;
    onToggleHabitDay(habit.id, todayKey);

    if (!wasCompleted) {
      playHabitCompleteSound();
      onAddXp(50);

      if (completedHabits.length + 1 >= habits.length) {
        playLevelUpSound();
        confetti({
          particleCount: 150,
          spread: 90,
          origin: { y: 0.6 },
        });
        onAddXp(200);
      }
    }
  };

  const handleIncrementReduction = (habit: Habit) => {
    const current = todayRecord[habit.id]?.count ?? 0;
    const next = current + 1;
    const target = habit.reductionLimit ?? 1;
    onUpdateReductionCount(habit.id, todayKey, next);
    if (current < target && next >= target) {
      playHabitCompleteSound();
      onAddXp(50);
    }
  };

  const handleDecrementReduction = (habit: Habit) => {
    const current = todayRecord[habit.id]?.count ?? 0;
    const next = Math.max(0, current - 1);
    onUpdateReductionCount(habit.id, todayKey, next);
  };

  // Group habits by category
  const morningHabits = habits.filter((h) => h.category === 'morning' || h.category === 'mindfulness');
  const learningHabits = habits.filter((h) => h.category === 'learning');
  const nightHabits = habits.filter((h) => h.category === 'health' || h.category === 'night');

  const renderHabitCard = (habit: Habit) => {
    const isReduction = habit.type === 'reduction';
    const reductionCount = todayRecord[habit.id]?.count ?? 0;
    const isCompleted = isReduction
      ? reductionCount >= (habit.reductionLimit ?? 1)
      : !!todayRecord[habit.id]?.completed;

    return (
      <div
        key={habit.id}
        className={`relative p-4 rounded-2xl border transition-all duration-200 ${
          isCompleted
            ? 'bg-slate-900/60 border-emerald-500/30'
            : 'bg-slate-900/90 border-slate-800 hover:border-slate-700 shadow-md'
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          {/* Checkbox / Counter Trigger */}
          <div className="flex items-start space-x-3 flex-1 min-w-0">
            {!isReduction ? (
              <button
                onClick={() => handleToggle(habit)}
                className={`w-7 h-7 rounded-xl shrink-0 flex items-center justify-center transition-all ${
                  isCompleted
                    ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/40 scale-105'
                    : 'border-2 border-slate-700 bg-slate-800/80 hover:border-indigo-500 text-transparent'
                }`}
              >
                <Check className={`w-4 h-4 stroke-[3] ${isCompleted ? 'opacity-100' : 'opacity-0'}`} />
              </button>
            ) : (
              <div className="shrink-0 flex items-center space-x-1 bg-slate-800 rounded-lg p-1 border border-slate-700">
                <button
                  onClick={() => handleDecrementReduction(habit)}
                  className="p-1 text-slate-400 hover:text-white rounded hover:bg-slate-700"
                  title="Уменьшить"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className={`font-mono text-xs px-1.5 font-bold ${
                  reductionCount >= (habit.reductionLimit ?? 1) ? 'text-emerald-400' : 'text-amber-300'
                }`}>
                  {reductionCount} / {habit.reductionLimit ?? 1}
                </span>
                <button
                  onClick={() => handleIncrementReduction(habit)}
                  className="p-1 text-slate-400 hover:text-white rounded hover:bg-slate-700"
                  title="Увеличить"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* Habit Text & Details */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2">
                <span className="text-xs font-mono font-bold text-slate-400">#{habit.number}</span>
                <h3 className={`text-sm font-semibold truncate ${
                  isCompleted ? 'text-slate-400 line-through' : 'text-white'
                }`}>
                  {habit.name}
                </h3>
              </div>

              {habit.description && (
                <p className="text-xs text-slate-400 mt-0.5 line-clamp-2">{habit.description}</p>
              )}

              {/* 2-Minute Micro-Step hint */}
              {habit.microStep && !isCompleted && (
                <div className="mt-2 text-[11px] text-indigo-300 bg-indigo-950/40 border border-indigo-800/30 px-2 py-1 rounded-lg inline-flex items-center space-x-1">
                  <Sparkles className="w-3 h-3 text-indigo-400 shrink-0" />
                  <span>Правило 2 минут: «{habit.microStep}»</span>
                </div>
              )}
            </div>
          </div>

          {/* Quick Actions (Edit, Timer & Calendar) */}
          <div className="flex items-center space-x-1 shrink-0">
            {habit.scheduledTime && (
              <span className="text-[11px] text-slate-400 font-mono flex items-center mr-1">
                <Clock className="w-3 h-3 mr-1 text-slate-400" />
                {habit.scheduledTime}
              </span>
            )}

            {/* Edit Habit / Target button */}
            <button
              onClick={() => onEditHabit(habit)}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition"
              title="Изменить цель / количество повторов"
            >
              <Pencil className="w-3.5 h-3.5 text-amber-400" />
            </button>

            {/* Focus Timer Launch Button */}
            {habit.type === 'timer' && (
              <button
                onClick={() => onStartTimerForHabit(habit.id)}
                className="p-1.5 rounded-lg bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 transition"
                title={`Запустить таймер на ${habit.targetMinutes || 25} мин`}
              >
                <Timer className="w-4 h-4" />
              </button>
            )}

            {/* Direct Google Calendar Sync */}
            <a
              href={generateGoogleCalendarUrl(habit)}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 border border-slate-700 transition"
              title="Добавить напоминание в Google Календарь"
            >
              <Calendar className="w-4 h-4 text-emerald-400" />
            </a>
          </div>
        </div>
      </div>
    );
  };
  return (
    <div className="space-y-6">
      
      {/* Superhuman Daily Progress Card */}
      <div className="relative overflow-hidden bg-gradient-to-br from-indigo-950/80 via-slate-900 to-slate-950 border border-indigo-900/40 rounded-3xl p-6 shadow-2xl">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold mb-2">
              <Flame className="w-3.5 h-3.5 text-amber-400 fill-amber-400/40" />
              <span>Протокол выполнения на сегодня</span>
            </div>
            <h2 className="text-2xl font-black text-white tracking-tight">
              Выполнено {completedHabits.length} из {habits.length} привычек
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              «Самые любимые дела перед Аллахом — те, которые совершаются постоянно, даже если их немного».
            </p>
          </div>

          {/* Progress Circular/Bar indicator */}
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <span className="text-3xl font-mono font-black text-white">{completionPercent}%</span>
              <span className="block text-[11px] text-slate-400 uppercase tracking-wider">Прогресс</span>
            </div>
            <div className="w-20 h-20 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center p-2">
              <div 
                className="w-full h-full rounded-xl bg-gradient-to-tr from-indigo-600 to-pink-500 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-indigo-600/40"
              >
                {completionPercent === 100 ? '👑 100%' : `${completedHabits.length}/${habits.length}`}
              </div>
            </div>
          </div>
        </div>

        {/* Horizontal Progress Bar */}
        <div className="w-full h-2 bg-slate-800/80 rounded-full mt-4 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full transition-all duration-500"
            style={{ width: `${completionPercent}%` }}
          />
        </div>
      </div>

      {/* "NEXT BEST ACTION" CARD */}
      {nextBestHabit && (
        <div className="bg-gradient-to-r from-rose-950/60 via-slate-900 to-indigo-950/60 border border-rose-800/40 rounded-3xl p-5 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-2xl bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-rose-400 shrink-0">
                <Sparkles className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-rose-400 block">
                  Следующее лучшее действие (без усталости от выбора)
                </span>
                <h3 className="text-lg font-bold text-white">
                  #{nextBestHabit.number} - {nextBestHabit.name}
                </h3>
                <p className="text-xs text-slate-300 mt-0.5">
                  Микро-шаг для старта: «{nextBestHabit.microStep || 'Начните с 2 минут'}»
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-2 shrink-0">
              <button
                onClick={onOpenPanic}
                className="px-3.5 py-2 text-xs font-bold rounded-xl bg-rose-600 hover:bg-rose-500 text-white shadow-md shadow-rose-900/40 transition flex items-center space-x-1.5"
              >
                <span>Старт за 2 мин</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              {nextBestHabit.type === 'timer' && (
                <button
                  onClick={() => onStartTimerForHabit(nextBestHabit.id)}
                  className="px-3.5 py-2 text-xs font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white shadow transition flex items-center space-x-1.5"
                >
                  <Timer className="w-3.5 h-3.5" />
                  <span>Старт {nextBestHabit.targetMinutes || 25} мин</span>
                </button>
              )}

              {nextBestHabit.type !== 'reduction' && (
                <button
                  onClick={() => handleToggle(nextBestHabit)}
                  className="p-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white shadow transition"
                  title="Отметить выполненным"
                >
                  <Check className="w-4 h-4 stroke-[3]" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* SECTION 1: Morning & Obligatory Worship */}
      {morningHabits.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center space-x-2 text-amber-400">
            <Sun className="w-5 h-5" />
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200">
              Утро и обязательное поклонение
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {morningHabits.map(renderHabitCard)}
          </div>
        </div>
      )}

      {/* SECTION 2: Quran & Arabic */}
      {learningHabits.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center space-x-2 text-indigo-400">
            <BookOpen className="w-5 h-5" />
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200">
              Коран и арабский язык (Цель: 400 слов)
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {learningHabits.map(renderHabitCard)}
          </div>
        </div>
      )}

      {/* SECTION 3: Nafs Purification & Night */}
      {nightHabits.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center space-x-2 text-purple-400">
            <Moon className="w-5 h-5" />
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200">
              Воспитание нафса, благочестие и защита от харама
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {nightHabits.map(renderHabitCard)}
          </div>
        </div>
      )}

    </div>
  );
};
