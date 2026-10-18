import React, { useState, useEffect, useRef } from 'react';
import type { Habit, HabitHistory, UserStats, NotificationSchedule } from './types/habit';
import { 
  loadHabits, 
  saveHabits, 
  loadHistory, 
  saveHistory, 
  loadStats, 
  saveStats, 
  loadNotificationSchedule, 
  saveNotificationSchedule,
  DEFAULT_HABITS,
  getTodayDateString,
} from './utils/storage';
import { checkScheduledHabitAlerts } from './utils/notifications';
import { downloadIcsFile } from './utils/calendar';

import { Header } from './components/Header';
import { TodayView } from './components/TodayView';
import { SpreadsheetGridView } from './components/SpreadsheetGridView';
import { TimeBlockingView } from './components/TimeBlockingView';
import { PanicModal } from './components/PanicModal';
import { FocusTimerModal } from './components/FocusTimerModal';
import { NotificationSettingsModal } from './components/NotificationSettingsModal';
import { HabitEditModal } from './components/HabitEditModal';
import { BackupModal } from './components/BackupModal';

export const App: React.FC = () => {
  const [habits, setHabits] = useState<Habit[]>(loadHabits);
  const [history, setHistory] = useState<HabitHistory>(loadHistory);
  const [stats, setStats] = useState<UserStats>(loadStats);
  const [notificationSchedule, setNotificationSchedule] = useState<NotificationSchedule>(loadNotificationSchedule);

  // View state
  const [currentView, setCurrentView] = useState<'today' | 'spreadsheet' | 'schedule'>('today');

  // Modals
  const [isPanicOpen, setIsPanicOpen] = useState<boolean>(false);
  const [isTimerOpen, setIsTimerOpen] = useState<boolean>(false);
  const [timerDefaultHabitId, setTimerDefaultHabitId] = useState<string>('');
  const [isNotificationsOpen, setIsNotificationsOpen] = useState<boolean>(false);
  const [isBackupOpen, setIsBackupOpen] = useState<boolean>(false);
  const [isHabitEditOpen, setIsHabitEditOpen] = useState<boolean>(false);
  const [habitToEdit, setHabitToEdit] = useState<Habit | null>(null);

  // Notification alert tracker (prevents re-alerting in same minute)
  const alertedKeysRef = useRef<Set<string>>(new Set());

  // Persistence effects
  useEffect(() => {
    saveHabits(habits);
  }, [habits]);

  useEffect(() => {
    saveHistory(history);
  }, [history]);

  useEffect(() => {
    saveStats(stats);
  }, [stats]);

  useEffect(() => {
    saveNotificationSchedule(notificationSchedule);
  }, [notificationSchedule]);

  // Periodic notification checker (every 30 seconds)
  useEffect(() => {
    const timer = setInterval(() => {
      checkScheduledHabitAlerts(habits, alertedKeysRef.current);
    }, 30000);

    return () => clearInterval(timer);
  }, [habits]);

  // Streak verification on load
  useEffect(() => {
    const todayKey = getTodayDateString();
    if (stats.lastActiveDate !== todayKey) {
      // Check yesterday's activity
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayKey = yesterday.toISOString().slice(0, 10);
      const yesterdayRecord = history[yesterdayKey] || {};
      const completedYesterday = habits.filter((h) => yesterdayRecord[h.id]?.completed).length;

      // If yesterday missed and no freeze
      if (completedYesterday === 0 && stats.lastActiveDate < yesterdayKey) {
        if (stats.streakFreezes > 0) {
          // Use a streak shield!
          setStats((prev) => ({
            ...prev,
            streakFreezes: prev.streakFreezes - 1,
            lastActiveDate: todayKey,
          }));
        } else {
          // Reset streak to 1
          setStats((prev) => ({
            ...prev,
            currentStreak: 1,
            lastActiveDate: todayKey,
          }));
        }
      } else {
        setStats((prev) => ({
          ...prev,
          lastActiveDate: todayKey,
        }));
      }
    }
  }, []);

  // Handlers
  const handleAddXp = (amount: number) => {
    setStats((prev) => {
      const newXp = prev.xp + amount;
      let newLevel = prev.level;
      if (newXp >= 2800) newLevel = 5;
      else if (newXp >= 1600) newLevel = 4;
      else if (newXp >= 800) newLevel = 3;
      else if (newXp >= 300) newLevel = 2;
      return {
        ...prev,
        xp: newXp,
        level: newLevel,
        totalCompletions: prev.totalCompletions + 1,
      };
    });
  };

  const handleToggleHabitDay = (habitId: string, dateKey: string) => {
    setHistory((prev) => {
      const dayRecord = { ...(prev[dateKey] || {}) };
      const current = dayRecord[habitId] || { completed: false };
      dayRecord[habitId] = {
        ...current,
        completed: !current.completed,
      };
      return {
        ...prev,
        [dateKey]: dayRecord,
      };
    });
  };

  const handleUpdateReductionCount = (habitId: string, dateKey: string, newCount: number) => {
    setHistory((prev) => {
      const dayRecord = { ...(prev[dateKey] || {}) };
      const current = dayRecord[habitId] || { completed: false };
      dayRecord[habitId] = {
        ...current,
        count: newCount,
        completed: newCount <= 1,
      };
      return {
        ...prev,
        [dateKey]: dayRecord,
      };
    });
  };

  const handleStartTimerForHabit = (habitId: string) => {
    setTimerDefaultHabitId(habitId);
    setIsTimerOpen(true);
  };

  const handleTimerCompleteHabit = (habitId: string) => {
    const todayKey = getTodayDateString();
    handleToggleHabitDay(habitId, todayKey);
  };

  const handleSaveHabit = (newOrEditedHabit: Habit) => {
    setHabits((prev) => {
      const exists = prev.some((h) => h.id === newOrEditedHabit.id);
      if (exists) {
        return prev.map((h) => (h.id === newOrEditedHabit.id ? newOrEditedHabit : h));
      }
      return [...prev, newOrEditedHabit];
    });
  };

  const handleResetToDefaults = () => {
    setHabits(DEFAULT_HABITS);
    saveHabits(DEFAULT_HABITS);
  };

  const handleDataReloaded = () => {
    setHabits(loadHabits());
    setHistory(loadHistory());
    setStats(loadStats());
    setNotificationSchedule(loadNotificationSchedule());
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-indigo-500/30 selection:text-indigo-200">
      
      {/* Top Header with Superhuman Progression */}
      <Header
        stats={stats}
        currentView={currentView}
        onViewChange={setCurrentView}
        onOpenPanic={() => setIsPanicOpen(true)}
        onOpenTimer={() => {
          setTimerDefaultHabitId(habits[0]?.id || '');
          setIsTimerOpen(true);
        }}
        onOpenNotifications={() => setIsNotificationsOpen(true)}
        onOpenBackup={() => setIsBackupOpen(true)}
        onAddHabit={() => {
          setHabitToEdit(null);
          setIsHabitEditOpen(true);
        }}
        onDownloadIcs={() => downloadIcsFile(habits)}
      />

      {/* Main Viewport */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-6">
        {currentView === 'today' && (
          <TodayView
            habits={habits}
            history={history}
            onToggleHabitDay={handleToggleHabitDay}
            onUpdateReductionCount={handleUpdateReductionCount}
            onStartTimerForHabit={handleStartTimerForHabit}
            onOpenPanic={() => setIsPanicOpen(true)}
            onAddXp={handleAddXp}
          />
        )}

        {currentView === 'spreadsheet' && (
          <SpreadsheetGridView
            habits={habits}
            history={history}
            onToggleHabitDay={handleToggleHabitDay}
            onAddXp={handleAddXp}
          />
        )}

        {currentView === 'schedule' && (
          <TimeBlockingView
            habits={habits}
            onStartTimerForHabit={handleStartTimerForHabit}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>ApexHabit OS • Built to eliminate procrastination and cultivate Superhuman discipline</span>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setIsBackupOpen(true)}
              className="hover:text-slate-300 transition"
            >
              Backup & Restore
            </button>
            <span>•</span>
            <button
              onClick={() => setIsNotificationsOpen(true)}
              className="hover:text-slate-300 transition"
            >
              Alerts
            </button>
            <span>•</span>
            <button
              onClick={() => downloadIcsFile(habits)}
              className="hover:text-slate-300 transition"
            >
              Export .ics
            </button>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <PanicModal
        isOpen={isPanicOpen}
        onClose={() => setIsPanicOpen(false)}
        habits={habits}
        onCompleteHabit={(habitId) => {
          const todayKey = getTodayDateString();
          handleToggleHabitDay(habitId, todayKey);
        }}
        onAddXp={handleAddXp}
      />

      <FocusTimerModal
        isOpen={isTimerOpen}
        onClose={() => setIsTimerOpen(false)}
        habits={habits}
        defaultHabitId={timerDefaultHabitId}
        onCompleteHabit={handleTimerCompleteHabit}
        onAddXp={handleAddXp}
      />

      <NotificationSettingsModal
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        schedule={notificationSchedule}
        onSaveSchedule={setNotificationSchedule}
      />

      <HabitEditModal
        isOpen={isHabitEditOpen}
        onClose={() => setIsHabitEditOpen(false)}
        habitToEdit={habitToEdit}
        onSaveHabit={handleSaveHabit}
        nextNumber={habits.length + 1}
      />

      <BackupModal
        isOpen={isBackupOpen}
        onClose={() => setIsBackupOpen(false)}
        onResetToDefaults={handleResetToDefaults}
        onDataReloaded={handleDataReloaded}
      />

    </div>
  );
};

export default App;
