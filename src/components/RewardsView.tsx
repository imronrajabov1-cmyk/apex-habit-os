import React, { useState, useEffect } from 'react';
import { Gift, Plus, Trash2, CheckCircle2, Sparkles, Coins } from 'lucide-react';

export interface RewardItem {
  id: string;
  title: string;
  category: 'rest' | 'food' | 'purchase' | 'other';
  costXp: number;
}

export interface ClaimedReward {
  id: string;
  title: string;
  costXp: number;
  claimedAt: string;
}

interface RewardsViewProps {
  currentXp: number;
  onSpendXp: (amount: number) => void;
}

const REWARDS_KEY = 'apex_custom_rewards_v1';
const CLAIMED_KEY = 'apex_claimed_rewards_v1';

const DEFAULT_REWARDS: RewardItem[] = [
  { id: 'r1', title: 'Вкусный ужин или любимый десерт (халяль)', category: 'food', costXp: 150 },
  { id: 'r2', title: '1 час полноценного отдыха без дел', category: 'rest', costXp: 100 },
  { id: 'r3', title: 'Полезная покупка или книга для себя', category: 'purchase', costXp: 500 },
];

export const RewardsView: React.FC<RewardsViewProps> = ({ currentXp, onSpendXp }) => {
  const [rewards, setRewards] = useState<RewardItem[]>(() => {
    try {
      const saved = localStorage.getItem(REWARDS_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_REWARDS;
    } catch {
      return DEFAULT_REWARDS;
    }
  });

  const [claimed, setClaimed] = useState<ClaimedReward[]>(() => {
    try {
      const saved = localStorage.getItem(CLAIMED_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [title, setTitle] = useState('');
  const [costXp, setCostXp] = useState(150);
  const [category, setCategory] = useState<'rest' | 'food' | 'purchase' | 'other'>('rest');

  useEffect(() => {
    localStorage.setItem(REWARDS_KEY, JSON.stringify(rewards));
  }, [rewards]);

  useEffect(() => {
    localStorage.setItem(CLAIMED_KEY, JSON.stringify(claimed));
  }, [claimed]);

  const handleAddReward = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const newItem: RewardItem = {
      id: `rew-${Date.now()}`,
      title: title.trim(),
      category,
      costXp: Math.max(10, Number(costXp) || 100),
    };
    setRewards([newItem, ...rewards]);
    setTitle('');
    setCostXp(150);
  };

  const handleClaim = (item: RewardItem) => {
    if (currentXp < item.costXp) return;
    onSpendXp(item.costXp);
    const entry: ClaimedReward = {
      id: `clm-${Date.now()}`,
      title: item.title,
      costXp: item.costXp,
      claimedAt: new Date().toLocaleDateString('ru-RU', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }),
    };
    setClaimed([entry, ...claimed]);
  };

  const handleDelete = (id: string) => {
    setRewards(rewards.filter((r) => r.id !== id));
  };

  const categoryLabels = {
    rest: 'Отдых',
    food: 'Вкусная еда',
    purchase: 'Покупка',
    other: 'Другое',
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-amber-950/60 via-slate-900 to-slate-950 border border-amber-700/40 rounded-3xl p-6 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold mb-2">
              <Gift className="w-3.5 h-3.5" />
              <span>Личная система поощрения нафса</span>
            </div>
            <h2 className="text-2xl font-black text-white">Магазин наград за XP</h2>
            <p className="text-xs text-slate-400 mt-1">
              Выполняйте привычки, получайте +25 XP за ежедневный вход и обменивайте очки на дозволенный отдых, еду или покупки.
            </p>
          </div>
          <div className="bg-slate-950/90 border border-amber-500/30 rounded-2xl px-5 py-3 text-right shrink-0">
            <span className="text-[11px] uppercase tracking-wider text-slate-400 block">Доступно очков</span>
            <span className="text-3xl font-mono font-black text-amber-400 flex items-center justify-end gap-1.5">
              <Coins className="w-6 h-6" />
              {currentXp} XP
            </span>
          </div>
        </div>
      </div>

      <form onSubmit={handleAddReward} className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-3">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <Plus className="w-4 h-4 text-indigo-400" />
          Добавить свою награду вручную
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <input
            type="text"
            placeholder="Например: Шаурма, час отдыха, новая книга..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="sm:col-span-2 px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            required
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as 'rest' | 'food' | 'purchase' | 'other')}
            className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-indigo-500"
          >
            <option value="rest">Отдых</option>
            <option value="food">Вкусная еда</option>
            <option value="purchase">Покупка</option>
            <option value="other">Другое</option>
          </select>
          <div className="flex gap-2">
            <input
              type="number"
              min={10}
              step={10}
              value={costXp}
              onChange={(e) => setCostXp(Number(e.target.value))}
              className="w-24 px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white font-mono focus:outline-none focus:border-indigo-500"
              title="Цена в XP"
            />
            <button
              type="submit"
              className="flex-1 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition"
            >
              Добавить
            </button>
          </div>
        </div>
      </form>

      <div className="space-y-3">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300">Ваши награды</h3>
        <div className="space-y-2.5">
          {rewards.map((item) => {
            const canAfford = currentXp >= item.costXp;
            return (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-slate-900/90 border border-slate-800"
              >
                <div className="min-w-0 flex-1">
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                    {categoryLabels[item.category]}
                  </span>
                  <h4 className="text-sm font-bold text-white mt-1">{item.title}</h4>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => handleClaim(item)}
                    disabled={!canAfford}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
                      canAfford
                        ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-md shadow-amber-500/20'
                        : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Забрать за {item.costXp} XP</span>
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="p-2 rounded-xl bg-slate-800 hover:bg-rose-950 text-slate-400 hover:text-rose-400 transition"
                    title="Удалить награду"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {claimed.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">История полученных наград</h3>
          <div className="space-y-2">
            {claimed.map((c) => (
              <div key={c.id} className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-slate-900/50 border border-slate-800/80 text-xs">
                <span className="text-emerald-400 flex items-center gap-1.5 font-medium">
                  <CheckCircle2 className="w-4 h-4" />
                  {c.title}
                </span>
                <span className="text-slate-400 font-mono">-{c.costXp} XP • {c.claimedAt}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
