import React, { useState, useEffect } from 'react';
import { X, Sparkles, Check } from 'lucide-react';
import type { Habit, HabitCategory, HabitType } from '../types/habit';

interface HabitEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  habitToEdit?: Habit | null;
  onSaveHabit: (habit: Habit) => void;
  nextNumber: number;
}

export const HabitEditModal: React.FC<HabitEditModalProps> = ({
  isOpen,
  onClose,
  habitToEdit,
  onSaveHabit,
  nextNumber,
}) => {
  const [name, setName] = useState('');
  const [category, setCategory] = useState<HabitCategory>('learning');
  const [type, setType] = useState<HabitType>('boolean');
  const [targetMinutes, setTargetMinutes] = useState<number>(20);
  const [reductionLimit, setReductionLimit] = useState<number>(1);
  const [scheduledTime, setScheduledTime] = useState<string>('09:00');
  const [description, setDescription] = useState('');
  const [microStep, setMicroStep] = useState('');
  const [color, setColor] = useState('#6366f1');

  useEffect(() => {
    if (habitToEdit) {
      setName(habitToEdit.name);
      setCategory(habitToEdit.category);
      setType(habitToEdit.type);
      setTargetMinutes(habitToEdit.targetMinutes || 20);
      setReductionLimit(habitToEdit.reductionLimit || 1);
      setScheduledTime(habitToEdit.scheduledTime || '09:00');
      setDescription(habitToEdit.description || '');
      setMicroStep(habitToEdit.microStep || '');
      setColor(habitToEdit.color || '#6366f1');
    } else {
      setName('');
      setCategory('learning');
      setType('boolean');
      setTargetMinutes(20);
      setReductionLimit(1);
      setScheduledTime('09:00');
      setDescription('');
      setMicroStep('');
      setColor('#6366f1');
    }
  }, [habitToEdit, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const habit: Habit = {
      id: habitToEdit?.id || `habit-${Date.now()}`,
      number: habitToEdit?.number || nextNumber,
      name: name.trim(),
      category,
      type,
      targetMinutes: type === 'timer' ? Number(targetMinutes) : undefined,
      reductionLimit: type === 'reduction' ? Number(reductionLimit) : undefined,
      scheduledTime,
      description: description.trim(),
      microStep: microStep.trim(),
      color,
      createdAt: habitToEdit?.createdAt || new Date().toISOString(),
    };

    onSaveHabit(habit);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6 overflow-hidden max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-lg font-bold text-white mb-1">
          {habitToEdit ? 'Edit Habit Protocol' : 'Add New Habit Protocol'}
        </h2>
        <p className="text-xs text-slate-400 mb-5">
          Design your keystone habit with micro-steps to crush procrastination.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          {/* Name */}
          <div>
            <label className="block font-semibold text-slate-300 mb-1">Habit Name *</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Read 30 minutes, Client Hunting, English practice"
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-indigo-500"
            />
          </div>

          {/* Category & Type */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-300 mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as HabitCategory)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none"
              >
                <option value="morning">Morning Routine</option>
                <option value="mindfulness">Mindfulness</option>
                <option value="learning">Skill & Learning</option>
                <option value="career">Career / Revenue</option>
                <option value="health">Health & Fortitude</option>
                <option value="night">Night Routine</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">Habit Type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as HabitType)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none"
              >
                <option value="boolean">Checkbox (Done / Not Done)</option>
                <option value="timer">Timed Focus (Minutes)</option>
                <option value="reduction">Harm Reduction (Counter)</option>
              </select>
            </div>
          </div>

          {/* Timer Minutes or Reduction Limit */}
          {type === 'timer' && (
            <div>
              <label className="block font-semibold text-slate-300 mb-1">Target Duration (Minutes)</label>
              <input
                type="number"
                min="1"
                max="180"
                value={targetMinutes}
                onChange={(e) => setTargetMinutes(Number(e.target.value))}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono focus:outline-none"
              >
              </input>
            </div>
          )}

          {type === 'reduction' && (
            <div>
              <label className="block font-semibold text-slate-300 mb-1">Daily Max Limit</label>
              <input
                type="number"
                min="1"
                max="50"
                value={reductionLimit}
                onChange={(e) => setReductionLimit(Number(e.target.value))}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono focus:outline-none"
              />
            </div>
          )}

          {/* Scheduled Time */}
          <div>
            <label className="block font-semibold text-slate-300 mb-1">Scheduled Time (For Calendar & Alarms)</label>
            <input
              type="time"
              value={scheduledTime}
              onChange={(e) => setScheduledTime(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono focus:outline-none"
            />
          </div>

          {/* 2-Minute Micro-Step (Critical for Procrastinators) */}
          <div className="p-3 rounded-xl bg-indigo-950/40 border border-indigo-800/40">
            <label className="block font-semibold text-indigo-300 mb-1 flex items-center space-x-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Anti-Procrastination 2-Minute Micro-Step:</span>
            </label>
            <input
              type="text"
              value={microStep}
              onChange={(e) => setMicroStep(e.target.value)}
              placeholder="e.g. Read just 1 page, write 3 sentences, open the notebook"
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-indigo-500"
            />
            <p className="text-[10px] text-slate-400 mt-1">
              The smallest action that makes starting effortless.
            </p>
          </div>

          {/* Description */}
          <div>
            <label className="block font-semibold text-slate-300 mb-1">Purpose / Notes</label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Why this habit matters for your Superhuman mode..."
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3 rounded-xl font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30 flex items-center justify-center space-x-1.5 transition text-sm"
            >
              <Check className="w-4 h-4" />
              <span>{habitToEdit ? 'Save Changes' : 'Create Habit Protocol'}</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
