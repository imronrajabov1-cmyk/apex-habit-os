export type HabitCategory = 'morning' | 'mindfulness' | 'learning' | 'career' | 'health' | 'night';

export type HabitType = 'boolean' | 'timer' | 'reduction';

export interface Habit {
  id: string;
  number: number;
  name: string;
  category: HabitCategory;
  type: HabitType;
  targetMinutes?: number; // for timer habits
  reductionLimit?: number; // for habits like "only 1 cigarette"
  scheduledTime?: string; // e.g. "07:30"
  description?: string;
  microStep?: string; // 2-minute rule fallback for procrastinators
  color?: string;
  icon?: string;
  createdAt: string;
}

export interface DayHabitRecord {
  completed: boolean;
  notes?: string;
  timeSpentMinutes?: number;
  count?: number; // for reduction habits (e.g. 1 cigarette)
}

// Map: habitId -> DayHabitRecord
export type DayRecordMap = Record<string, DayHabitRecord>;

// Map: "YYYY-MM-DD" -> DayRecordMap
export type HabitHistory = Record<string, DayRecordMap>;

export interface UserStats {
  xp: number;
  level: number;
  streakFreezes: number;
  totalCompletions: number;
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string;
}

export interface NotificationSchedule {
  enabled: boolean;
  morningTime: string; // "07:30"
  middayTime: string; // "13:00"
  eveningTime: string; // "21:00"
}
