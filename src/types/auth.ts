export type UserRole = 'admin' | 'user';
export type SubscriptionTier = 'free' | 'pro' | 'superhuman';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  tier: SubscriptionTier;
  avatar?: string;
  joinedAt: string;
  status: 'active' | 'suspended';
  currentStreak: number;
  totalCompletions: number;
  xp: number;
}

export interface AuthSession {
  user: User | null;
  token?: string;
}
