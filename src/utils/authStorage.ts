import type { User, SubscriptionTier } from '../types/auth';

const STORAGE_KEYS = {
  CURRENT_USER: 'apexhabit_current_user_v1',
  ALL_USERS: 'apexhabit_all_users_v1',
};

export const INITIAL_USERS: User[] = [
  {
    id: 'usr-admin-1',
    name: 'Superhuman Admin',
    email: 'admin@apexhabit.com',
    role: 'admin',
    tier: 'superhuman',
    joinedAt: '2026-01-01',
    status: 'active',
    currentStreak: 42,
    totalCompletions: 348,
    xp: 4850,
  },
  {
    id: 'usr-demo-1',
    name: 'Mahmudul Hasan',
    email: 'user@apexhabit.com',
    role: 'user',
    tier: 'pro',
    joinedAt: '2026-03-12',
    status: 'active',
    currentStreak: 12,
    totalCompletions: 114,
    xp: 1420,
  },
  {
    id: 'usr-demo-2',
    name: 'Tanvir Ahmed',
    email: 'tanvir@domain.com',
    role: 'user',
    tier: 'free',
    joinedAt: '2026-04-02',
    status: 'active',
    currentStreak: 4,
    totalCompletions: 28,
    xp: 350,
  },
  {
    id: 'usr-demo-3',
    name: 'Sarah Jenkins',
    email: 'sarah.j@techflow.io',
    role: 'user',
    tier: 'superhuman',
    joinedAt: '2026-02-18',
    status: 'active',
    currentStreak: 29,
    totalCompletions: 210,
    xp: 3200,
  },
  {
    id: 'usr-demo-4',
    name: 'Rafiqul Islam',
    email: 'rafiq@procrastinate.org',
    role: 'user',
    tier: 'free',
    joinedAt: '2026-04-10',
    status: 'suspended',
    currentStreak: 0,
    totalCompletions: 6,
    xp: 80,
  },
];

export function loadAllUsers(): User[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ALL_USERS);
    if (!raw) {
      saveAllUsers(INITIAL_USERS);
      return INITIAL_USERS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_USERS;
  } catch {
    return INITIAL_USERS;
  }
}

export function saveAllUsers(users: User[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.ALL_USERS, JSON.stringify(users));
  } catch (e) {
    console.error('Failed to save users list', e);
  }
}

export function loadCurrentUser(): User {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    if (!raw) {
      // Default to logged-in demo user (or admin)
      const defaultUser = INITIAL_USERS[0]; // Admin by default for testing all tools!
      saveCurrentUser(defaultUser);
      return defaultUser;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_USERS[0];
  }
}

export function saveCurrentUser(user: User | null): void {
  try {
    if (user) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    }
  } catch (e) {
    console.error('Failed to save current user', e);
  }
}

export function updateUserTier(userId: string, tier: SubscriptionTier): void {
  const users = loadAllUsers();
  const updated = users.map((u) => (u.id === userId ? { ...u, tier } : u));
  saveAllUsers(updated);

  const current = loadCurrentUser();
  if (current && current.id === userId) {
    saveCurrentUser({ ...current, tier });
  }
}

export function toggleUserStatus(userId: string): void {
  const users = loadAllUsers();
  const updated = users.map((u) => {
    if (u.id === userId) {
      return { ...u, status: u.status === 'active' ? ('suspended' as const) : ('active' as const) };
    }
    return u;
  });
  saveAllUsers(updated);
}

export function toggleUserRole(userId: string): void {
  const users = loadAllUsers();
  const updated = users.map((u) => {
    if (u.id === userId) {
      return { ...u, role: u.role === 'admin' ? ('user' as const) : ('admin' as const) };
    }
    return u;
  });
  saveAllUsers(updated);
}
