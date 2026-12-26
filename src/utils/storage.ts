import type { Habit, HabitHistory, UserStats, NotificationSchedule } from '../types/habit';

export const DEFAULT_HABITS: Habit[] = [
  {
    id: 'habit-0',
    number: 0,
    name: 'Ежедневный вход на сайт и сверка целей',
    category: 'morning',
    type: 'boolean',
    scheduledTime: '05:30',
    description: 'Зайти в трекер, посмотреть задачи на день и поставить первую галочку.',
    microStep: 'Открыть приложение и отметить вход.',
    color: '#22c55e',
    createdAt: '2026-01-01',
  },
  {
    id: 'habit-1',
    number: 1,
    name: 'Подъём на Фаджр вовремя',
    category: 'morning',
    type: 'boolean',
    scheduledTime: '05:30',
    description: 'Встать сразу по будильнику на утренний намаз, совершить вуду и прочитать Фаджр.',
    microStep: 'Сесть на кровати, произнести дуа пробуждения и пойти на омовение.',
    color: '#f43f5e',
    createdAt: '2026-01-01',
  },
  {
    id: 'habit-2',
    number: 2,
    name: '5 обязательных намазов вовремя (Фард)',
    category: 'morning',
    type: 'reduction',
    reductionLimit: 5,
    scheduledTime: '13:00',
    description: 'Отмечайте каждый прочитанный вовремя намаз (цель: 5 из 5).',
    microStep: 'Услышав азан, сразу оставить дела и пойти на вуду.',
    color: '#10b981',
    createdAt: '2026-01-01',
  },
  {
    id: 'habit-3',
    number: 3,
    name: 'Утренние и вечерние азкары (2 раза в день)',
    category: 'mindfulness',
    type: 'reduction',
    reductionLimit: 2,
    scheduledTime: '06:00',
    description: 'Азкары по «Крепости мусульманина»: 1 — после Фаджра, 2 — после Асра/Магриба.',
    microStep: 'Открыть «Крепость мусульманина» и прочитать первый зикр.',
    color: '#8b5cf6',
    createdAt: '2026-01-01',
  },
  {
    id: 'habit-4',
    number: 4,
    name: 'Ежедневное чтение Корана (стр. в день)',
    category: 'learning',
    type: 'reduction',
    reductionLimit: 1,
    scheduledTime: '07:00',
    description: 'Начинаем с 1 страницы в день (норму можно легко поменять через кнопку редактирования).',
    microStep: 'Открыть мусхаф и прочитать хотя бы 5 аятов.',
    color: '#f59e0b',
    createdAt: '2026-01-01',
  },
  {
    id: 'habit-5',
    number: 5,
    name: 'Заучивание Корана — Хифз (аятов в день)',
    category: 'learning',
    type: 'reduction',
    reductionLimit: 2,
    scheduledTime: '07:30',
    description: 'Учить новые аяты каждый день (по умолчанию цель: 2 аята в день).',
    microStep: 'Прочитать и повторить 10 раз первый аят.',
    color: '#06b6d4',
    createdAt: '2026-01-01',
  },
  {
    id: 'habit-6',
    number: 6,
    name: 'Цель: 400 слов арабского (новых слов в день)',
    category: 'learning',
    type: 'reduction',
    reductionLimit: 10,
    scheduledTime: '10:00',
    description: 'Заучивание базовой лексики арабского языка (цель на день: 10 слов).',
    microStep: 'Выписать и повторить вслух 3 новых арабских слова.',
    color: '#3b82f6',
    createdAt: '2026-01-01',
  },
  {
    id: 'habit-7',
    number: 7,
    name: 'Повторение арабских слов и чтение вслух (минут)',
    category: 'learning',
    type: 'timer',
    targetMinutes: 15,
    scheduledTime: '14:30',
    description: 'Закрепление пройденных слов из списка 400 слов и правильное произношение (махрадж).',
    microStep: 'Повторить вчерашние 10 слов без подглядывания в перевод.',
    color: '#6366f1',
    createdAt: '2026-01-01',
  },
  {
    id: 'habit-8',
    number: 8,
    name: 'Благочестие к родителям (Бирр аль-Валидайн)',
    category: 'health',
    type: 'boolean',
    scheduledTime: '18:00',
    description: 'Позвонить, навестить, помочь или проявить искреннюю заботу о родителях.',
    microStep: 'Позвонить родителям или написать тёплое сообщение.',
    color: '#ec4899',
    createdAt: '2026-01-01',
  },
  {
    id: 'habit-9',
    number: 9,
    name: 'Борьба с нафсом: контроль языка, гнева и взора',
    category: 'health',
    type: 'boolean',
    scheduledTime: '20:00',
    description: 'Без гыйбы, споров, пустословия, музыки и запретного взгляда в течение дня.',
    microStep: 'При раздражении сказать «Аузу билляхи минаш-шайтанир-раджим» и промолчать.',
    color: '#a855f7',
    createdAt: '2026-01-01',
  },
  {
    id: 'habit-10',
    number: 10,
    name: 'Сунна перед сном и самоотчёт (Мухасаба)',
    category: 'night',
    type: 'boolean',
    scheduledTime: '22:00',
    description: 'Вуду перед сном, суры Аль-Ихляс, Аль-Фаляк, Ан-Нас, Аят аль-Курси и тауба.',
    microStep: 'Сделать омовение перед сном и прочитать Аят аль-Курси.',
    color: '#f97316',
    createdAt: '2026-01-01',
  },
];
const STORAGE_KEYS = {
  HABITS: 'superhuman_habits_list_v4',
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
  morningTime: '05:30',
  middayTime: '13:00',
  eveningTime: '21:30',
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
