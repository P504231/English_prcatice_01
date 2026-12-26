import React, { useRef } from 'react';
import { Settings as SettingsIcon, Download, Upload, Trash2, Moon, Sun, Flag } from 'lucide-react';
import { exportProgressJSON } from '../utils/storage';

export default function Settings({ theme, toggleTheme, progress, importProgress, resetProgress }) {
  const fileRef = useRef(null);

  const handleImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        importProgress(parsed);
        alert('Progress restored successfully!');
      } catch {
        alert('Invalid JSON backup file.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <SettingsIcon className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
          Platform Settings & Data Backup
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Manage appearance, backup your LocalStorage study history, and inspect flagged questions.
        </p>
      </div>

      {/* Appearance */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <div>
          <h2 className="font-bold text-base">Appearance Theme</h2>
          <p className="text-xs text-slate-500">Switch between clean light mode and eye-friendly dark mode.</p>
        </div>
        <button
          type="button"
          onClick={toggleTheme}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 font-semibold text-sm"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
          {theme === 'dark' ? 'Switch to Light' : 'Switch to Dark'}
        </button>
      </div>

      {/* Data Backup */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
        <h2 className="font-bold text-base">LocalStorage Progress Backup</h2>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => exportProgressJSON(progress)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700"
          >
            <Download className="w-4 h-4" /> Export Progress JSON
          </button>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold"
          >
            <Upload className="w-4 h-4" /> Import Backup JSON
          </button>
          <input ref={fileRef} type="file" accept="application/json" onChange={handleImport} className="hidden" />
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Reset all attempt history, bookmarks, and notes?')) {
                resetProgress();
              }
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800 text-sm font-semibold"
          >
            <Trash2 className="w-4 h-4" /> Reset All Progress
          </button>
        </div>
      </div>

      {/* User Reported Questions */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
        <h2 className="font-bold text-base flex items-center gap-2">
          <Flag className="w-4 h-4 text-rose-500" />
          Your Flagged Questions ({(progress.reports || []).length})
        </h2>
        {(progress.reports || []).length === 0 ? (
          <p className="text-sm text-slate-500">You have not flagged any questions yet.</p>
        ) : (
          <div className="space-y-2">
            {progress.reports.map((r, i) => (
              <div key={i} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 text-sm">
                <div className="font-bold">Q.{r.id} — {r.reason}</div>
                {r.details && <p className="text-xs text-slate-500 mt-0.5">{r.details}</p>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
