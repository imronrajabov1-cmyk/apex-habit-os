import React, { useState } from 'react';
import type { Habit, HabitHistory } from '../types/habit';
import { formatDateKey } from '../utils/storage';
import { playHabitCompleteSound, playLevelUpSound } from '../utils/audio';
import confetti from 'canvas-confetti';
import { ChevronLeft, ChevronRight, Check, Award, Calendar } from 'lucide-react';

interface SpreadsheetGridViewProps {
  habits: Habit[];
  history: HabitHistory;
  onToggleHabitDay: (habitId: string, dateKey: string) => void;
  onAddXp: (amount: number) => void;
}

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const DAY_LETTERS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export const SpreadsheetGridView: React.FC<SpreadsheetGridViewProps> = ({
  habits,
  history,
  onToggleHabitDay,
  onAddXp,
}) => {
  const today = new Date();
  // Default to April 2026 to match their exact spreadsheet template, or current year
  const [selectedYear, setSelectedYear] = useState<number>(2026);
  const [selectedMonth, setSelectedMonth] = useState<number>(3); // 3 = April (0-indexed)

  const daysInMonth = new Date(selectedYear, selectedMonth + 1, 0).getDate();
  const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  // Group days into Week 1 to 5
  const getWeekForDay = (day: number) => {
    if (day <= 7) return 1;
    if (day <= 14) return 2;
    if (day <= 21) return 3;
    if (day <= 28) return 4;
    return 5;
  };

  const getDayOfWeekLetter = (day: number) => {
    const d = new Date(selectedYear, selectedMonth, day);
    return DAY_LETTERS[d.getDay()];
  };

  // Calculate daily progress % for top chart and header
  const getDailyProgress = (day: number) => {
    if (habits.length === 0) return 0;
    const dateKey = formatDateKey(selectedYear, selectedMonth, day);
    const dayRecord = history[dateKey] || {};
    const completedCount = habits.filter((h) => dayRecord[h.id]?.completed).length;
    return Math.round((completedCount / habits.length) * 100);
  };

  // Calculate habit progress for right table
  const getHabitStats = (habitId: string) => {
    let completedCount = 0;
    daysArray.forEach((day) => {
      const dateKey = formatDateKey(selectedYear, selectedMonth, day);
      if (history[dateKey]?.[habitId]?.completed) {
        completedCount++;
      }
    });
    const percent = Math.round((completedCount / daysInMonth) * 100);
    return {
      goal: daysInMonth,
      count: completedCount,
      percentage: percent,
    };
  };

  const handleCheckboxClick = (habitId: string, day: number) => {
    const dateKey = formatDateKey(selectedYear, selectedMonth, day);
    const wasCompleted = !!history[dateKey]?.[habitId]?.completed;

    onToggleHabitDay(habitId, dateKey);

    if (!wasCompleted) {
      playHabitCompleteSound();
      onAddXp(25);

      // Check if this makes the day 100% complete
      const dayRecord = history[dateKey] || {};
      const completedCount = habits.filter(
        (h) => (h.id === habitId ? true : dayRecord[h.id]?.completed)
      ).length;

      if (completedCount === habits.length) {
        playLevelUpSound();
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.6 },
        });
        onAddXp(100);
      }
    }
  };

  const handlePrevMonth = () => {
    if (selectedMonth === 0) {
      setSelectedMonth(11);
      setSelectedYear((y) => y - 1);
    } else {
      setSelectedMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (selectedMonth === 11) {
      setSelectedMonth(0);
      setSelectedYear((y) => y + 1);
    } else {
      setSelectedMonth((m) => m + 1);
    }
  };

  const handleJumpToToday = () => {
    setSelectedYear(today.getFullYear());
    setSelectedMonth(today.getMonth());
  };

  const handleJumpToApril2026 = () => {
    setSelectedYear(2026);
    setSelectedMonth(3);
  };

  // Week styling matches the uploaded spreadsheet:
  // Week 1: Pink/Salmon | Week 2: Warm Yellow | Week 3: Peach | Week 4: Mint Green | Week 5: Soft Blue
  const getWeekHeaderBg = (week: number) => {
    switch (week) {
      case 1:
        return 'bg-rose-200/90 text-rose-950 border-rose-300';
      case 2:
        return 'bg-amber-200/90 text-amber-950 border-amber-300';
      case 3:
        return 'bg-orange-200/90 text-orange-950 border-orange-300';
      case 4:
        return 'bg-emerald-200/90 text-emerald-950 border-emerald-300';
      case 5:
      default:
        return 'bg-sky-200/90 text-sky-950 border-sky-300';
    }
  };

  const getWeekCellBg = (week: number) => {
    switch (week) {
      case 1:
        return 'bg-rose-950/20 hover:bg-rose-900/30 border-rose-900/20';
      case 2:
        return 'bg-amber-950/20 hover:bg-amber-900/30 border-amber-900/20';
      case 3:
        return 'bg-orange-950/20 hover:bg-orange-900/30 border-orange-900/20';
      case 4:
        return 'bg-emerald-950/20 hover:bg-emerald-900/30 border-emerald-900/20';
      case 5:
      default:
        return 'bg-sky-950/20 hover:bg-sky-900/30 border-sky-900/20';
    }
  };

  return (
    <div className="space-y-4">
      {/* Top Controls & Navigation Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-slate-900/80 p-4 rounded-2xl border border-slate-800">
        
        {/* Month & Year Selectors */}
        <div className="flex items-center space-x-2">
          <div className="flex items-center bg-slate-800 rounded-xl border border-slate-700 p-1">
            <button
              onClick={handlePrevMonth}
              className="p-1.5 text-slate-300 hover:text-white rounded-lg hover:bg-slate-700 transition"
              title="Previous Month"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <span className="px-3 text-sm font-bold text-white min-w-[130px] text-center">
              {MONTH_NAMES[selectedMonth]} {selectedYear}
            </span>

            <button
              onClick={handleNextMonth}
              className="p-1.5 text-slate-300 hover:text-white rounded-lg hover:bg-slate-700 transition"
              title="Next Month"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={handleJumpToToday}
            className="px-3 py-1.5 text-xs font-semibold rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition flex items-center space-x-1"
          >
            <Calendar className="w-3.5 h-3.5 text-indigo-400" />
            <span>Today</span>
          </button>

          <button
            onClick={handleJumpToApril2026}
            className="hidden sm:inline-flex px-3 py-1.5 text-xs font-semibold rounded-xl bg-indigo-950/80 hover:bg-indigo-900 text-indigo-300 border border-indigo-700/60 transition"
          >
            April 2026 (Sheet View)
          </button>
        </div>

        {/* Legend / Quick Stats */}
        <div className="flex items-center space-x-4 text-xs text-slate-400">
          <div className="flex items-center space-x-1.5">
            <span className="w-3 h-3 rounded bg-emerald-500 inline-block" />
            <span>Completed</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <span className="w-3 h-3 rounded bg-slate-700 inline-block" />
            <span>Pending</span>
          </div>
          <div className="text-slate-300 font-medium">
            {habits.length} Active Protocols
          </div>
        </div>
      </div>

      {/* Spreadsheet Master Grid Container (Scrollable Horizontally) */}
      <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/90 shadow-2xl">
        <table className="w-full border-collapse text-xs select-none">
          
          {/* Top Header Row with Sheet Title & Month/Year Indicator */}
          <thead>
            {/* Sheet Banner Row */}
            <tr className="border-b border-slate-800">
              <th colSpan={3} className="p-3 text-left bg-slate-950/90">
                <div className="flex items-center space-x-2">
                  <div className="p-1 rounded bg-indigo-600/30 text-indigo-400">
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-sm font-extrabold uppercase tracking-wider text-slate-100 block">
                      HABIT Tracker
                    </span>
                    <span className="text-[10px] text-indigo-400 font-mono">
                      DAILY HABITS PROTOCOL
                    </span>
                  </div>
                </div>
              </th>

              {/* DAILY PROGRESS BAR CHART SECTION */}
              <th colSpan={daysInMonth} className="p-2 bg-slate-950/80 border-l border-r border-slate-800">
                <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1 flex justify-between items-center px-1">
                  <span>DAILY PROGRESS</span>
                  <span className="text-[10px] text-indigo-400">Completion % Across Days</span>
                </div>
                {/* Visual Bar Chart corresponding to the gray area in the sheet */}
                <div className="h-12 flex items-end justify-between gap-[2px] bg-slate-900/90 p-1.5 rounded-lg border border-slate-800">
                  {daysArray.map((day) => {
                    const progress = getDailyProgress(day);
                    return (
                      <div
                        key={day}
                        className="flex-1 flex flex-col items-center justify-end h-full group relative"
                      >
                        {/* Tooltip */}
                        <div className="absolute -top-7 hidden group-hover:block bg-slate-950 text-white text-[10px] px-1.5 py-0.5 rounded shadow border border-slate-700 whitespace-nowrap z-20">
                          Day {day}: {progress}%
                        </div>
                        {/* Chart bar */}
                        <div
                          className={`w-full rounded-t-sm transition-all duration-300 ${
                            progress === 100
                              ? 'bg-gradient-to-t from-emerald-600 to-emerald-400 shadow-sm shadow-emerald-500/50'
                              : progress > 50
                              ? 'bg-gradient-to-t from-indigo-600 to-indigo-400'
                              : progress > 0
                              ? 'bg-gradient-to-t from-slate-600 to-indigo-500/70'
                              : 'bg-slate-800/40'
                          }`}
                          style={{ height: `${Math.max(6, progress)}%` }}
                        />
                      </div>
                    );
                  })}
                </div>
              </th>

              {/* Month / Year Info Box */}
              <th colSpan={3} className="p-2 bg-slate-950/90 text-center">
                <div className="bg-indigo-950/40 border border-indigo-800/40 rounded-xl p-2">
                  <div className="text-[10px] uppercase font-bold text-slate-400">MONTH: <span className="text-white">{MONTH_NAMES[selectedMonth]}</span></div>
                  <div className="text-[10px] uppercase font-bold text-slate-400 mt-0.5">YEAR: <span className="text-white">{selectedYear}</span></div>
                </div>
              </th>
            </tr>

            {/* Daily Percentage Row (0%, 25%, 100% ...) */}
            <tr className="border-b border-slate-800 bg-slate-950 text-[10px] font-mono text-slate-400 text-center">
              <th colSpan={3} className="p-1 text-left px-3 text-slate-400 font-sans font-semibold">
                Daily Completion
              </th>
              {daysArray.map((day) => {
                const progress = getDailyProgress(day);
                return (
                  <th
                    key={day}
                    className={`p-1 font-semibold min-w-[28px] ${
                      progress === 100
                        ? 'text-emerald-400 font-bold'
                        : progress > 0
                        ? 'text-indigo-300'
                        : 'text-slate-500'
                    }`}
                  >
                    {progress}%
                  </th>
                );
              })}
              <th colSpan={3} className="p-1 text-center font-bold text-rose-300 bg-rose-950/30">
                PROGRESS SUMMARY
              </th>
            </tr>

            {/* Week Headers Row (Week 1, Week 2, Week 3, Week 4, Week 5) */}
            <tr className="border-b border-slate-800 text-[11px] font-bold text-center">
              <th colSpan={3} className="p-1.5 text-left px-3 bg-slate-900 text-slate-300">
                HABITS
              </th>
              
              {/* Weeks spanning 7 days each */}
              <th colSpan={Math.min(7, daysInMonth)} className={`p-1 border-r ${getWeekHeaderBg(1)}`}>
                WEEK 1
              </th>
              {daysInMonth >= 8 && (
                <th colSpan={Math.min(7, daysInMonth - 7)} className={`p-1 border-r ${getWeekHeaderBg(2)}`}>
                  WEEK 2
                </th>
              )}
              {daysInMonth >= 15 && (
                <th colSpan={Math.min(7, daysInMonth - 14)} className={`p-1 border-r ${getWeekHeaderBg(3)}`}>
                  WEEK 3
                </th>
              )}
              {daysInMonth >= 22 && (
                <th colSpan={Math.min(7, daysInMonth - 21)} className={`p-1 border-r ${getWeekHeaderBg(4)}`}>
                  WEEK 4
                </th>
              )}
              {daysInMonth >= 29 && (
                <th colSpan={daysInMonth - 28} className={`p-1 border-r ${getWeekHeaderBg(5)}`}>
                  WEEK 5
                </th>
              )}

              {/* Progress Columns */}
              <th className="p-1 bg-rose-950/40 text-rose-300 font-bold min-w-[50px] border-l border-slate-800">GOAL</th>
              <th className="p-1 bg-rose-950/40 text-rose-300 font-bold min-w-[70px]">PERCENTAGE</th>
              <th className="p-1 bg-rose-950/40 text-rose-300 font-bold min-w-[60px]">COUNT</th>
            </tr>

            {/* Day of Week Row: W, T, F, S, S, M, T... with day numbers */}
            <tr className="border-b border-slate-800 text-[10px] text-center bg-slate-950/60 text-slate-400">
              <th className="p-1 w-8 text-center border-r border-slate-800">#</th>
              <th colSpan={2} className="p-1 text-left px-2 border-r border-slate-800">Habit Protocol</th>
              {daysArray.map((day) => {
                const dayLetter = getDayOfWeekLetter(day);
                const isCurrentToday =
                  today.getDate() === day &&
                  today.getMonth() === selectedMonth &&
                  today.getFullYear() === selectedYear;

                return (
                  <th
                    key={day}
                    className={`p-1 min-w-[28px] border-r border-slate-800/60 ${
                      isCurrentToday
                        ? 'bg-indigo-600 text-white font-bold ring-2 ring-indigo-400'
                        : ''
                    }`}
                  >
                    <span className="block text-[9px] opacity-75">{dayLetter}</span>
                    <span className="font-bold text-[11px]">{day}</span>
                  </th>
                );
              })}
              <th className="p-1 bg-slate-900 border-l border-slate-800">-</th>
              <th className="p-1 bg-slate-900">-</th>
              <th className="p-1 bg-slate-900">-</th>
            </tr>
          </thead>

          {/* Body: Habit Rows */}
          <tbody>
            {habits.map((habit, habitIdx) => {
              const stats = getHabitStats(habit.id);

              return (
                <tr
                  key={habit.id}
                  className={`border-b border-slate-800/80 hover:bg-slate-800/30 transition-colors ${
                    habitIdx % 2 === 0 ? 'bg-slate-900/40' : 'bg-slate-950/40'
                  }`}
                >
                  {/* Habit Number */}
                  <td className="p-2 text-center text-slate-400 font-mono text-[11px] border-r border-slate-800">
                    {habit.number}
                  </td>

                  {/* Habit Name & Details */}
                  <td colSpan={2} className="p-2 px-3 text-left font-medium text-slate-200 border-r border-slate-800 min-w-[240px]">
                    <div className="flex items-center space-x-2">
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: habit.color || '#6366f1' }}
                      />
                      <span className="truncate max-w-[220px]" title={habit.name}>
                        {habit.name}
                      </span>
                    </div>
                  </td>

                  {/* Checkbox columns for all days in month */}
                  {daysArray.map((day) => {
                    const week = getWeekForDay(day);
                    const dateKey = formatDateKey(selectedYear, selectedMonth, day);
                    const isCompleted = !!history[dateKey]?.[habit.id]?.completed;

                    return (
                      <td
                        key={day}
                        onClick={() => handleCheckboxClick(habit.id, day)}
                        className={`p-1 text-center cursor-pointer border-r border-slate-800/50 transition-colors ${getWeekCellBg(
                          week
                        )}`}
                      >
                        <div
                          className={`w-5 h-5 mx-auto rounded flex items-center justify-center transition-all ${
                            isCompleted
                              ? 'bg-emerald-500 text-white shadow-sm shadow-emerald-500/50 scale-105'
                              : 'border border-slate-600/80 bg-slate-900/70 hover:border-indigo-400'
                          }`}
                        >
                          {isCompleted && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                      </td>
                    );
                  })}

                  {/* Right Progress Summary: GOAL, PERCENTAGE, COUNT */}
                  <td className="p-2 text-center font-mono text-slate-400 border-l border-slate-800">
                    {stats.goal}
                  </td>

                  <td className="p-2 text-center">
                    <div className="flex items-center justify-center space-x-1.5">
                      <div className="w-10 h-1.5 bg-slate-800 rounded-full overflow-hidden hidden sm:block">
                        <div
                          className="h-full bg-emerald-500 rounded-full"
                          style={{ width: `${stats.percentage}%` }}
                        />
                      </div>
                      <span
                        className={`font-mono font-bold text-xs ${
                          stats.percentage >= 80
                            ? 'text-emerald-400'
                            : stats.percentage >= 50
                            ? 'text-amber-400'
                            : 'text-slate-400'
                        }`}
                      >
                        {stats.percentage}%
                      </span>
                    </div>
                  </td>

                  <td className="p-2 text-center font-mono text-slate-300 font-semibold">
                    {stats.count}/{stats.goal}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Spreadsheet Help Footer */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-xs text-slate-500 px-2">
        <p>
          💡 Tip: Click any checkbox to instantly log completion for that specific date. Weekly color bands match your spreadsheet template.
        </p>
        <p className="mt-1 sm:mt-0 font-mono text-slate-400">
          Showing {MONTH_NAMES[selectedMonth]} {selectedYear} ({daysInMonth} Days)
        </p>
      </div>
    </div>
  );
};
