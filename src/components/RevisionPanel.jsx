import React from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, Bookmark, SkipForward, RefreshCw, ArrowRight } from 'lucide-react';

export default function RevisionPanel({ queues, activeTab, onSelectTab }) {
  const tabs = [
    { key: 'priority', label: 'Smart Priority', count: queues.priorityQueue.length, icon: RefreshCw },
    { key: 'incorrect', label: 'Incorrect', count: queues.incorrect.length, icon: AlertCircle },
    { key: 'bookmarked', label: 'Bookmarked', count: queues.bookmarked.length, icon: Bookmark },
    { key: 'skipped', label: 'Skipped', count: queues.skipped.length, icon: SkipForward },
    { key: 'mastered', label: 'Recovered Mistakes', count: queues.masteredAfterMistake.length, icon: ArrowRight }
  ];

  const listMap = {
    priority: queues.priorityQueue,
    incorrect: queues.incorrect,
    bookmarked: queues.bookmarked,
    skipped: queues.skipped,
    mastered: queues.masteredAfterMistake
  };

  const activeList = listMap[activeTab] || [];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {tabs.map(({ key, label, count, icon: Icon }) => (
          <button
            key={key}
            type="button"
            onClick={() => onSelectTab(key)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border transition ${
              activeTab === key
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <Icon className="w-4 h-4" />
            <span>{label}</span>
            <span className={`px-2 py-0.5 rounded-full text-xs ${activeTab === key ? 'bg-white/20' : 'bg-slate-100 dark:bg-slate-800'}`}>
              {count}
            </span>
          </button>
        ))}
      </div>

      {activeList.length === 0 ? (
        <div className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center">
          <p className="text-slate-600 dark:text-slate-400 text-sm">
            No questions in this revision bucket yet. Start solving in Learn or Practice Mode!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3">
          {activeList.map((q) => (
            <div
              key={q.id}
              className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-xs font-bold">
                    Q.{q.id}
                  </span>
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">{q.topic}</span>
                  <span className="text-xs text-slate-400">• {q.subTopic}</span>
                  {q.incorrectCount > 0 && (
                    <span className="px-2 py-0.5 rounded bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 text-xs font-semibold">
                      {q.incorrectCount}x wrong
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-800 dark:text-slate-200 line-clamp-2">{q.question}</p>
              </div>
              <Link
                to={`/practice/${q.id}`}
                className="shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold"
              >
                Revise Now <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
