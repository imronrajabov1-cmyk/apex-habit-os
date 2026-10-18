import type { Habit, HabitHistory, UserStats, NotificationSchedule } from '../types/habit';

export const DEFAULT_HABITS: Habit[] = [
  {
    id: 'habit-1',
    number: 1,
    name: 'Wake up at 7:30 AM',
    category: 'morning',
    type: 'boolean',
    scheduledTime: '07:30',
    description: 'Get out of bed immediately when the alarm goes off. No snoozing allowed.',
    microStep: 'Sit up on the bed and plant feet on the floor.',
    color: '#f43f5e',
    createdAt: '2026-01-01',
  },
  {
    id: 'habit-2',
    number: 2,
    name: 'no activity for 10 minutes after waking up',
    category: 'mindfulness',
    type: 'timer',
    targetMinutes: 10,
    scheduledTime: '07:35',
    description: 'Zero phone, zero social media, zero stimulation. Pure stillness and mental grounding.',
    microStep: 'Sit in silence for 60 seconds without touching phone.',
    color: '#8b5cf6',
    createdAt: '2026-01-01',
  },
  {
    id: 'habit-3',
    number: 3,
    name: 'Drink one glass of water after waking up',
    category: 'morning',
    type: 'boolean',
    scheduledTime: '07:45',
    description: 'Full 500ml glass of fresh water to instantly rehydrate brain and kickstart metabolism.',
    microStep: 'Fill the glass and take just 3 big sips.',
    color: '#06b6d4',
    createdAt: '2026-01-01',
  },
  {
    id: 'habit-4',
    number: 4,
    name: 'Make my bed',
    category: 'morning',
    type: 'boolean',
    scheduledTime: '07:50',
    description: 'First disciplined win of the day. A tidy bed signals order to your brain.',
    microStep: 'Smooth the duvet and arrange one pillow.',
    color: '#10b981',
    createdAt: '2026-01-01',
  },
  {
    id: 'habit-5',
    number: 5,
    name: 'Listen to an English podcast',
    category: 'learning',
    type: 'timer',
    targetMinutes: 20,
    scheduledTime: '08:30',
    description: 'Immersive native audio listening (Huberman, BBC, NPR, or business podcasts).',
    microStep: 'Put on headphones and play the first 2 minutes of an episode.',
    color: '#f59e0b',
    createdAt: '2026-01-01',
  },
  {
    id: 'habit-6',
    number: 6,
    name: 'Writing practice (English)',
    category: 'learning',
    type: 'timer',
    targetMinutes: 25,
    scheduledTime: '10:00',
    description: 'Journaling, essays, professional emails, or creative synthesis in English.',
    microStep: 'Write just 3 clear sentences in English.',
    color: '#3b82f6',
    createdAt: '2026-01-01',
  },
  {
    id: 'habit-7',
    number: 7,
    name: 'Speaking practice (English)',
    category: 'learning',
    type: 'timer',
    targetMinutes: 15,
    scheduledTime: '11:00',
    description: 'Shadowing, vocal recording, or conversational practice out loud.',
    microStep: 'Read 1 paragraph out loud with clear pronunciation.',
    color: '#6366f1',
    createdAt: '2026-01-01',
  },
  {
    id: 'habit-8',
    number: 8,
    name: 'Read a book for 30 minutes',
    category: 'learning',
    type: 'timer',
    targetMinutes: 30,
    scheduledTime: '14:00',
    description: 'Deep non-fiction reading on business, psychology, or mastery. No tabs open.',
    microStep: 'Open the book and read exactly 1 page.',
    color: '#ec4899',
    createdAt: '2026-01-01',
  },
  {
    id: 'habit-9',
    number: 9,
    name: 'english grammar',
    category: 'learning',
    type: 'timer',
    targetMinutes: 20,
    scheduledTime: '15:30',
    description: 'Deliberate review of grammatical structures, idioms, and sentence composition.',
    microStep: 'Review 2 grammar rules and write 2 example sentences.',
    color: '#14b8a6',
    createdAt: '2026-01-01',
  },
  {
    id: 'habit-10',
    number: 10,
    name: 'Client Hunting',
    category: 'career',
    type: 'timer',
    targetMinutes: 45,
    scheduledTime: '16:30',
    description: 'Proactive cold outreach, LinkedIn prospecting, email follow-ups, and sales proposals.',
    microStep: 'Find 1 prospective client and draft a friendly outreach message.',
    color: '#e11d48',
    createdAt: '2026-01-01',
  },
  {
    id: 'habit-11',
    number: 11,
    name: 'No masturbation',
    category: 'health',
    type: 'boolean',
    scheduledTime: '22:00',
    description: 'Dopamine retention, sexual energy transmutation, and mental fortitude.',
    microStep: 'Take 5 deep breaths and put phone across the room before sleeping.',
    color: '#a855f7',
    createdAt: '2026-01-01',
  },
  {
    id: 'habit-12',
    number: 12,
    name: 'only 1 ciggaret',
    category: 'health',
    type: 'reduction',
    reductionLimit: 1,
    scheduledTime: '20:00',
    description: 'Strict harm reduction limit. Maximum 1 per day, with the goal of 0.',
    microStep: 'Delay cigarette craving by 15 minutes by drinking cold water.',
    color: '#f97316',
    createdAt: '2026-01-01',
  },
];

const STORAGE_KEYS = {
  HABITS: 'superhuman_habits_list_v1',
  HISTORY: 'superhuman_habit_history_v1',
  STATS: 'superhuman_user_stats_v1',
  NOTIFICATIONS: 'superhuman_notification_schedule_v1',
};

export const DEFAULT_STATS: UserStats = {
  xp: 150,
  level: 1,
  streakFreezes: 2,
  totalCompletions: 0,
  currentStreak: 1,
  longestStreak: 1,
  lastActiveDate: getTodayDateString(),
};

export const DEFAULT_NOTIFICATIONS: NotificationSchedule = {
  enabled: false,
  morningTime: '07:30',
  middayTime: '13:00',
  eveningTime: '21:00',
};

export function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatDateKey(year: number, monthIndex: number, dayNumber: number): string {
  const m = String(monthIndex + 1).padStart(2, '0');
  const d = String(dayNumber).padStart(2, '0');
  return `${year}-${m}-${d}`;
}

export function loadHabits(): Habit[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.HABITS);
    if (!raw) return DEFAULT_HABITS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_HABITS;
  } catch {
    return DEFAULT_HABITS;
  }
}

export function saveHabits(habits: Habit[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.HABITS, JSON.stringify(habits));
  } catch (e) {
    console.error('Failed to save habits to localStorage', e);
  }
}

export function loadHistory(): HabitHistory {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.HISTORY);
    if (!raw) return {};
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

export function saveHistory(history: HabitHistory): void {
  try {
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history));
  } catch (e) {
    console.error('Failed to save history to localStorage', e);
  }
}

export function loadStats(): UserStats {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.STATS);
    if (!raw) return DEFAULT_STATS;
    return { ...DEFAULT_STATS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_STATS;
  }
}

export function saveStats(stats: UserStats): void {
  try {
    localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(stats));
  } catch (e) {
    console.error('Failed to save stats to localStorage', e);
  }
}

export function loadNotificationSchedule(): NotificationSchedule {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
    if (!raw) return DEFAULT_NOTIFICATIONS;
    return { ...DEFAULT_NOTIFICATIONS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_NOTIFICATIONS;
  }
}

export function saveNotificationSchedule(schedule: NotificationSchedule): void {
  try {
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(schedule));
  } catch (e) {
    console.error('Failed to save notifications schedule', e);
  }
}

export function exportBackupJson(): string {
  const backup = {
    version: 1,
    exportedAt: new Date().toISOString(),
    habits: loadHabits(),
    history: loadHistory(),
    stats: loadStats(),
    notifications: loadNotificationSchedule(),
  };
  return JSON.stringify(backup, null, 2);
}

export function importBackupJson(jsonString: string): boolean {
  try {
    const parsed = JSON.parse(jsonString);
    if (parsed.habits && Array.isArray(parsed.habits)) {
      saveHabits(parsed.habits);
    }
    if (parsed.history && typeof parsed.history === 'object') {
      saveHistory(parsed.history);
    }
    if (parsed.stats && typeof parsed.stats === 'object') {
      saveStats(parsed.stats);
    }
    if (parsed.notifications && typeof parsed.notifications === 'object') {
      saveNotificationSchedule(parsed.notifications);
    }
    return true;
  } catch {
    return false;
  }
}
