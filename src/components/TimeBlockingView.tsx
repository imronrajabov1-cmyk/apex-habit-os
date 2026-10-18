import React from 'react';
import type { Habit } from '../types/habit';
import { generateGoogleCalendarUrl, downloadIcsFile } from '../utils/calendar';
import { Calendar, Clock, Download, ExternalLink, Timer, Sparkles } from 'lucide-react';

interface TimeBlockingViewProps {
  habits: Habit[];
  onStartTimerForHabit: (habitId: string) => void;
}

export const TimeBlockingView: React.FC<TimeBlockingViewProps> = ({
  habits,
  onStartTimerForHabit,
}) => {
  // Sort habits by scheduled time
  const sortedHabits = [...habits].sort((a, b) => {
    const timeA = a.scheduledTime || '23:59';
    const timeB = b.scheduledTime || '23:59';
    return timeA.localeCompare(timeB);
  });

  return (
    <div className="space-y-6">
      {/* Calendar Hero Banner */}
      <div className="bg-gradient-to-r from-indigo-950 via-slate-900 to-slate-950 border border-indigo-800/40 rounded-3xl p-6 shadow-xl flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold mb-2">
            <Calendar className="w-3.5 h-3.5" />
            <span>Smart Calendar Integration</span>
          </div>
          <h2 className="text-xl font-bold text-white">Daily Time-Blocking Protocol</h2>
          <p className="text-xs text-slate-400 mt-1 max-w-xl">
            Procrastination dies when your day is scheduled into intentional blocks. Sync all 12 habits with Google Calendar, Apple Calendar, or Outlook with active notification alarms.
          </p>
        </div>

        <button
          onClick={() => downloadIcsFile(habits)}
          className="px-5 py-3 rounded-xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 hover:opacity-95 text-white shadow-lg shadow-emerald-900/40 flex items-center space-x-2 shrink-0 transition"
        >
          <Download className="w-4 h-4" />
          <span>Export .ics Calendar Feed</span>
        </button>
      </div>

      {/* Chronological Timeline */}
      <div className="relative pl-6 md:pl-8 border-l-2 border-indigo-800/40 space-y-4 my-6">
        {sortedHabits.map((habit) => {
          const duration = habit.targetMinutes || (habit.type === 'boolean' ? 10 : 20);

          return (
            <div key={habit.id} className="relative group">
              {/* Timeline Dot */}
              <div
                className="absolute -left-[31px] md:-left-[39px] top-4 w-4 h-4 rounded-full border-2 border-slate-950 shadow-md group-hover:scale-125 transition-transform"
                style={{ backgroundColor: habit.color || '#6366f1' }}
              />

              {/* Time Block Card */}
              <div className="bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-4 shadow-md transition-all">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  
                  {/* Left Info */}
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-slate-800 text-indigo-300 border border-slate-700 flex items-center">
                        <Clock className="w-3 h-3 mr-1 text-slate-400" />
                        {habit.scheduledTime || 'Anytime'} ({duration}m)
                      </span>
                      <span className="text-xs font-mono text-slate-400">#{habit.number}</span>
                      <span className="text-[10px] uppercase font-semibold text-slate-400 px-1.5 py-0.2 rounded bg-slate-800/60">
                        {habit.category}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-white group-hover:text-indigo-300 transition-colors">
                      {habit.name}
                    </h3>

                    {habit.description && (
                      <p className="text-xs text-slate-400 mt-1">{habit.description}</p>
                    )}

                    {habit.microStep && (
                      <div className="text-[11px] text-indigo-300 mt-2 flex items-center space-x-1">
                        <Sparkles className="w-3 h-3 text-indigo-400" />
                        <span>Micro-starter: "{habit.microStep}"</span>
                      </div>
                    )}
                  </div>

                  {/* Actions: Timer & Google Cal Link */}
                  <div className="flex items-center space-x-2 shrink-0">
                    {habit.type === 'timer' && (
                      <button
                        onClick={() => onStartTimerForHabit(habit.id)}
                        className="px-3 py-1.5 text-xs font-semibold rounded-xl bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 transition flex items-center space-x-1"
                      >
                        <Timer className="w-3.5 h-3.5" />
                        <span>Timer</span>
                      </button>
                    )}

                    <a
                      href={generateGoogleCalendarUrl(habit)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 text-xs font-semibold rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition flex items-center space-x-1.5"
                    >
                      <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Google Cal</span>
                      <ExternalLink className="w-3 h-3 text-slate-400" />
                    </a>
                  </div>

                </div>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
