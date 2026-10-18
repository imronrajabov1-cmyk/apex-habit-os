import React from 'react';
import { 
  Zap, 
  Flame, 
  Shield, 
  Calendar, 
  Bell, 
  Timer, 
  Database, 
  Plus, 
  Layers, 
  CalendarClock, 
  LayoutGrid
} from 'lucide-react';
import type { UserStats } from '../types/habit';

interface HeaderProps {
  stats: UserStats;
  currentView: 'today' | 'spreadsheet' | 'schedule';
  onViewChange: (view: 'today' | 'spreadsheet' | 'schedule') => void;
  onOpenPanic: () => void;
  onOpenTimer: () => void;
  onOpenNotifications: () => void;
  onOpenBackup: () => void;
  onAddHabit: () => void;
  onDownloadIcs: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  stats,
  currentView,
  onViewChange,
  onOpenPanic,
  onOpenTimer,
  onOpenNotifications,
  onOpenBackup,
  onAddHabit,
  onDownloadIcs,
}) => {
  // Level title calculation
  const getLevelInfo = (xp: number) => {
    if (xp < 300) return { title: 'Dopamine Detective', nextXp: 300, minXp: 0, level: 1 };
    if (xp < 800) return { title: 'Momentum Builder', nextXp: 800, minXp: 300, level: 2 };
    if (xp < 1600) return { title: 'Disciplined Monk', nextXp: 1600, minXp: 800, level: 3 };
    if (xp < 2800) return { title: 'Focus Machine', nextXp: 2800, minXp: 1600, level: 4 };
    return { title: 'Apex Superhuman', nextXp: 5000, minXp: 2800, level: 5 };
  };

  const levelInfo = getLevelInfo(stats.xp);
  const progressPercent = Math.min(
    100,
    Math.max(0, Math.round(((stats.xp - levelInfo.minXp) / (levelInfo.nextXp - levelInfo.minXp)) * 100))
  );

  return (
    <header className="sticky top-0 z-30 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-3 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          
          {/* Logo & Superhuman Badge */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h1 className="text-xl font-bold tracking-tight text-white m-0">ApexHabit OS</h1>
                  <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-indigo-950 text-indigo-300 border border-indigo-700/50">
                    Superhuman Mode
                  </span>
                </div>
                <p className="text-xs text-slate-400">Anti-procrastination protocol & smart grid</p>
              </div>
            </div>

            {/* Mobile Panic Button shortcut */}
            <button
              onClick={onOpenPanic}
              className="md:hidden flex items-center space-x-1.5 px-3 py-1.5 text-xs font-bold rounded-lg bg-gradient-to-r from-red-600 to-pink-600 text-white shadow-md animate-pulse-glow"
              title="Anti-Procrastination Emergency Circuit"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>UNSTUCK</span>
            </button>
          </div>

          {/* Gamification Bar: Level, XP, Streaks & Shields */}
          <div className="flex flex-wrap items-center gap-3 bg-slate-950/60 p-2 rounded-xl border border-slate-800 text-xs">
            {/* Level & XP */}
            <div className="flex-1 min-w-[160px]">
              <div className="flex justify-between items-center mb-1">
                <span className="font-semibold text-indigo-400">
                  Lvl {levelInfo.level}: <span className="text-slate-200">{levelInfo.title}</span>
                </span>
                <span className="text-slate-400 font-mono">{stats.xp} / {levelInfo.nextXp} XP</span>
              </div>
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 to-pink-500 rounded-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Streak Counter */}
            <div className="flex items-center space-x-1.5 px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300">
              <Flame className="w-4 h-4 text-amber-400 fill-amber-400/30" />
              <span className="font-bold">{stats.currentStreak}d Streak</span>
            </div>

            {/* Streak Shield */}
            <div 
              className="flex items-center space-x-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300"
              title="Streak Shields protect your streak if you miss a single day"
            >
              <Shield className="w-4 h-4 text-emerald-400 fill-emerald-400/20" />
              <span className="font-semibold">{stats.streakFreezes} Shields</span>
            </div>
          </div>

          {/* Quick Action Tools */}
          <div className="flex items-center justify-end space-x-2">
            {/* Panic / Unstuck Button (Desktop) */}
            <button
              onClick={onOpenPanic}
              className="hidden md:flex items-center space-x-1.5 px-3 py-1.5 text-xs font-bold rounded-lg bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white shadow-md shadow-rose-900/40 transition active:scale-95 animate-pulse-glow"
              title="3-Minute Anti-Procrastination Circuit Breaker"
            >
              <Zap className="w-4 h-4" />
              <span>UNSTUCK NOW</span>
            </button>

            {/* Focus Timer */}
            <button
              onClick={onOpenTimer}
              className="flex items-center space-x-1 px-2.5 py-1.5 text-xs font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition"
              title="Pomodoro & Ambient Focus Timer"
            >
              <Timer className="w-4 h-4 text-indigo-400" />
              <span className="hidden sm:inline">Timer</span>
            </button>

            {/* Calendar Sync (.ics download) */}
            <button
              onClick={onDownloadIcs}
              className="flex items-center space-x-1 px-2.5 py-1.5 text-xs font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition"
              title="Export all habits to Apple/Google/Outlook Calendar (.ics)"
            >
              <Calendar className="w-4 h-4 text-emerald-400" />
              <span className="hidden sm:inline">Sync Cal</span>
            </button>

            {/* Notifications */}
            <button
              onClick={onOpenNotifications}
              className="p-1.5 text-slate-300 hover:text-white rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 transition"
              title="Notification Settings & Phone Test Alert"
            >
              <Bell className="w-4 h-4 text-amber-400" />
            </button>

            {/* Backup & Settings */}
            <button
              onClick={onOpenBackup}
              className="p-1.5 text-slate-300 hover:text-white rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 transition"
              title="Data Backup & Export"
            >
              <Database className="w-4 h-4 text-sky-400" />
            </button>

            {/* Add Habit */}
            <button
              onClick={onAddHabit}
              className="flex items-center space-x-1 px-2.5 py-1.5 text-xs font-semibold rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white shadow transition"
              title="Add New Custom Habit"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Add Habit</span>
            </button>
          </div>

        </div>

        {/* View Switcher Tabs */}
        <div className="mt-3 flex items-center justify-between border-t border-slate-800/80 pt-2.5">
          <nav className="flex space-x-1">
            <button
              onClick={() => onViewChange('today')}
              className={`flex items-center space-x-2 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition ${
                currentView === 'today'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>Today Focus</span>
            </button>

            <button
              onClick={() => onViewChange('spreadsheet')}
              className={`flex items-center space-x-2 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition ${
                currentView === 'spreadsheet'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
              <span>Monthly Master Grid</span>
              <span className="text-[10px] bg-slate-700/60 text-indigo-300 px-1.5 py-0.2 rounded">Sheet</span>
            </button>

            <button
              onClick={() => onViewChange('schedule')}
              className={`flex items-center space-x-2 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition ${
                currentView === 'schedule'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <CalendarClock className="w-4 h-4" />
              <span>Time-Blocking</span>
            </button>
          </nav>

          <div className="hidden sm:block text-xs text-slate-400">
            {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
          </div>
        </div>

      </div>
    </header>
  );
};
