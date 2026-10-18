import React, { useState } from 'react';
import { X, Bell, CheckCircle2, AlertTriangle, Send, Smartphone } from 'lucide-react';
import { 
  getNotificationStatus, 
  requestNotificationPermission, 
  triggerTestNotification 
} from '../utils/notifications';
import type { NotificationSchedule } from '../types/habit';

interface NotificationSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  schedule: NotificationSchedule;
  onSaveSchedule: (newSchedule: NotificationSchedule) => void;
}

export const NotificationSettingsModal: React.FC<NotificationSettingsModalProps> = ({
  isOpen,
  onClose,
  schedule,
  onSaveSchedule,
}) => {
  const [status, setStatus] = useState(getNotificationStatus());
  const [testResult, setTestResult] = useState<string | null>(null);
  const [morningTime, setMorningTime] = useState<string>(schedule.morningTime || '07:30');
  const [middayTime, setMiddayTime] = useState<string>(schedule.middayTime || '13:00');
  const [eveningTime, setEveningTime] = useState<string>(schedule.eveningTime || '21:00');

  if (!isOpen) return null;

  const handleRequestPermission = async () => {
    const res = await requestNotificationPermission();
    setStatus(getNotificationStatus());
    if (res === 'granted') {
      setTestResult('Permission granted! You will now receive habit alerts.');
    } else {
      setTestResult('Permission was not granted. Please check browser/phone settings.');
    }
  };

  const handleSendTest = async () => {
    setTestResult('Dispatching test notification...');
    const ok = await triggerTestNotification();
    setStatus(getNotificationStatus());
    if (ok) {
      setTestResult('✅ Notification dispatched! Check your phone/system notification center.');
    } else {
      setTestResult('⚠️ Could not send notification. Please enable permissions first.');
    }
  };

  const handleSaveTimes = () => {
    onSaveSchedule({
      enabled: status.permission === 'granted',
      morningTime,
      middayTime,
      eveningTime,
    });
    setTestResult('Schedule saved successfully!');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6 overflow-hidden">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center space-x-2 text-amber-400 mb-2">
          <Bell className="w-5 h-5" />
          <h2 className="text-lg font-bold text-white m-0">Phone Notifications & Alerts</h2>
        </div>
        <p className="text-xs text-slate-400 mb-5">
          Eliminate forgetfulness. Get proactive nudges right on your lock screen.
        </p>

        {/* Status Indicator */}
        <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 mb-5 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            {status.permission === 'granted' ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            ) : (
              <AlertTriangle className="w-5 h-5 text-amber-400" />
            )}
            <div>
              <span className="text-xs font-semibold text-white block">
                Notification Status: <span className="capitalize text-indigo-300">{status.permission}</span>
              </span>
              <span className="text-[11px] text-slate-400">
                {status.permission === 'granted'
                  ? 'Active & ready on this device'
                  : 'Permissions required for lock-screen alerts'}
              </span>
            </div>
          </div>

          {status.permission !== 'granted' && (
            <button
              onClick={handleRequestPermission}
              className="px-3 py-1.5 text-xs font-bold rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white shadow"
            >
              Enable
            </button>
          )}
        </div>

        {/* Test Notification Button */}
        <div className="mb-5">
          <button
            onClick={handleSendTest}
            className="w-full py-2.5 px-4 rounded-xl font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 flex items-center justify-center space-x-2 transition text-xs"
          >
            <Send className="w-4 h-4 text-indigo-400" />
            <span>Send Immediate Test Alert to Phone</span>
          </button>
          {testResult && (
            <p className="text-[11px] text-indigo-300 mt-2 text-center">{testResult}</p>
          )}
        </div>

        {/* Daily Scheduled Triggers */}
        <div className="space-y-3 mb-6">
          <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
            Daily Accountability Triggers:
          </label>

          <div className="flex items-center justify-between text-xs bg-slate-800/60 p-2.5 rounded-xl border border-slate-700">
            <span className="text-slate-300 font-medium">🌅 Morning Kick-off:</span>
            <input
              type="time"
              value={morningTime}
              onChange={(e) => setMorningTime(e.target.value)}
              className="bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-white font-mono text-xs focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-between text-xs bg-slate-800/60 p-2.5 rounded-xl border border-slate-700">
            <span className="text-slate-300 font-medium">🧠 Midday Focus Check:</span>
            <input
              type="time"
              value={middayTime}
              onChange={(e) => setMiddayTime(e.target.value)}
              className="bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-white font-mono text-xs focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-between text-xs bg-slate-800/60 p-2.5 rounded-xl border border-slate-700">
            <span className="text-slate-300 font-medium">🌙 Evening Review:</span>
            <input
              type="time"
              value={eveningTime}
              onChange={(e) => setEveningTime(e.target.value)}
              className="bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-white font-mono text-xs focus:outline-none"
            />
          </div>

          <button
            onClick={handleSaveTimes}
            className="w-full py-2 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition mt-2"
          >
            Save Trigger Schedule
          </button>
        </div>

        {/* PWA Phone Installation Guide */}
        <div className="p-3 rounded-xl bg-indigo-950/30 border border-indigo-800/30 text-[11px] text-slate-300 space-y-1">
          <div className="flex items-center space-x-1.5 font-bold text-indigo-300">
            <Smartphone className="w-4 h-4" />
            <span>Install on Your Phone (Zero App Store Hassle)</span>
          </div>
          <p className="text-slate-400">
            • <strong>iPhone / Safari</strong>: Tap Share button &rarr; Select "Add to Home Screen".
          </p>
          <p className="text-slate-400">
            • <strong>Android / Chrome</strong>: Tap 3 dots &rarr; Select "Install app" or "Add to Home Screen".
          </p>
        </div>

      </div>
    </div>
  );
};
