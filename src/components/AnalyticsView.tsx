import React, { useState } from 'react';
import type { Habit, HabitHistory, UserStats } from '../types/habit';
import { TrendingUp, Award, Flame, CalendarDays, CheckCircle2, Coins } from 'lucide-react';

interface AnalyticsViewProps {
  habits: Habit[];
  history: HabitHistory;
  stats: UserStats;
  yearlyXpEarned: number;
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({
  habits,
  history,
  stats,
  yearlyXpEarned,
}) => {
  const [range, setRange] = useState<'14d' | '30d'>('14d');
  const currentYear = new Date().getFullYear();

  const daysCount = range === '14d' ? 14 : 30;
  const chartPoints = Array.from({ length: daysCount }, (_, idx) => {
    const d = new Date();
    d.setDate(d.getDate() - (daysCount - 1 - idx));
    const dateKey = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const dayRec = history[dateKey] || {};
    const done = habits.filter((h) => {
      if (h.type === 'reduction') return (dayRec[h.id]?.count ?? 0) >= (h.reductionLimit ?? 1);
      return !!dayRec[h.id]?.completed;
    }).length;
    const pct = habits.length > 0 ? Math.round((done / habits.length) * 100) : 0;
    return {
      dateKey,
      label: d.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit' }),
      pct,
      done,
    };
  });

  const yearPrefix = `${currentYear}-`;
  const yearDates = Object.keys(history).filter((k) => k.startsWith(yearPrefix));
  let totalYearCompletions = 0;
  let perfectDaysCount = 0;

  yearDates.forEach((dateKey) => {
    const dayRec = history[dateKey] || {};
    const doneCount = habits.filter((h) => {
      if (h.type === 'reduction') return (dayRec[h.id]?.count ?? 0) >= (h.reductionLimit ?? 1);
      return !!dayRec[h.id]?.completed;
    }).length;
    totalYearCompletions += doneCount;
    if (habits.length > 0 && doneCount >= habits.length) perfectDaysCount += 1;
  });

  const avgRecentPct = chartPoints.length > 0
    ? Math.round(chartPoints.reduce((acc, p) => acc + p.pct, 0) / chartPoints.length)
    : 0;

  const svgWidth = 600;
  const svgHeight = 180;
  const padX = 24;
  const padY = 20;
  const coords = chartPoints.map((pt, i) => {
    const x = padX + (i * (svgWidth - padX * 2)) / Math.max(1, chartPoints.length - 1);
    const y = svgHeight - padY - (pt.pct / 100) * (svgHeight - padY * 2);
    return { x, y, ...pt };
  });

  const linePoints = coords.map((c) => `${c.x},${c.y}`).join(' ');
  const areaPoints = `${padX},${svgHeight - padY} ${linePoints} ${svgWidth - padX},${svgHeight - padY}`;

  const habitRanking = habits
    .map((h) => {
      let count = 0;
      yearDates.forEach((dk) => {
        const rec = history[dk]?.[h.id];
        const ok = h.type === 'reduction' ? (rec?.count ?? 0) >= (h.reductionLimit ?? 1) : !!rec?.completed;
        if (ok) count += 1;
      });
      return { habit: h, count };
    })
    .sort((a, b) => b.count - a.count);

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-indigo-950/80 via-slate-900 to-slate-950 border border-indigo-800/40 rounded-3xl p-6 shadow-xl">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold mb-2">
          <TrendingUp className="w-3.5 h-3.5" />
          <span>Аналитика и итоги {currentYear} года</span>
        </div>
        <h2 className="text-2xl font-black text-white">Динамика роста и подытог года</h2>
        <p className="text-xs text-slate-400 mt-1">
          Отслеживание постоянства, график выполнения по дням и суммарный прогресс за {currentYear} год.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800">
          <span className="text-xs text-slate-400 flex items-center gap-1.5">
            <Coins className="w-4 h-4 text-amber-400" /> XP за {currentYear} год
          </span>
          <p className="text-2xl font-mono font-black text-amber-400 mt-1">{yearlyXpEarned}</p>
        </div>
        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800">
          <span className="text-xs text-slate-400 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Выполнено за год
          </span>
          <p className="text-2xl font-mono font-black text-white mt-1">{totalYearCompletions}</p>
        </div>
        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800">
          <span className="text-xs text-slate-400 flex items-center gap-1.5">
            <Award className="w-4 h-4 text-pink-400" /> Дней на 100%
          </span>
          <p className="text-2xl font-mono font-black text-white mt-1">{perfectDaysCount}</p>
        </div>
        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800">
          <span className="text-xs text-slate-400 flex items-center gap-1.5">
            <Flame className="w-4 h-4 text-orange-400" /> Лучшая серия
          </span>
          <p className="text-2xl font-mono font-black text-white mt-1">{Math.max(stats.longestStreak, stats.currentStreak)} дн.</p>
        </div>
      </div>

      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <CalendarDays className="w-4 h-4 text-indigo-400" />
              График динамики выполнения (%)
            </h3>
            <p className="text-xs text-slate-400">Средний показатель за период: <span className="text-indigo-300 font-bold">{avgRecentPct}%</span></p>
          </div>
          <div className="flex gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
            <button
              onClick={() => setRange('14d')}
              className={`px-2.5 py-1 rounded-lg font-semibold ${range === '14d' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
            >
              14 дней
            </button>
            <button
              onClick={() => setRange('30d')}
              className={`px-2.5 py-1 rounded-lg font-semibold ${range === '30d' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
            >
              30 дней
            </button>
          </div>
        </div>

        <div className="w-full overflow-x-auto">
          <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="w-full h-48">
            <defs>
              <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6366f1" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#6366f1" stopOpacity="0.0" />
              </linearGradient>
            </defs>
            <line x1={padX} y1={padY} x2={svgWidth - padX} y2={padY} stroke="#1e293b" strokeDasharray="4 4" />
            <line x1={padX} y1={svgHeight / 2} x2={svgWidth - padX} y2={svgHeight / 2} stroke="#1e293b" strokeDasharray="4 4" />
            <line x1={padX} y1={svgHeight - padY} x2={svgWidth - padX} y2={svgHeight - padY} stroke="#334155" />
            <polygon points={areaPoints} fill="url(#chartGrad)" />
            <polyline fill="none" stroke="#818cf8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" points={linePoints} />
            {coords.map((c) => (
              <g key={c.dateKey}>
                <circle cx={c.x} cy={c.y} r="4" fill="#c084fc" stroke="#0f172a" strokeWidth="1.5" />
                {range === '14d' && (
                  <text x={c.x} y={svgHeight - 4} textAnchor="middle" fill="#64748b" fontSize="9">
                    {c.label}
                  </text>
                )}
              </g>
            ))}
          </svg>
        </div>
      </div>

      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 space-y-3">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300">Подытог привычек за {currentYear} год</h3>
        <div className="space-y-2.5">
          {habitRanking.map(({ habit, count }) => (
            <div key={habit.id} className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-950/70 border border-slate-800/80 text-xs">
              <span className="font-semibold text-slate-200 truncate">#{habit.number} {habit.name}</span>
              <span className="font-mono font-bold text-emerald-400 shrink-0">{count} дн. выполнено</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
