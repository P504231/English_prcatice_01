import React from 'react';
import { Shuffle, Search, RotateCcw } from 'lucide-react';

export default function TopicFilter({
  filters,
  onChange,
  topics,
  subTopics,
  totalMatched,
  onReset
}) {
  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Search */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            value={filters.search}
            onChange={(e) => onChange({ ...filters, search: e.target.value })}
            placeholder="Search text or Q# (1-700)..."
            className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Topic */}
        <select
          value={filters.topic}
          onChange={(e) => onChange({ ...filters, topic: e.target.value, subTopic: 'ALL' })}
          className="px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
        >
          <option value="ALL">All Grammar Topics (17)</option>
          {topics.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>

        {/* Subtopic */}
        <select
          value={filters.subTopic}
          onChange={(e) => onChange({ ...filters, subTopic: e.target.value })}
          className="px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
        >
          <option value="ALL">All Subtopics</option>
          {subTopics.map((st) => (
            <option key={st} value={st}>{st}</option>
          ))}
        </select>

        {/* Difficulty */}
        <select
          value={filters.difficulty}
          onChange={(e) => onChange({ ...filters, difficulty: e.target.value })}
          className="px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
        >
          <option value="ALL">All Difficulties</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
      </div>

      {/* Status + Quick Batch Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex flex-wrap gap-1.5">
          {[
            { key: 'ALL', label: 'All' },
            { key: 'UNATTEMPTED', label: 'Unattempted' },
            { key: 'INCORRECT', label: 'Incorrect' },
            { key: 'BOOKMARKED', label: 'Bookmarked' },
            { key: 'ATTEMPTED', label: 'Attempted' },
            { key: 'FLAGGED', label: 'Flagged Key' }
          ].map((st) => (
            <button
              key={st.key}
              type="button"
              onClick={() => onChange({ ...filters, status: st.key })}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                filters.status === st.key
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {st.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-500">Batch:</span>
          {['10', '25', '50', 'ALL'].map((lim) => (
            <button
              key={lim}
              type="button"
              onClick={() => onChange({ ...filters, limit: lim })}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition ${
                String(filters.limit) === lim
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-transparent'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              {lim === 'ALL' ? 'All' : lim}
            </button>
          ))}
          <button
            type="button"
            onClick={() => onChange({ ...filters, random: !filters.random })}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold border ${
              filters.random
                ? 'bg-violet-600 text-white border-violet-600'
                : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
            }`}
          >
            <Shuffle className="w-3.5 h-3.5" /> Random
          </button>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>
      </div>

      <p className="text-xs text-slate-500 dark:text-slate-400">
        Showing <strong className="text-slate-900 dark:text-white">{totalMatched}</strong> matching questions from the 700-question SSC database.
      </p>
    </div>
  );
}
