import React, { useState } from 'react';
import { X, Download, Upload, RotateCcw } from 'lucide-react';
import { exportBackupJson, importBackupJson } from '../utils/storage';

interface BackupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onResetToDefaults: () => void;
  onDataReloaded: () => void;
}

export const BackupModal: React.FC<BackupModalProps> = ({
  isOpen,
  onClose,
  onResetToDefaults,
  onDataReloaded,
}) => {
  const [importText, setImportText] = useState('');
  const [message, setMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleExport = () => {
    const data = exportBackupJson();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `apexhabit-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setMessage('✅ Backup JSON file downloaded successfully.');
  };

  const handleImport = () => {
    if (!importText.trim()) return;
    const ok = importBackupJson(importText);
    if (ok) {
      setMessage('✅ Data successfully restored! Refreshing view...');
      setTimeout(() => {
        onDataReloaded();
        onClose();
      }, 1000);
    } else {
      setMessage('❌ Failed to parse backup JSON. Please check formatting.');
    }
  };

  const handleReset = () => {
    if (window.confirm('Reset all habits back to the original 12 spreadsheet habits?')) {
      onResetToDefaults();
      setMessage('✅ Reset to original spreadsheet habits.');
      setTimeout(() => {
        onClose();
      }, 800);
    }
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

        <h2 className="text-lg font-bold text-white mb-1">Data Backup & Restore</h2>
        <p className="text-xs text-slate-400 mb-5">
          Your habit data is stored securely in your browser's offline storage.
        </p>

        {message && (
          <div className="mb-4 p-2.5 rounded-xl bg-indigo-950/60 border border-indigo-800 text-xs text-indigo-300 text-center font-medium">
            {message}
          </div>
        )}

        {/* Action 1: Export */}
        <div className="mb-4 p-3.5 rounded-xl bg-slate-800/60 border border-slate-700">
          <h3 className="text-xs font-bold text-white mb-1 flex items-center space-x-1.5">
            <Download className="w-4 h-4 text-emerald-400" />
            <span>Export Backup</span>
          </h3>
          <p className="text-[11px] text-slate-400 mb-2">
            Save a full backup of all habits, histories, XP stats, and notification schedules.
          </p>
          <button
            onClick={handleExport}
            className="w-full py-2 px-3 text-xs font-semibold rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white transition flex items-center justify-center space-x-1"
          >
            <span>Download JSON Backup</span>
          </button>
        </div>

        {/* Action 2: Import */}
        <div className="mb-4 p-3.5 rounded-xl bg-slate-800/60 border border-slate-700">
          <h3 className="text-xs font-bold text-white mb-1 flex items-center space-x-1.5">
            <Upload className="w-4 h-4 text-indigo-400" />
            <span>Import / Restore Backup</span>
          </h3>
          <textarea
            rows={2}
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            placeholder="Paste backup JSON string here..."
            className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-[11px] font-mono focus:outline-none mb-2"
          />
          <button
            onClick={handleImport}
            className="w-full py-2 px-3 text-xs font-semibold rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition flex items-center justify-center space-x-1"
          >
            <span>Restore from JSON</span>
          </button>
        </div>

        {/* Action 3: Reset */}
        <div className="pt-2 border-t border-slate-800">
          <button
            onClick={handleReset}
            className="w-full py-2 px-3 text-xs font-semibold rounded-lg bg-rose-950/40 hover:bg-rose-900/50 text-rose-300 border border-rose-800/40 transition flex items-center justify-center space-x-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset to Original 12 Spreadsheet Habits</span>
          </button>
        </div>

      </div>
    </div>
  );
};
